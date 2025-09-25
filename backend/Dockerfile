FROM golang:1.20-alpine AS build
WORKDIR /src
COPY . .
RUN go build -o /bin/server ./cmd/server

FROM alpine:3.18
RUN apk add --no-cache ca-certificates
COPY --from=build /bin/server /bin/server
COPY ./static /static
COPY ./videos /videos
EXPOSE 8080
CMD ["/bin/server"]
