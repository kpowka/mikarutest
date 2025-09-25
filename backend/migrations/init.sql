CREATE DATABASE toydb;

\c toydb

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE toys (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  photo VARCHAR(255),
  marketplace VARCHAR(255),
  published BOOLEAN DEFAULT FALSE,
  has_schema BOOLEAN DEFAULT FALSE
);

CREATE TABLE schemas (
  id SERIAL PRIMARY KEY,
  toy_id INT REFERENCES toys(id),
  materials TEXT,
  details TEXT,
  rows JSON
);

-- Добавляем администратора (пароль: admin123)
INSERT INTO users (username, password) VALUES (
  'admin', 
  '$2a$10$5O6zKzpLlxHCBc7D5/N6LOfce5i69KXc5YB2jV0N2f6C0D0xL6f3a'
);
