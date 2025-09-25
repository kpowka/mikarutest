package main

import (
	"log"
	"mikaru/db"
	"mikaru/handlers"
	"mikaru/middleware"
	"net/http"
	"os"

	"github.com/gorilla/mux"
	"github.com/joho/godotenv"
)

// CORS middleware
func withCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Разрешаем фронт на localhost:3000
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		// Для preflight-запросов (OPTIONS)
		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}

func main() {
	godotenv.Load()
	db.Init()

	r := mux.NewRouter()

	// Роуты
	r.HandleFunc("/api/auth/login", handlers.Login).Methods("POST")
	r.HandleFunc("/api/toys", handlers.GetToys).Methods("GET")
	r.Handle("/api/toys", middleware.JWTAuth(http.HandlerFunc(handlers.AddToy))).Methods("POST")
	r.HandleFunc("/api/toys/code/{code}", handlers.GetToyByCode).Methods("GET")
	r.HandleFunc("/api/schema/{id}", handlers.GetSchemaByToyID).Methods("GET")
	r.Handle("/api/schema", middleware.JWTAuth(http.HandlerFunc(handlers.SaveSchema))).Methods("POST")
	r.HandleFunc("/api/schema/code/{code}", handlers.GetSchemaByToyCode).Methods("GET")
	r.HandleFunc("/api/toys/{id}/update-schema-status", handlers.UpdateToySchemaStatus).Methods("POST")
	r.HandleFunc("/api/schema/code/{code}", handlers.GetSchemaByToyCode).Methods("GET")

	// Порт
	port := os.Getenv("PORT")
	if port == "" {
		port = "5000"
	}

	log.Println("Server started on port", port)
	// Оборачиваем router в CORS
	log.Fatal(http.ListenAndServe(":"+port, withCORS(r)))
}
