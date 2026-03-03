# Container Compose Sammlung

Fertige Compose-Setups zum schnellen Starten. Alle kompatibel mit **Docker Compose** und **Podman Compose**.

## Starten

```bash
cd <Ordner>
docker compose up -d        # oder: podman compose up -d
```

## Stoppen

```bash
docker compose down          # Container stoppen
docker compose down -v       # Container + Volumes löschen (Daten weg!)
```

---

## Übersicht

| Ordner                 | Was                                    | Ports                        |
|------------------------|----------------------------------------|------------------------------|
| **MySQL**              | MySQL 8 + Adminer                      | 3306, 8080                   |
| **PHP**                | PHP 8.3 Apache (nur PHP)               | 8080                         |
| **PHP + MySQL**        | PHP 8.3 Apache + MySQL 8 + Adminer     | 8080, 3306, 8081             |
| **MongoDB**            | MongoDB 7 + Mongo Express              | 27017, 8081                  |
| **Node.js + MongoDB**  | Node.js Express + MongoDB + Mongo Expr.| 3000, 27017, 8081            |
| **PostgreSQL**         | PostgreSQL 16 + pgAdmin                | 5432, 8080                   |
| **Python + PostgreSQL**| Python FastAPI + PostgreSQL + pgAdmin  | 8000, 5432, 8080             |
| **Redis**              | Redis 7 + Redis Commander              | 6379, 8081                   |
| **WordPress**          | WordPress + MySQL 8                    | 8080                         |
| **Nginx**              | Nginx Alpine (statische Dateien)       | 8080                         |

---

## Hinweise

- Jeder Ordner hat eine `.env`-Datei mit Standard-Passwörtern — **vor Produktivbetrieb unbedingt ändern!**
- Alle Images nutzen `docker.io/` Präfix, damit sie mit Podman ohne Rückfragen funktionieren.
- Daten werden in benannten Volumes gespeichert und bleiben nach `compose down` erhalten (nur `down -v` löscht sie).
- Bei Port-Konflikten einfach die Ports in der `compose.yaml` anpassen.
