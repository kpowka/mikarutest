package models

type Toy struct {
	ID          int    `json:"id"`
	Name        string `json:"name"`
	Code        string `json:"code"`
	Photo       string `json:"photo"`
	Marketplace string `json:"marketplace"`
	Published   bool   `json:"published"`
	HasSchema   bool   `json:"hasSchema"`
}
