# Endpoint Admin Neo4j

Backend admin berjalan di:

```txt
http://localhost:5000/api
```

## Auth Admin

```txt
POST /auth/admin/login
GET  /auth/admin/profile
```

## Kategori KG

```txt
GET    /categories
POST   /categories
PUT    /categories/:id
DELETE /categories/:id
```

## Wilayah KG

```txt
GET    /regions
POST   /regions
PUT    /regions/:id
DELETE /regions/:id
```

## Destinasi KG

```txt
GET    /destinations/admin/list
GET    /destinations/:id
POST   /destinations/admin
PUT    /destinations/admin/:id
DELETE /destinations/admin/:id
DELETE /destinations/admin/images/:imageId
```

## Property Destinasi yang Dikelola

```txt
id
nama
kategori
wilayah
provinsi
alamat
rating
jumlah_ulasan
latitude
longitude
telepon
website
url
teks_nlp
main_image
gallery_images
facilities
opening_hours
ticket_price
status
```
