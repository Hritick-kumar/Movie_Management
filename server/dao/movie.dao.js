import { MovieModel } from "../models/movie.model.js"

export async function createMovieDAO(data) {
  const doc = await MovieModel.create(data)
  return doc.toJSON()
}

export async function listMoviesDAO({ page = 1, limit = 10 } = {}) {
  const filter = {}
  const [total, docs] = await Promise.all([
    MovieModel.countDocuments(filter),
    MovieModel.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
  ])
  return { data: docs.map((d) => d.toJSON()), total }
}

export async function getMovieByIdDAO(id) {
  const doc = await MovieModel.findById(id)
  return doc ? doc.toJSON() : null
}

export async function updateMovieByIdDAO(id, data) {
  const doc = await MovieModel.findByIdAndUpdate(id, data, { new: true, runValidators: true })
  return doc ? doc.toJSON() : null
}

export async function deleteMovieByIdDAO(id) {
  const doc = await MovieModel.findByIdAndDelete(id)
  return !!doc
}
