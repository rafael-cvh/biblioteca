import Book from '#models/book'
import { createBookValidator, updateBookValidator } from '#validators/book'
import type { HttpContext } from '@adonisjs/core/http'

export default class BooksController {
  async index({ auth }: HttpContext) {
    return auth.user?.related('books').query()
  }

  async store({ request, auth }: HttpContext) {
    const data = await request.validateUsing(createBookValidator)
    return auth.user?.related('books').create(data)
  }

  async show({ params, response, auth }: HttpContext) {
    const book = await Book.find(params.id)
    if (auth.user?.id !== book?.userId) {
      return response.status(403).json("can't see books from another user")
    }
    return book ?? response.notFound({ error: 'book not found' })
  }

  async update({ params, request, response, auth }: HttpContext) {
    const book = await Book.find(params.id)
    if (auth.user?.id !== book?.userId) {
      return response.status(403).json("can't update books from another user")
    }
    if (!book) return response.notFound({ error: 'book not found' })

    const data = await request.validateUsing(updateBookValidator)
    return book.merge(data).save()
  }

  async destroy({ params, response, auth }: HttpContext) {
    const book = await Book.find(params.id)
    if (auth.user?.id !== book?.userId) {
      return response.status(403).json("can't delete books from another user")
    }
    if (!book) return response.notFound({ error: 'book not found' })

    await book.delete()
    return response.noContent()
  }
}
