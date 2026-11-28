package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"sync"
)

type DirectusClient struct {
	baseURL  string
	token    string
	email    string
	password string
	http     *http.Client

	mu          sync.Mutex
	cachedToken string
}

func NewDirectusClient(cfg Config) *DirectusClient {
	return &DirectusClient{
		baseURL:  cfg.DirectusURL,
		token:    cfg.DirectusToken,
		email:    cfg.DirectusEmail,
		password: cfg.DirectusPassword,
		http:     &http.Client{Timeout: cfg.HTTPTimeout},
	}
}

type directusContact struct {
	Status      string `json:"status"`
	Name        string `json:"name"`
	Email       string `json:"email"`
	Company     string `json:"company"`
	Phone       string `json:"phone"`
	ProjectType string `json:"project_type"`
	Message     string `json:"message"`
	Locale      string `json:"locale"`
	Source      string `json:"source"`
	Website     string `json:"website"`
	ElapsedMS   int64  `json:"elapsed_ms"`
}

func (d *DirectusClient) Create(ctx context.Context, request ContactRequest) error {
	if d.baseURL == "" {
		return errors.New("DIRECTUS_URL is not configured")
	}

	payload := directusContact{
		Status:      "new",
		Name:        request.Name,
		Email:       request.Email,
		Company:     request.Company,
		Phone:       request.Phone,
		ProjectType: request.ProjectType,
		Message:     request.Message,
		Locale:      request.Locale,
		Source:      request.Source,
		Website:     request.Website,
		ElapsedMS:   request.ElapsedMS,
	}

	return d.do(ctx, http.MethodPost, "/items/contact_requests", payload)
}

func (d *DirectusClient) do(ctx context.Context, method, path string, payload any) error {
	body, err := json.Marshal(payload)
	if err != nil {
		return fmt.Errorf("encode Directus payload: %w", err)
	}

	send := func(forceLogin bool) (*http.Response, error) {
		token, err := d.accessToken(ctx, forceLogin)
		if err != nil {
			return nil, err
		}

		req, err := http.NewRequestWithContext(ctx, method, d.baseURL+path, bytes.NewReader(body))
		if err != nil {
			return nil, err
		}
		req.Header.Set("Authorization", "Bearer "+token)
		req.Header.Set("Content-Type", "application/json")
		return d.http.Do(req)
	}

	response, err := send(false)
	if err != nil {
		return fmt.Errorf("Directus request: %w", err)
	}

	if response.StatusCode == http.StatusUnauthorized && d.email != "" && d.password != "" {
		response.Body.Close()
		response, err = send(true)
		if err != nil {
			return fmt.Errorf("Directus retry: %w", err)
		}
	}
	defer response.Body.Close()

	if response.StatusCode < 200 || response.StatusCode >= 300 {
		detail, _ := io.ReadAll(io.LimitReader(response.Body, 2048))
		return fmt.Errorf("Directus returned %d: %s", response.StatusCode, string(detail))
	}

	io.Copy(io.Discard, response.Body)
	return nil
}

func (d *DirectusClient) accessToken(ctx context.Context, force bool) (string, error) {
	d.mu.Lock()
	defer d.mu.Unlock()

	if d.cachedToken != "" && !force {
		return d.cachedToken, nil
	}
	if d.token != "" {
		d.cachedToken = d.token
		return d.token, nil
	}
	if d.email == "" || d.password == "" {
		return "", errors.New("Directus credentials are not configured")
	}

	loginBody, _ := json.Marshal(map[string]string{"email": d.email, "password": d.password})
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, d.baseURL+"/auth/login", bytes.NewReader(loginBody))
	if err != nil {
		return "", err
	}
	req.Header.Set("Content-Type", "application/json")

	response, err := d.http.Do(req)
	if err != nil {
		return "", fmt.Errorf("Directus login: %w", err)
	}
	defer response.Body.Close()

	if response.StatusCode != http.StatusOK {
		return "", fmt.Errorf("Directus login returned %d", response.StatusCode)
	}

	var login struct {
		Data struct {
			AccessToken string `json:"access_token"`
		} `json:"data"`
	}
	if err := json.NewDecoder(response.Body).Decode(&login); err != nil {
		return "", fmt.Errorf("decode Directus login: %w", err)
	}
	if login.Data.AccessToken == "" {
		return "", errors.New("Directus login returned an empty token")
	}

	d.cachedToken = login.Data.AccessToken
	return d.cachedToken, nil
}
