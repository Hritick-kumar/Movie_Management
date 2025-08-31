import swaggerJSDoc from "swagger-jsdoc"

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Movie Management API",
      version: "1.0.0",
      description: "Express + MongoDB CRUD API for managing movies.",
    },
    servers: [{ url: "/" }],
    components: {
      schemas: {
        Movie: {
          type: "object",
          properties: {
            id: { type: "string", example: "64fb1c3d2f1a2b3c4d5e6f78" },
            title: { type: "string", example: "The Shawshank Redemption" },
            director: { type: "string", example: "Frank Darabont" },
            releaseYear: { type: "integer", example: 1994 },
            genre: { type: "string", example: "Drama" },
            rating: { type: "number", example: 9.3, minimum: 1, maximum: 10 },
            createdAt: { type: "string" },
            updatedAt: { type: "string" },
          },
          required: ["title"],
        },
        CreateMovieInput: {
          type: "object",
          properties: {
            title: { type: "string" },
            director: { type: "string" },
            releaseYear: { type: "integer" },
            genre: { type: "string" },
            rating: { type: "number", minimum: 1, maximum: 10 },
          },
          required: ["title"],
        },
        UpdateMovieInput: {
          type: "object",
          properties: {
            title: { type: "string" },
            director: { type: "string" },
            releaseYear: { type: "integer" },
            genre: { type: "string" },
            rating: { type: "number", minimum: 1, maximum: 10 },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            error: { type: "string" },
            details: { type: "array", items: { type: "object" } },
          },
        },
      },
    },
  },
  apis: ["./server/routes/*.js"], // Scan route files for @openapi annotations
})
