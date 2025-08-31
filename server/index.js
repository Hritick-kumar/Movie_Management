import "dotenv/config"
import { app } from "./app.js"
import { connectDB } from "./config/db.js"

const PORT = process.env.PORT || 3001

async function main() {
  await connectDB(process.env.MONGODB_URI) 
  app.listen(PORT, () => {
    
    console.log(`[server] Listening on http://localhost:${PORT}  | Swagger: http://localhost:${PORT}/api-docs`)
  })
}

main().catch((err) => {
  
  console.error("[server] Failed to start:", err)
  process.exit(1)
})
