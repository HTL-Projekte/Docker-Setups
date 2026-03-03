<?php
$host = getenv('MYSQL_HOST') ?: 'mysql';
$db   = getenv('MYSQL_DATABASE') ?: 'meine_datenbank';
$user = getenv('MYSQL_USER') ?: 'benutzer';
$pass = getenv('MYSQL_PASSWORD') ?: 'passwort';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "<h1>PHP + MySQL läuft!</h1>";
    echo "<p>Verbindung zur Datenbank erfolgreich.</p>";
} catch (PDOException $e) {
    echo "<h1>Fehler</h1>";
    echo "<p>Verbindung fehlgeschlagen: " . $e->getMessage() . "</p>";
}
?>
