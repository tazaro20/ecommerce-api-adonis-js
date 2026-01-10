import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Category from 'App/Models/Category'

export default class CategoriesController {
  public async index({ response }: HttpContextContract) {
    try {
      const categories = await Category.query()
        .where('is_active', true)
        .orderBy('name', 'asc')

      return response.ok(categories)
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la récupération des catégories', error: error.message })
    }
  }

  public async show({ params, response }: HttpContextContract) {
    try {
      const category = await Category.query()
        .where('id', params.id)
        .preload('products', (query) => {
          query.where('is_active', true)
        })
        .firstOrFail()

      return response.ok(category)
    } catch (error) {
      return response.notFound({ message: 'Catégorie non trouvée' })
    }
  }

  public async store({ request, response, auth }: HttpContextContract) {
    try {
      if (auth.user?.role !== 'admin') {
        return response.forbidden({ message: 'Accès refusé' })
      }

      const data = request.only(['name', 'slug', 'description', 'image'])

      const category = await Category.create(data)

      return response.created({
        message: 'Catégorie créée avec succès',
        category,
      })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la création de la catégorie', error: error.message })
    }
  }

  public async update({ params, request, response, auth }: HttpContextContract) {
    try {
      if (auth.user?.role !== 'admin') {
        return response.forbidden({ message: 'Accès refusé' })
      }

      const category = await Category.findOrFail(params.id)

      const data = request.only(['name', 'slug', 'description', 'image', 'isActive'])

      category.merge(data)
      await category.save()

      return response.ok({
        message: 'Catégorie mise à jour avec succès',
        category,
      })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la mise à jour de la catégorie', error: error.message })
    }
  }

  public async destroy({ params, response, auth }: HttpContextContract) {
    try {
      if (auth.user?.role !== 'admin') {
        return response.forbidden({ message: 'Accès refusé' })
      }

      const category = await Category.findOrFail(params.id)
      await category.delete()

      return response.ok({ message: 'Catégorie supprimée avec succès' })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la suppression de la catégorie', error: error.message })
    }
  }
}
