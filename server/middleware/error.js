import mongoose from "mongoose"

export function errorHandler(err, _req, res, _next) {
  let status = err.status || 500
  let message = err.message || "Internal Server Error"
  let details = err.details

  //Here I map common Mongoose errors to proper HTTP codes
  if (err instanceof mongoose.Error.ValidationError) {
    status = 400
    message = "Validation Error"
    details = Object.values(err.errors).map((e) => ({ field: e.path, message: e.message }))
  }
  if (err?.name === "CastError") {
    status = 400
    message = "Invalid ID"
    details = [{ field: err.path, value: err.value }]
  }

  res.status(status).json({ error: message, ...(details ? { details } : {}) })
}
