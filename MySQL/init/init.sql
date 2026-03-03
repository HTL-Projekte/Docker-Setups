-- Initiales SQL-Skript
-- Wird beim ersten Start automatisch ausgeführt

-- Beispiel-Tabelle (kann angepasst oder entfernt werden)
CREATE TABLE IF NOT EXISTS beispiel (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    erstellt_am TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
