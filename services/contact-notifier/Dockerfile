# syntax=docker/dockerfile:1

FROM golang:1.27.4-alpine AS build

ARG TARGETOS=linux
ARG TARGETARCH=amd64
ARG GOPROXY=https://goproxy.cn,direct
ENV GOPROXY=${GOPROXY}
ENV GOSUMDB=off

WORKDIR /src

COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN CGO_ENABLED=0 GOOS=${TARGETOS} GOARCH=${TARGETARCH} \
    go build -trimpath -ldflags="-s -w" -o /out/contact-notifier .

FROM gcr.io/distroless/static-debian12:nonroot

COPY --from=build /out/contact-notifier /contact-notifier

EXPOSE 8787
ENTRYPOINT ["/contact-notifier"]