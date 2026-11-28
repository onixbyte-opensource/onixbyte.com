GO ?= go
BINARY ?= bin/contact-notifier-linux-amd64
GOARCH ?= amd64

.PHONY: build-linux test run tidy

build-linux:
	CGO_ENABLED=0 GOOS=linux GOARCH=$(GOARCH) $(GO) build -trimpath -ldflags="-s -w" -o $(BINARY) .

test:
	$(GO) test ./...

run:
	$(GO) run .

tidy:
	$(GO) mod tidy