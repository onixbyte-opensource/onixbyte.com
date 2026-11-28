package main

import (
	"bytes"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/gin-gonic/gin"
)

func TestMain(m *testing.M) {
	gin.SetMode(gin.TestMode)
	gin.DefaultWriter = io.Discard
	gin.DefaultErrorWriter = io.Discard
	os.Exit(m.Run())
}

type harness struct {
	router *gin.Engine

	mu            sync.Mutex
	directusCalls int
	webhookCalls  int
	directusBody  []byte
	wecomBody     []byte
}

func newHarness(t *testing.T, per10Min int) *harness {
	t.Helper()

	h := &harness{}

	directus := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		body, _ := io.ReadAll(r.Body)
		h.mu.Lock()
		h.directusCalls++
		h.directusBody = body
		h.mu.Unlock()
		w.Header().Set("Content-Type", "application/json")
		io.WriteString(w, `{"data":{"id":1}}`)
	}))
	t.Cleanup(directus.Close)

	wecom := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		body, _ := io.ReadAll(r.Body)
		h.mu.Lock()
		h.webhookCalls++
		h.wecomBody = body
		h.mu.Unlock()
		w.Header().Set("Content-Type", "application/json")
		io.WriteString(w, `{"errcode":0,"errmsg":"ok"}`)
	}))
	t.Cleanup(wecom.Close)

	router, err := newRouter(Config{
		AllowedOrigins:    []string{"http://example.com"},
		DirectusURL:       directus.URL,
		DirectusToken:     "test-token",
		WeComWebhookURL:   wecom.URL,
		RateLimitPer10Min: per10Min,
		HTTPTimeout:       5 * time.Second,
		MaxBodyBytes:      16 << 10,
	})
	if err != nil {
		t.Fatalf("newRouter: %v", err)
	}
	h.router = router

	return h
}

func (h *harness) calls() (directus, webhook int) {
	h.mu.Lock()
	defer h.mu.Unlock()
	return h.directusCalls, h.webhookCalls
}

func (h *harness) bodies() (directus, webhook []byte) {
	h.mu.Lock()
	defer h.mu.Unlock()
	return append([]byte(nil), h.directusBody...), append([]byte(nil), h.wecomBody...)
}

func request(t *testing.T, router *gin.Engine, method, path, body, origin string) *httptest.ResponseRecorder {
	t.Helper()
	req := httptest.NewRequest(method, path, bytes.NewBufferString(body))
	req.Header.Set("Content-Type", "application/json")
	if origin != "" {
		req.Header.Set("Origin", origin)
	}
	recorder := httptest.NewRecorder()
	router.ServeHTTP(recorder, req)
	return recorder
}

const validPayload = `{
	"name": "Ada Lovelace",
	"email": "ada@example.com",
	"company": "Analytical Engines",
	"phone": "123",
	"project_type": "customSoftware",
	"message": "We would like to discuss a bespoke operations system.",
	"locale": "en-gb",
	"source": "https://onixbyte.com",
	"website": "",
	"elapsed_ms": 3200,
	"consent": true
}`

func TestValidSubmissionStoresAndNotifies(t *testing.T) {
	h := newHarness(t, 100)

	response := request(t, h.router, http.MethodPost, "/api/contact", validPayload, "")

	if response.Code != http.StatusOK {
		t.Fatalf("status = %d, body = %s", response.Code, response.Body.String())
	}

	directusCalls, webhookCalls := h.calls()
	if directusCalls != 1 || webhookCalls != 1 {
		t.Fatalf("calls = %d directus, %d webhook", directusCalls, webhookCalls)
	}

	directusBody, wecomBody := h.bodies()
	var stored map[string]any
	if err := json.Unmarshal(directusBody, &stored); err != nil {
		t.Fatalf("decode Directus payload: %v", err)
	}
	if stored["name"] != "Ada Lovelace" || stored["status"] != "new" {
		t.Fatalf("unexpected Directus payload: %s", directusBody)
	}
	if !strings.Contains(string(wecomBody), "Ada Lovelace") {
		t.Fatalf("WeCom payload missing the name: %s", wecomBody)
	}
}

func TestConsentIsRequired(t *testing.T) {
	h := newHarness(t, 100)
	payload := strings.Replace(validPayload, `"consent": true`, `"consent": false`, 1)

	response := request(t, h.router, http.MethodPost, "/api/contact", payload, "")

	if response.Code != http.StatusBadRequest {
		t.Fatalf("status = %d, want 400", response.Code)
	}
	if directusCalls, webhookCalls := h.calls(); directusCalls != 0 || webhookCalls != 0 {
		t.Fatalf("unexpected calls: %d directus, %d webhook", directusCalls, webhookCalls)
	}
}

func TestHoneypotIsSilentlyAccepted(t *testing.T) {
	h := newHarness(t, 100)
	payload := strings.Replace(validPayload, `"website": ""`, `"website": "https://spam.example"`, 1)

	response := request(t, h.router, http.MethodPost, "/api/contact", payload, "")

	if response.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200", response.Code)
	}
	if directusCalls, webhookCalls := h.calls(); directusCalls != 0 || webhookCalls != 0 {
		t.Fatalf("unexpected calls: %d directus, %d webhook", directusCalls, webhookCalls)
	}
}

func TestInvalidEmailIsRejected(t *testing.T) {
	h := newHarness(t, 100)
	payload := strings.Replace(validPayload, "ada@example.com", "not-an-email", 1)

	response := request(t, h.router, http.MethodPost, "/api/contact", payload, "")

	if response.Code != http.StatusBadRequest {
		t.Fatalf("status = %d, want 400", response.Code)
	}
}

func TestRateLimit(t *testing.T) {
	h := newHarness(t, 1)

	if response := request(t, h.router, http.MethodPost, "/api/contact", validPayload, ""); response.Code != http.StatusOK {
		t.Fatalf("first request status = %d", response.Code)
	}
	if response := request(t, h.router, http.MethodPost, "/api/contact", validPayload, ""); response.Code != http.StatusTooManyRequests {
		t.Fatalf("second request status = %d, want 429", response.Code)
	}
}

func TestCORSPreflight(t *testing.T) {
	h := newHarness(t, 100)

	req := httptest.NewRequest(http.MethodOptions, "/api/contact", nil)
	req.Host = "api.example.com"
	req.Header.Set("Origin", "http://example.com")
	req.Header.Set("Access-Control-Request-Method", http.MethodPost)
	recorder := httptest.NewRecorder()
	h.router.ServeHTTP(recorder, req)

	if recorder.Code != http.StatusNoContent {
		t.Fatalf("status = %d, want 204", recorder.Code)
	}
	if got := recorder.Header().Get("Access-Control-Allow-Origin"); got != "http://example.com" {
		t.Fatalf("Access-Control-Allow-Origin = %q", got)
	}
}
