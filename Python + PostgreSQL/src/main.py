import os
import psycopg2
from fastapi import FastAPI
import uvicorn

app = FastAPI()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://benutzer:passwort@postgres:5432/meine_datenbank")


@app.get("/")
def read_root():
    try:
        conn = psycopg2.connect(DATABASE_URL)
        cur = conn.cursor()
        cur.execute("SELECT version();")
        version = cur.fetchone()[0]
        cur.close()
        conn.close()
        return {"message": "Python + PostgreSQL läuft!", "pg_version": version}
    except Exception as e:
        return {"error": str(e)}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
