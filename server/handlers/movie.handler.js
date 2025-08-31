import {
  createMovieService,
  listMoviesService,
  getMovieByIdService,
  updateMovieByIdService,
  deleteMovieByIdService,
} from "../services/movie.service.js"

export async function listMovies(req, res, next) {
  try {
    const rawPage = Number.parseInt(req.query.page, 10)
    const rawLimit = Number.parseInt(req.query.limit, 10)
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1
    const limitUnclamped = Number.isFinite(rawLimit) && rawLimit > 0 ? rawLimit : 10
    const limit = Math.min(limitUnclamped, 100)

    const { data, meta } = await listMoviesService({ page, limit })
    res.json({ data, meta })
  } catch (err) {
    next(err)
  }
}

export async function getMovie(req, res, next) {
  try {
    const movie = await getMovieByIdService(req.params.id)
    res.json({ data: movie })
  } catch (err) {
    next(err)
  }
}

export async function createMovie(req, res, next) {
  try {
    const movie = await createMovieService(req.body)
    res.status(201).json({ data: movie })
  } catch (err) {
    next(err)
  }
}

export async function updateMovie(req, res, next) {
  try {
    const movie = await updateMovieByIdService(req.params.id, req.body)
    res.json({ data: movie })
  } catch (err) {
    next(err)
  }
}

export async function deleteMovie(req, res, next) {
  try {
    await deleteMovieByIdService(req.params.id)
    res.status(204).send()
  } catch (err) {
    next(err)
  }
}
