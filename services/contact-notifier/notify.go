package main

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"strings"
	"unicode/utf8"
)

type Notifier struct {
	wecom   string
	teams   string
	generic string
	http    *http.Client
}

func NewNotifier(cfg Config) *Notifier {
	return &Notifier{
		wecom:   cfg.WeComWebhookURL,
		teams:   cfg.TeamsWebhookURL,
		generic: cfg.GenericWebhookURL,
		http:    &http.Client{Timeout: cfg.HTTPTimeout},
	}
}

// Send delivers the request to every configured channel. It returns the number
// of successful deliveries and one error per failed channel.
func (n *Notifier) Send(ctx context.Context, request ContactRequest) (int, []error) {
	sent := 0
	var failures []error

	if n.wecom != "" {
		if err := n.sendWeCom(ctx, request); err != nil {
			failures = append(failures, fmt.Errorf("wecom: %w", err))
		} else {
			sent++
		}
	}
	if n.teams != "" {
		if err := n.sendTeams(ctx, request); err != nil {
			failures = append(failures, fmt.Errorf("teams: %w", err))
		} else {
			sent++
		}
	}
	if n.generic != "" {
		if err := n.sendGeneric(ctx, request); err != nil {
			failures = append(failures, fmt.Errorf("generic: %w", err))
		} else {
			sent++
		}
	}

	return sent, failures
}

func formatContact(request ContactRequest) string {
	lines := []string{
		"New contact request",
		"Name: " + request.Name,
		"Email: " + request.Email,
	}
	if request.Company != "" {
		lines = append(lines, "Company: "+request.Company)
	}
	if request.Phone != "" {
		lines = append(lines, "Phone/WeChat: "+request.Phone)
	}
	if request.ProjectType != "" {
		lines = append(lines, "Project: "+request.ProjectType)
	}
	lines = append(lines, "Locale: "+request.Locale)
	if request.Source != "" {
		lines = append(lines, "Source: "+request.Source)
	}
	lines = append(lines, "", request.Message)
	return strings.Join(lines, "\n")
}

func (n *Notifier) sendWeCom(ctx context.Context, request ContactRequest) error {
	content := truncateUTF8Bytes(formatContact(request), 2000)
	payload := map[string]any{
		"msgtype": "text",
		"text":    map[string]string{"content": content},
	}

	response, err := n.postJSON(ctx, n.wecom, payload)
	if err != nil {
		return err
	}
	defer response.Body.Close()

	var result struct {
		ErrCode int    `json:"errcode"`
		ErrMsg  string `json:"errmsg"`
	}
	if err := json.NewDecoder(io.LimitReader(response.Body, 4096)).Decode(&result); err != nil {
		return fmt.Errorf("decode WeCom response: %w", err)
	}
	if result.ErrCode != 0 {
		return fmt.Errorf("WeCom rejected the message: %d %s", result.ErrCode, result.ErrMsg)
	}
	return nil
}

func (n *Notifier) sendTeams(ctx context.Context, request ContactRequest) error {
	fact := func(value string) string {
		if value == "" {
			return "—"
		}
		return value
	}

	payload := map[string]any{
		"type": "message",
		"attachments": []any{
			map[string]any{
				"contentType": "application/vnd.microsoft.card.adaptive",
				"contentUrl":  nil,
				"content": map[string]any{
					"$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
					"type":    "AdaptiveCard",
					"version": "1.4",
					"body": []any{
						map[string]any{
							"type":   "TextBlock",
							"text":   "New contact request",
							"weight": "Bolder",
							"size":   "Medium",
							"wrap":   true,
						},
						map[string]any{
							"type": "FactSet",
							"facts": []any{
								map[string]string{"title": "Name", "value": request.Name},
								map[string]string{"title": "Email", "value": request.Email},
								map[string]string{"title": "Company", "value": fact(request.Company)},
								map[string]string{"title": "Phone/WeChat", "value": fact(request.Phone)},
								map[string]string{"title": "Project", "value": fact(request.ProjectType)},
								map[string]string{"title": "Locale", "value": request.Locale},
								map[string]string{"title": "Source", "value": fact(request.Source)},
							},
						},
						map[string]any{
							"type": "TextBlock",
							"text": request.Message,
							"wrap": true,
						},
					},
				},
			},
		},
	}

	response, err := n.postJSON(ctx, n.teams, payload)
	if err != nil {
		return err
	}
	defer response.Body.Close()
	io.Copy(io.Discard, response.Body)
	return nil
}

func (n *Notifier) sendGeneric(ctx context.Context, request ContactRequest) error {
	response, err := n.postJSON(ctx, n.generic, request)
	if err != nil {
		return err
	}
	defer response.Body.Close()
	io.Copy(io.Discard, response.Body)
	return nil
}

func (n *Notifier) postJSON(ctx context.Context, url string, payload any) (*http.Response, error) {
	body, err := json.Marshal(payload)
	if err != nil {
		return nil, fmt.Errorf("encode webhook payload: %w", err)
	}

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, url, bytes.NewReader(body))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")

	response, err := n.http.Do(req)
	if err != nil {
		return nil, err
	}
	if response.StatusCode < 200 || response.StatusCode >= 300 {
		response.Body.Close()
		return nil, fmt.Errorf("webhook returned %d", response.StatusCode)
	}
	return response, nil
}

func truncateUTF8Bytes(value string, maxBytes int) string {
	if len(value) <= maxBytes {
		return value
	}
	bytesValue := []byte(value)
	for len(bytesValue) > maxBytes {
		_, size := utf8.DecodeLastRune(bytesValue)
		bytesValue = bytesValue[:len(bytesValue)-size]
	}
	return string(bytesValue)
}
