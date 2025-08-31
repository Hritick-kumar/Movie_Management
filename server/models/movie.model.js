import mongoose from "mongoose"

const MovieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    director: { type: String, trim: true },
    releaseYear: { type: Number, min: 1888, max: 2100 },
    genre: { type: String, trim: true },
    rating: { type: Number, min: 1, max: 10 },
  },
  { timestamps: true },
)

MovieSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    ret.id = ret._id.toString()
    delete ret._id
    return ret
  },
})

export const MovieModel = mongoose.models.Movie || mongoose.model("Movie", MovieSchema)
