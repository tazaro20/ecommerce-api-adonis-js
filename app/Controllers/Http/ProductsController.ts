import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Product from 'App/Models/Product'
import Database from '@ioc:Adonis/Lucid/Database'

export default class ProductsController {
  public async index({ request, response }: HttpContextContract) {
    try {
      const page = request.input('page', 1)
      const limit = request.input('limit', 20)
      const categoryId = request.input('category_id')
      const search = request.input('search')
      const featured = request.input('featured')

      const query = Product.query()
        .where('is_active', true)
        .preload('category')

      if (categoryId) {
        query.where('category_id', categoryId)
      }

      if (search) {
        query.where((builder) => {
          builder.where('name', 'ILIKE', `%${search}%`)
            .orWhere('description', 'ILIKE', `%${search}%`)
        })
      }

      if (featured === 'true') {
        query.where('is_featured', true)
      }

      const products = await query.paginate(page, limit)

      return response.ok(products)
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la récupération des produits', error: error.message })
    }
  }

  public async show({ params, response }: HttpContextContract) {
    try {
      const product = await Product.query()
        .where('id', params.id)
        .preload('category')
        .firstOrFail()

      return response.ok(product)
    } catch (error) {
      return response.notFound({ message: 'Produit non trouvé' })
    }
  }

  public async store({ request, response, auth }: HttpContextContract) {
    try {
      // Vérifier que l'utilisateur est admin
      if (auth.user?.role !== 'admin') {
        return response.forbidden({ message: 'Accès refusé' })
      }

      const data = request.only([
        'categoryId',
        'name',
        'slug',
        'description',
        'price',
        'compareAtPrice',
        'stock',
        'sku',
        'images',
        'isFeatured',
      ])

      const product = await Product.create(data)

      return response.created({
        message: 'Produit créé avec succès',
        product,
      })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la création du produit', error: error.message })
    }
  }

  public async update({ params, request, response, auth }: HttpContextContract) {
    try {
      if (auth.user?.role !== 'admin') {
        return response.forbidden({ message: 'Accès refusé' })
      }

      const product = await Product.findOrFail(params.id)

      const data = request.only([
        'categoryId',
        'name',
        'slug',
        'description',
        'price',
        'compareAtPrice',
        'stock',
        'sku',
        'images',
        'isActive',
        'isFeatured',
      ])

      product.merge(data)
      await product.save()

      return response.ok({
        message: 'Produit mis à jour avec succès',
        product,
      })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la mise à jour du produit', error: error.message })
    }
  }

  public async destroy({ params, response, auth }: HttpContextContract) {
    try {
      if (auth.user?.role !== 'admin') {
        return response.forbidden({ message: 'Accès refusé' })
      }

      const product = await Product.findOrFail(params.id)
      await product.delete()

      return response.ok({ message: 'Produit supprimé avec succès' })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la suppression du produit', error: error.message })
    }
  }
}
