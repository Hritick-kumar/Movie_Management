import test from "node:test"
import assert from "node:assert/strict"
import request from "supertest"
import { app } from "../server/app.js"
import { connectDB, disconnectDB } from "../server/config/db.js"

await connectDB() // uses in-memory by default

test("POST /movies creates a movie (201)", async () => {
  const res = await request(app).post("/movies").send({
    title: "The Shawshank Redemption",
    director: "Frank Darabont",
    releaseYear: 1994,
    genre: "Drama",
    rating: 9.3,
  })
  assert.equal(res.status, 201)
  assert.ok(res.body.data.id)
  assert.equal(res.body.data.title, "The Shawshank Redemption")
})

let createdId = null

test("GET /movies lists movies (200)", async () => {
  const list = await request(app).get("/movies")
  assert.equal(list.status, 200)
  assert.ok(Array.isArray(list.body.data))
  assert.ok(list.body.data.length >= 1)
  assert.ok(list.body.meta)
  assert.equal(typeof list.body.meta.page, "number")
  assert.equal(typeof list.body.meta.limit, "number")
  assert.equal(typeof list.body.meta.total, "number")
  assert.equal(typeof list.body.meta.totalPages, "number")
  createdId = list.body.data[0].id
})

test("GET /movies supports pagination (limit & page)", async () => {
  
  await request(app).post("/movies").send({
    title: "The Godfather",
    director: "Francis Ford Coppola",
    releaseYear: 1972,
    genre: "Crime",
    rating: 9.2,
  })
  await request(app).post("/movies").send({
    title: "The Dark Knight",
    director: "Christopher Nolan",
    releaseYear: 2008,
    genre: "Action",
    rating: 9.0,
  })

  const page1 = await request(app).get("/movies").query({ limit: 1, page: 1 })
  assert.equal(page1.status, 200)
  assert.equal(page1.body.meta.limit, 1)
  assert.equal(page1.body.meta.page, 1)
  assert.ok(page1.body.meta.total >= 3)
  assert.ok(Array.isArray(page1.body.data))
  assert.equal(page1.body.data.length, 1)

  const page2 = await request(app).get("/movies").query({ limit: 1, page: 2 })
  assert.equal(page2.status, 200)
  assert.equal(page2.body.meta.page, 2)
  assert.equal(page2.body.data.length, 1)
  
  if (page1.body.meta.total >= 2) {
    assert.notEqual(page1.body.data[0].id, page2.body.data[0].id)
  }
})

test("GET /movies clamps and defaults invalid pagination", async () => {
  const res = await request(app).get("/movies").query({ limit: -5, page: "abc" })
  assert.equal(res.status, 200)
  // defaults to page=1, limit=10
  assert.equal(res.body.meta.page, 1)
  assert.equal(res.body.meta.limit, 10)
})

test("GET /movies/:id returns movie (200)", async () => {
  const res = await request(app).get(`/movies/${createdId}`)
  assert.equal(res.status, 200)
  assert.equal(res.body.data.id, createdId)
})

test("PUT /movies/:id updates movie (200)", async () => {
  const res = await request(app).put(`/movies/${createdId}`).send({ rating: 9.5 })
  assert.equal(res.status, 200)
  assert.equal(res.body.data.rating, 9.5)
})

test("Validation: POST /movies without title (400)", async () => {
  const res = await request(app).post("/movies").send({ rating: 8 })
  assert.equal(res.status, 400)
  assert.equal(res.body.error, "Validation Error")
})

test("DELETE /movies/:id deletes movie (204)", async () => {
  const res = await request(app).delete(`/movies/${createdId}`)
  assert.equal(res.status, 204)
})

test("GET /movies/:id after delete (404)", async () => {
  const res = await request(app).get(`/movies/${createdId}`)
  assert.equal(res.status, 404)
})

test("Swagger UI is served (200)", async () => {
  const res = await request(app).get("/api-docs/")
  assert.equal(res.status, 200)
  assert.match(res.text, /Swagger UI/)
})

test("OpenAPI JSON is served (200)", async () => {
  const res = await request(app).get("/api-docs.json")
  assert.equal(res.status, 200)
  assert.equal(res.body.openapi, "3.0.0")
  // basic check that paths exist
  assert.ok(res.body.paths)
})

test.after(async () => {
  await disconnectDB()
})
