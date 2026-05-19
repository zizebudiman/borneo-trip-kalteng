# BorneoTrip Web Admin + CRUD Knowledge Graph Neo4j

Paket ini adalah versi web admin yang sudah disesuaikan agar dapat mengelola data **Knowledge Graph Neo4j**.

## Struktur Utama

```txt
borneo-trip-admin-neo4j-crud/
├─ backend/
│  ├─ Express API
│  ├─ Login admin tetap memakai MySQL
│  ├─ Upload foto memakai folder uploads
│  └─ CRUD Destinasi/Kategori/Wilayah langsung ke Neo4j
│
└─ web-admin/
   └─ React web admin
```

## Data KG yang Bisa CRUD di Admin

```txt
Node:
- Destinasi
- Kategori
- Wilayah

Relationship:
- (Destinasi)-[:BERKATEGORI]->(Kategori)
- (Destinasi)-[:BERLOKASI_DI]->(Wilayah)
```

Menu admin yang sudah terhubung ke Neo4j:

```txt
- Destinasi
- Kategori
- Wilayah
```

## Alur Setelah Disambungkan

```txt
Admin tambah/edit/hapus destinasi
        ↓
Backend admin Express
        ↓
Neo4j Knowledge Graph
        ↓
Web utama BorneoTrip membaca data terbaru
        ↓
AI/QA ikut membaca data terbaru
```

## Cara Run Backend Admin

Buka terminal pertama:

```powershell
cd "C:\Users\ASUS\OneDrive\Documents\Skripsi\borneo-trip-admin-neo4j-crud\backend"

Copy-Item .env.example .env -Force

npm install
npm run seed:admin
npm run dev
```

Buka file `.env`, pastikan bagian Neo4j sama dengan backend FastAPI web utama:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
API_URL=http://localhost:5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=borneo_trip_db
DB_PORT=3306

NEO4J_URI=bolt://127.0.0.1:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=borneotrip123
NEO4J_DATABASE=neo4j

JWT_SECRET=ganti_dengan_secret_yang_panjang
JWT_EXPIRES_IN=7d
```

Catatan:
- MySQL masih dipakai untuk login admin.
- Neo4j dipakai untuk CRUD destinasi, kategori, dan wilayah.

## Cara Run Web Admin

Buka terminal kedua:

```powershell
cd "C:\Users\ASUS\OneDrive\Documents\Skripsi\borneo-trip-admin-neo4j-crud\web-admin"

Copy-Item .env.example .env -Force

npm install
npm run dev
```

Isi `.env` web admin:

```env
VITE_API_URL=http://localhost:5000/api
```

Buka:

```txt
http://localhost:5174
```

Login default:

```txt
Email    : admin@borneotrip.com
Password : admin123
```

## Endpoint Neo4j Admin

```txt
GET    /api/categories
POST   /api/categories
PUT    /api/categories/:id
DELETE /api/categories/:id

GET    /api/regions
POST   /api/regions
PUT    /api/regions/:id
DELETE /api/regions/:id

GET    /api/destinations/admin/list
GET    /api/destinations/:id
POST   /api/destinations/admin
PUT    /api/destinations/admin/:id
DELETE /api/destinations/admin/:id
```

## Catatan Foto

Foto yang diupload dari admin disimpan di:

```txt
backend/uploads/destinations
```

Lalu path foto disimpan di Neo4j sebagai:

```txt
d.main_image
d.gallery_images
```

Agar web utama menampilkan foto dari admin, backend FastAPI web utama perlu ikut mengembalikan property:

```txt
main_image
gallery_images
```

Kalau web utama belum menampilkan foto, data destinasi tetap muncul, tetapi foto akan memakai fallback image dari frontend.
