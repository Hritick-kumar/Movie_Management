import express from "express"
import swaggerUi from "swagger-ui-express"
import { swaggerSpec } from "./openapi.js"
import { movieRouter } from "./routes/movie.routes.js"
import { errorHandler } from "./middleware/error.js"

export const app = express()

app.use(express.json())

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok" })
})

// Serve OpenAPI JSON and Swagger UI
app.get("/api-docs.json", (_req, res) => res.json(swaggerSpec))
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// API routes
app.use("/movies", movieRouter)

// Error handling
app.use(errorHandler)
