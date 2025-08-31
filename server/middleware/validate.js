import { AppError } from "../utils/app-error.js"

function isInt(n) {
  return Number.isInteger(n)
}

export function validateCreateMovie(req, _res, next) {
  const body = req.body ?? {}
  const errors = []

  if (!body.title || typeof body.title !== "string" || body.title.trim().length === 0) {
    errors.push({ field: "title", message: "title is required and must be a non-empty string" })
  }
  if (body.director != null && typeof body.director !== "string") {
    errors.push({ field: "director", message: "director must be a string" })
  }
  if (body.releaseYear != null) {
    if (
      typeof body.releaseYear !== "number" ||
      !isInt(body.releaseYear) ||
      body.releaseYear < 1888 ||
      body.releaseYear > 2100
    ) {
      errors.push({ field: "releaseYear", message: "releaseYear must be an integer between 1888 and 2100" })
    }
  }
  if (body.genre != null && typeof body.genre !== "string") {
    errors.push({ field: "genre", message: "genre must be a string" })
  }
  if (body.rating != null) {
    if (typeof body.rating !== "number" || body.rating < 1 || body.rating > 10) {
      errors.push({ field: "rating", message: "rating must be a number between 1 and 10" })
    }
  }

  if (errors.length) return next(new AppError(400, "Validation Error", errors))
  next()
}

export function validateUpdateMovie(req, _res, next) {
  const body = req.body ?? {}
  const errors = []

  if (body.title != null && (typeof body.title !== "string" || body.title.trim().length === 0)) {
    errors.push({ field: "title", message: "title must be a non-empty string" })
  }
  if (body.director != null && typeof body.director !== "string") {
    errors.push({ field: "director", message: "director must be a string" })
  }
  if (body.releaseYear != null) {
    if (
      typeof body.releaseYear !== "number" ||
      !isInt(body.releaseYear) ||
      body.releaseYear < 1888 ||
      body.releaseYear > 2100
    ) {
      errors.push({ field: "releaseYear", message: "releaseYear must be an integer between 1888 and 2100" })
    }
  }
  if (body.genre != null && typeof body.genre !== "string") {
    errors.push({ field: "genre", message: "genre must be a string" })
  }
  if (body.rating != null) {
    if (typeof body.rating !== "number" || body.rating < 1 || body.rating > 10) {
      errors.push({ field: "rating", message: "rating must be a number between 1 and 10" })
    }
  }

  if (errors.length) return next(new AppError(400, "Validation Error", errors))
  next()
}
