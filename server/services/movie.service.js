import {
  createMovieDAO,
  listMoviesDAO,
  getMovieByIdDAO,
  updateMovieByIdDAO,
  deleteMovieByIdDAO,
} from "../dao/movie.dao.js"
import { AppError } from "../utils/app-error.js"

export async function createMovieService(payload) {
  return await createMovieDAO(payload)
}

export async function listMoviesService({ page = 1, limit = 10 } = {}) {
  const { data, total } = await listMoviesDAO({ page, limit })
  const totalPages = Math.max(1, Math.ceil(total / limit))
  return { data, meta: { page, limit, total, totalPages } }
}

export async function getMovieByIdService(id) {
  const movie = await getMovieByIdDAO(id)
  if (!movie) throw new AppError(404, "Movie not found")
  return movie
}

export async function updateMovieByIdService(id, payload) {
  const updated = await updateMovieByIdDAO(id, payload)
  if (!updated) throw new AppError(404, "Movie not found")
  return updated
}

export async function deleteMovieByIdService(id) {
  const deleted = await deleteMovieByIdDAO(id)
  if (!deleted) throw new AppError(404, "Movie not found")
  return { success: true }
}
