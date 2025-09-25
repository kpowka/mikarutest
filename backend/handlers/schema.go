package handlers

import (
	"encoding/json"
	"io"
	"log"
	"mikaru/db"
	"mikaru/models"
	"net/http"

	"github.com/gorilla/mux"
)

// Получить схему по toy_id
func GetSchemaByToyID(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]

	var s models.Schema
	err := db.DB.QueryRow("SELECT id, toy_id, name, materials, parts FROM schemas WHERE toy_id=$1", id).
		Scan(&s.ID, &s.ToyID, &s.Name, &s.Materials, &s.Parts)
	if err != nil {
		http.Error(w, "Schema not found", http.StatusNotFound)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(s)
}

// Получить схему по коду игрушки
func GetSchemaByToyCode(w http.ResponseWriter, r *http.Request) {
	code := mux.Vars(r)["code"]

	// Сначала ищем toy_id по коду игрушки
	var toyID string
	err := db.DB.QueryRow("SELECT id FROM toys WHERE code=$1", code).Scan(&toyID)
	if err != nil {
		http.Error(w, "Toy not found", http.StatusNotFound)
		return
	}

	// Потом ищем схему по toy_id
	var s models.Schema
	err = db.DB.QueryRow("SELECT id, toy_id, name, materials, parts FROM schemas WHERE toy_id=$1", toyID).
		Scan(&s.ID, &s.ToyID, &s.Name, &s.Materials, &s.Parts)
	if err != nil {
		http.Error(w, "Schema not found", http.StatusNotFound)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(s)
}

func UpdateToySchemaStatus(w http.ResponseWriter, r *http.Request) {
	id := mux.Vars(r)["id"]
	var body struct {
		HasSchema bool `json:"hasSchema"`
	}
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		http.Error(w, "Invalid body", http.StatusBadRequest)
		return
	}

	_, err := db.DB.Exec("UPDATE toys SET has_schema=$1 WHERE id=$2", body.HasSchema, id)
	if err != nil {
		http.Error(w, "Failed to update toy", http.StatusInternalServerError)
		return
	}
	w.WriteHeader(http.StatusOK)
}

// Сохранить/обновить схему
func SaveSchema(w http.ResponseWriter, r *http.Request) {
	var s models.Schema
	body, _ := io.ReadAll(r.Body)
	log.Println("RAW:", string(body))

	if err := json.Unmarshal(body, &s); err != nil {
		log.Println("Unmarshal error:", err)
		http.Error(w, "Bad request: "+err.Error(), http.StatusBadRequest)
		return
	}

	_, err := db.DB.Exec(`
        INSERT INTO schemas (id, toy_id, name, materials, parts)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (id) DO UPDATE 
        SET toy_id = EXCLUDED.toy_id,
            name = EXCLUDED.name,
            materials = EXCLUDED.materials,
            parts = EXCLUDED.parts
    `, s.ID, s.ToyID, s.Name, s.Materials, s.Parts)

	if err != nil {
		log.Println("DB error:", err)
		http.Error(w, "DB error: "+err.Error(), http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]any{"success": true})
}
