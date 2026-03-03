// Initiales JS-Skript fuer MongoDB
// Wird beim ersten Start automatisch ausgefuehrt

db = db.getSiblingDB('meine_datenbank');

db.createCollection('beispiel');

db.beispiel.insertMany([
    { name: "Eintrag 1", erstellt_am: new Date() },
    { name: "Eintrag 2", erstellt_am: new Date() }
]);

print("Initiale Daten erfolgreich eingefuegt.");
