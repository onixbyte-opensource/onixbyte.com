package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"net/mail"
	"strings"
	"unicode/utf8"

	"github.com/gin-gonic/gin"
)

// ContactRequest mirrors the JSON contract used by the front end.
type ContactRequest struct {
	Name        string `json:"name" binding:"required"`
	Email       string `json:"email" binding:"required,email"`
	Company     string `json:"company"`
	Phone       string `json:"phone"`
	ProjectType string `json:"project_type"`
	Message     string `json:"message" binding:"required"`
	Locale      string `json:"locale"`
	Source      string `json:"source"`
	Website     string `json:"website"`
	ElapsedMS   int64  `json:"elapsed_ms"`
	Consent     bool   `json:"consent"`
}

func (r *ContactRequest) normalize() {
	r.Name = strings.TrimSpace(r.Name)
	r.Email = strings.TrimSpace(r.Email)
	r.Company = strings.TrimSpace(r.Company)
	r.Phone = strings.TrimSpace(r.Phone)
	r.ProjectType = strings.TrimSpace(r.ProjectType)
	r.Message = strings.TrimSpace(r.Message)
	r.Locale = strings.TrimSpace(r.Locale)
	r.Source = strings.TrimSpace(r.Source)
	r.Website = strings.TrimSpace(r.Website)
	if r.Locale == "" {
		r.Locale = "en-gb"
	}
}

func (r ContactRequest) validate() string {
	if !r.Consent {
		return "Consent is required."
	}
	if n := utf8.RuneCountInString(r.Name); n < 2 || n > 100 {
		return "A name is required."
	}
	if len(r.Email) > 200 {
		return "A valid email is required."
	}
	if address, err := mail.ParseAddress(r.Email); err != nil || address.Address != r.Email {
		return "A valid email is required."
	}
	if utf8.RuneCountInString(r.Company) > 200 || utf8.RuneCountInString(r.Phone) > 200 {
		return "A field is too long."
	}
	if utf8.RuneCountInString(r.ProjectType) > 100 || utf8.RuneCountInString(r.Source) > 200 {
		return "A field is too long."
	}
	if n := utf8.RuneCountInString(r.Message); n < 10 {
		return "A longer message is required."
	} else if n > 5000 {
		return "The message is too long."
	}
	if r.Locale != "en-gb" && r.Locale != "zh-hans" {
		return "Unsupported locale."
	}
	return ""
}

type ContactHandler struct {
	cfg      Config
	directus *DirectusClient
	notifier *Notifier
}

func newContactHandler(cfg Config) *ContactHandler {
	return &ContactHandler{
		cfg:      cfg,
		directus: NewDirectusClient(cfg),
		notifier: NewNotifier(cfg),
	}
}

func (h *ContactHandler) Contact(c *gin.Context) {
	c.Request.Body = http.MaxBytesReader(c.Writer, c.Request.Body, h.cfg.MaxBodyBytes)

	var request ContactRequest
	if err := c.ShouldBindJSON(&request); err != nil {
		var tooLarge *http.MaxBytesError
		if errors.As(err, &tooLarge) {
			c.JSON(http.StatusRequestEntityTooLarge, gin.H{"error": "The request is too large."})
			return
		}
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body."})
		return
	}

	request.normalize()

	// Bots that fill the honeypot or submit instantly get a silent success.
	if request.Website != "" || request.ElapsedMS < 1500 {
		c.JSON(http.StatusOK, gin.H{"ok": true})
		return
	}

	if message := request.validate(); message != "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": message})
		return
	}

	ctx, cancel := context.WithTimeout(c.Request.Context(), h.cfg.HTTPTimeout)
	defer cancel()

	stored := false
	if err := h.directus.Create(ctx, request); err != nil {
		log.Printf("store contact request: %v", err)
	} else {
		stored = true
	}

	notified, failures := h.notifier.Send(ctx, request)
	for _, failure := range failures {
		log.Printf("notify: %v", failure)
	}

	if !stored && notified == 0 {
		c.JSON(http.StatusBadGateway, gin.H{"error": "The request could not be delivered."})
		return
	}

	c.JSON(http.StatusOK, gin.H{"ok": true})
}
