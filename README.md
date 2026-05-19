# BorneoTrip Main Neo4j - Backend Sama + Frontend BorneoTrip

Paket ini sudah dirapikan sesuai permintaan:

```txt
borneo-trip-main-neo4j-fixed/
├─ backend/
└─ borneo-trip-frontend/
```

## Yang Sudah Disesuaikan

- Backend tetap memakai backend FastAPI + Neo4j yang sama.
- Folder frontend utama bernama `borneo-trip-frontend`.
- Folder frontend duplikat sudah dihapus.
- `node_modules`, `venv`, `dist`, dan cache tidak ikut dimasukkan agar file lebih bersih.
- Frontend sudah diarahkan ke backend:
  `http://localhost:8000`
- Package frontend sudah dipin ke versi stabil agar tidak error `rolldown`.

## Endpoint Backend yang Dipakai Frontend

```txt
GET  /api/public/categories
GET  /api/public/regions
GET  /api/public/destinations
GET  /api/public/destinations/{destination_id}
POST /api/qa/ask
```

## Cara Run Backend

Buka terminal VS Code pertama:

```powershell
cd "C:\Users\ASUS\OneDrive\Documents\Skripsi\borneo-trip-main-neo4j-fixed\backend"

py -3.11 -m venv venv
.\venv\Scripts\activate

python -m pip install fastapi uvicorn neo4j python-dotenv pydantic pydantic-settings

Copy-Item .env.example .env -Force
notepad .env
```

Isi password Neo4j kamu di `.env`:

```env
FRONTEND_URL=http://localhost:5173
NEO4J_URI=neo4j://127.0.0.1:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=PASSWORD_NEO4J_KAMU
NEO4J_DATABASE=neo4j
```

Jalankan backend:

```powershell
.\venv\Scripts\python.exe -m uvicorn main:app --reload --port 8000
```

Cek backend:

```txt
http://localhost:8000/docs
```

## Cara Run Frontend

Buka terminal VS Code kedua:

```powershell
cd "C:\Users\ASUS\OneDrive\Documents\Skripsi\borneo-trip-main-neo4j-fixed\borneo-trip-frontend"

Copy-Item .env.example .env -Force

npm install
npm run dev
```

Buka:

```txt
http://localhost:5173
```

## Catatan Penting

Jika frontend muncul tetapi data belum tampil, cek backend di Swagger:

```txt
http://localhost:8000/docs
```

Jalankan `GET /api/public/categories`. Kalau masih error 500, penyebabnya biasanya password Neo4j di backend `.env` belum benar.
