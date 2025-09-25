package models

import "encoding/json"

type Schema struct {
	ID        string          `json:"id"`    // теперь строка
	ToyID     string          `json:"toyId"` // тоже строка (можно оставить пустым или дублировать ID)
	Name      string          `json:"name"`
	Materials json.RawMessage `json:"materials"` // [{id,name}]
	Parts     json.RawMessage `json:"parts"`     // [{id,name,rows}]
}
