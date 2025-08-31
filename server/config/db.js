import "dotenv/config"
import mongoose from "mongoose"
import { MongoMemoryServer } from "mongodb-memory-server"

let memoryServer = null

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (mongoose.connection.readyState === 1) return mongoose.connection

  if (!uri) {
    memoryServer = await MongoMemoryServer.create()
    uri = memoryServer.getUri()
    // eslint-disable-next-line no-console
    console.log("[db] Using in-memory MongoDB at", uri)
  } else {
    // eslint-disable-next-line no-console
    console.log("[db] Connecting to MongoDB at", uri.replace(/\/\/[^@]*@/, "//****:****@"))
  }

  mongoose.set("strictQuery", true)
  await mongoose.connect(uri, { dbName: "moviesdb" })
  // eslint-disable-next-line no-console
  console.log("[db] Connected")
  return mongoose.connection
}

export async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close()
    // eslint-disable-next-line no-console
    console.log("[db] Disconnected")
  }
  if (memoryServer) {
    await memoryServer.stop()
    // eslint-disable-next-line no-console
    console.log("[db] Stopped in-memory MongoDB")
    memoryServer = null
  }
}
