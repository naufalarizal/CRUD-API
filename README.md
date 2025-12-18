# Node.js CRUD REST API (Categories & Products)

This project implements a simple REST API using Node.js, Express and SQLite (via Sequelize).

Features:
- Categories: create, list, detail, update, delete
- Products: create, list, detail, update, delete (each product belongs to a category)

Getting started

1. Install dependencies

```powershell
cd "d:\\WEB PEMOGRAMANNNNN!!!!!\\Tugasnodejs"
npm install
```

2. Start server (development)

```powershell
npm run dev
```

3. API endpoints (all JSON):

- Categories
  - `POST /categories`  { "name": "..." }
  - `GET /categories`
  - `GET /categories/:id`
  - `PUT /categories/:id` { "name": "..." }
  - `DELETE /categories/:id`

- Products
  - `POST /products` { "name":"...", "price":123.45, "category_id":1 }
  - `GET /products`
  - `GET /products/:id`
  - `PUT /products/:id` { "name":"...", "price":123.45, "category_id":1 }
  - `DELETE /products/:id`

Notes
- Database file `database.sqlite` will be created automatically on first run.
- Requests and responses use JSON format as required by the assignment.

Example curl (create category):

```powershell
curl -Method POST -ContentType "application/json" -Body '{"name":"Electronics"}' http://localhost:3000/categories
```

If you want, I can run the server here and run a few tests, or create Postman collection. Which would you like next?
