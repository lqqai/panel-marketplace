FROM golang:1.24-alpine AS build
WORKDIR /src
COPY . .
RUN CGO_ENABLED=0 go build -o /ext .
FROM alpine:3.21
COPY --from=build /ext /ext
ENTRYPOINT ["/ext"]
