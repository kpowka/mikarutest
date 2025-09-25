package handlers

import (
	"encoding/json"
	"mikaru/db"
	"mikaru/models"
	"net/http"

	"github.com/gorilla/mux"
)

func GetToys(w http.ResponseWriter, r *http.Request) {
	rows, _ := db.DB.Query("SELECT id, name, code, photo, marketplace, published, has_schema FROM toys ORDER BY id ASC")
	var toys []models.Toy
	for rows.Next() {
		var t models.Toy
		rows.Scan(&t.ID, &t.Name, &t.Code, &t.Photo, &t.Marketplace, &t.Published, &t.HasSchema)
		toys = append(toys, t)
	}
	json.NewEncoder(w).Encode(toys)
}

func AddToy(w http.ResponseWriter, r *http.Request) {
	var t models.Toy
	json.NewDecoder(r.Body).Decode(&t)
	err := db.DB.QueryRow(
		"INSERT INTO toys (name, code, photo, marketplace, published, has_schema) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id",
		t.Name, t.Code, t.Photo, t.Marketplace, t.Published, t.HasSchema,
	).Scan(&t.ID)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	json.NewEncoder(w).Encode(t)
}

func GetToyByCode(w http.ResponseWriter, r *http.Request) {
	code := mux.Vars(r)["code"]
	row := db.DB.QueryRow("SELECT id, name, code, photo, marketplace, published, has_schema FROM toys WHERE code=$1", code)
	var t models.Toy
	err := row.Scan(&t.ID, &t.Name, &t.Code, &t.Photo, &t.Marketplace, &t.Published, &t.HasSchema)
	if err != nil {
		http.Error(w, "Toy not found", http.StatusNotFound)
		return
	}
	json.NewEncoder(w).Encode(t)
}
