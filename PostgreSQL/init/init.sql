-- Initiales SQL-Skript
-- Wird beim ersten Start automatisch ausgefuehrt

CREATE TABLE IF NOT EXISTS beispiel (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    erstellt_am TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO beispiel (name) VALUES ('Eintrag 1'), ('Eintrag 2');
