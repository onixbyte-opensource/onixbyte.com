package main

import (
	"context"
	"errors"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func newRouter(cfg Config) (*gin.Engine, error) {
	if cfg.GinDebug {
		gin.SetMode(gin.DebugMode)
	} else {
		gin.SetMode(gin.ReleaseMode)
	}

	router := gin.New()
	if err := router.SetTrustedProxies(cfg.TrustedProxies); err != nil {
		return nil, err
	}

	router.Use(
		gin.Logger(),
		gin.Recovery(),
		securityHeaders(),
		cors.New(cors.Config{
			AllowOrigins: cfg.AllowedOrigins,
			AllowMethods: []string{http.MethodPost, http.MethodOptions},
			AllowHeaders: []string{"Content-Type"},
			MaxAge:       12 * time.Hour,
		}),
	)

	handler := newContactHandler(cfg)
	router.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"ok": true})
	})
	router.OPTIONS("/api/contact", func(c *gin.Context) {
		c.Status(http.StatusNoContent)
	})
	router.POST("/api/contact", rateLimitMiddleware(cfg.RateLimitPer10Min), handler.Contact)

	return router, nil
}

func securityHeaders() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Header("X-Content-Type-Options", "nosniff")
		c.Next()
	}
}

func main() {
	cfg := loadConfig()

	if cfg.DirectusURL == "" {
		log.Println("warning: DIRECTUS_URL is not set; submissions cannot be stored")
	}
	if cfg.DirectusToken == "" && (cfg.DirectusEmail == "" || cfg.DirectusPassword == "") {
		log.Println("warning: no Directus credentials configured; submissions cannot be stored")
	}
	if cfg.WeComWebhookURL == "" && cfg.TeamsWebhookURL == "" && cfg.GenericWebhookURL == "" {
		log.Println("warning: no notification webhooks configured; submissions are only stored in Directus")
	}

	router, err := newRouter(cfg)
	if err != nil {
		log.Fatalf("invalid router configuration: %v", err)
	}

	server := &http.Server{
		Addr:              ":" + cfg.Port,
		Handler:           router,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       20 * time.Second,
		WriteTimeout:      20 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	go func() {
		log.Printf("contact-notifier listening on :%s", cfg.Port)
		if err := server.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
			log.Fatalf("server failed: %v", err)
		}
	}()

	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	if err := server.Shutdown(ctx); err != nil {
		log.Printf("graceful shutdown failed: %v", err)
	}
}
