package main

import (
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/joho/godotenv"
)

// Config is loaded from the environment (and an optional .env file).
type Config struct {
	Port              string
	AllowedOrigins    []string
	TrustedProxies    []string
	DirectusURL       string
	DirectusToken     string
	DirectusEmail     string
	DirectusPassword  string
	WeComWebhookURL   string
	TeamsWebhookURL   string
	GenericWebhookURL string
	RateLimitPer10Min int
	GinDebug          bool
	HTTPTimeout       time.Duration
	MaxBodyBytes      int64
}

func loadConfig() Config {
	_ = godotenv.Load()

	rateLimit := envInt("RATE_LIMIT_PER_10MIN", 5)
	if rateLimit < 1 {
		rateLimit = 1
	}

	return Config{
		Port: env("PORT", "8787"),
		AllowedOrigins: csv(env(
			"ALLOWED_ORIGINS",
			"http://localhost:5173,http://localhost:4173,https://onixbyte.com,https://onixbyte.cn",
		)),
		TrustedProxies:    csv(os.Getenv("TRUSTED_PROXIES")),
		DirectusURL:       strings.TrimRight(env("DIRECTUS_URL", ""), "/"),
		DirectusToken:     os.Getenv("DIRECTUS_TOKEN"),
		DirectusEmail:     os.Getenv("DIRECTUS_EMAIL"),
		DirectusPassword:  os.Getenv("DIRECTUS_PASSWORD"),
		WeComWebhookURL:   os.Getenv("WECOM_WEBHOOK_URL"),
		TeamsWebhookURL:   os.Getenv("TEAMS_WEBHOOK_URL"),
		GenericWebhookURL: os.Getenv("GENERIC_WEBHOOK_URL"),
		RateLimitPer10Min: rateLimit,
		GinDebug:          strings.EqualFold(os.Getenv("GIN_MODE"), "debug"),
		HTTPTimeout:       15 * time.Second,
		MaxBodyBytes:      16 << 10,
	}
}

func env(key, fallback string) string {
	if value := strings.TrimSpace(os.Getenv(key)); value != "" {
		return value
	}
	return fallback
}

func envInt(key string, fallback int) int {
	value, err := strconv.Atoi(strings.TrimSpace(os.Getenv(key)))
	if err != nil {
		return fallback
	}
	return value
}

func csv(value string) []string {
	if strings.TrimSpace(value) == "" {
		return nil
	}
	parts := strings.Split(value, ",")
	result := make([]string, 0, len(parts))
	for _, part := range parts {
		if trimmed := strings.TrimSpace(part); trimmed != "" {
			result = append(result, trimmed)
		}
	}
	return result
}
