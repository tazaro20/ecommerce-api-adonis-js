import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import Order from 'App/Models/Order'
import OrderItem from 'App/Models/OrderItem'
import Product from 'App/Models/Product'
import Database from '@ioc:Adonis/Lucid/Database'

export default class OrdersController {
  public async index({ request, response, auth }: HttpContextContract) {
    try {
      const page = request.input('page', 1)
      const limit = request.input('limit', 20)

      let query = Order.query().preload('orderItems', (itemsQuery) => {
        itemsQuery.preload('product')
      })

      // Si l'utilisateur n'est pas admin, montrer seulement ses commandes
      if (auth.user?.role !== 'admin') {
        query.where('user_id', auth.user!.id)
      }

      const orders = await query.orderBy('created_at', 'desc').paginate(page, limit)

      return response.ok(orders)
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la récupération des commandes', error: error.message })
    }
  }

  public async show({ params, response, auth }: HttpContextContract) {
    try {
      const order = await Order.query()
        .where('id', params.id)
        .preload('orderItems', (query) => {
          query.preload('product')
        })
        .preload('user')
        .firstOrFail()

      // Vérifier les permissions
      if (auth.user?.role !== 'admin' && order.userId !== auth.user?.id) {
        return response.forbidden({ message: 'Accès refusé' })
      }

      return response.ok(order)
    } catch (error) {
      return response.notFound({ message: 'Commande non trouvée' })
    }
  }

  public async store({ request, response, auth }: HttpContextContract) {
    const trx = await Database.transaction()

    try {
      const { items, shippingAddress, billingAddress, paymentMethod } = request.all()

      // Valider les items
      if (!items || items.length === 0) {
        return response.badRequest({ message: 'Le panier est vide' })
      }

      let totalAmount = 0
      const orderItems: any[] = []

      // Vérifier la disponibilité et calculer le total
      for (const item of items) {
        const product = await Product.findOrFail(item.productId)

        if (product.stock < item.quantity) {
          await trx.rollback()
          return response.badRequest({
            message: `Stock insuffisant pour ${product.name}`,
          })
        }

        const subtotal = product.price * item.quantity
        totalAmount += subtotal

        orderItems.push({
          productId: product.id,
          quantity: item.quantity,
          price: product.price,
          subtotal,
        })

        // Réduire le stock
        product.stock -= item.quantity
        await product.useTransaction(trx).save()
      }

      // Générer un numéro de commande unique
      const orderNumber = `ORD-${Date.now()}-${auth.user!.id}`

      // Créer la commande
      const order = await Order.create(
        {
          userId: auth.user!.id,
          orderNumber,
          totalAmount,
          shippingAddress,
          billingAddress,
          paymentMethod,
          status: 'pending',
          paymentStatus: 'pending',
        },
        { client: trx }
      )

      // Créer les items de commande
      for (const item of orderItems) {
        await OrderItem.create(
          {
            orderId: order.id,
            ...item,
          },
          { client: trx }
        )
      }

      await trx.commit()

      // Recharger la commande avec les relations
      await order.load('orderItems', (query) => {
        query.preload('product')
      })

      return response.created({
        message: 'Commande créée avec succès',
        order,
      })
    } catch (error) {
      await trx.rollback()
      return response.badRequest({ message: 'Erreur lors de la création de la commande', error: error.message })
    }
  }

  public async update({ params, request, response, auth }: HttpContextContract) {
    try {
      if (auth.user?.role !== 'admin') {
        return response.forbidden({ message: 'Accès refusé' })
      }

      const order = await Order.findOrFail(params.id)

      const data = request.only(['status', 'paymentStatus', 'notes'])

      order.merge(data)
      await order.save()

      return response.ok({
        message: 'Commande mise à jour avec succès',
        order,
      })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la mise à jour de la commande', error: error.message })
    }
  }

  public async cancel({ params, response, auth }: HttpContextContract) {
    const trx = await Database.transaction()

    try {
      const order = await Order.findOrFail(params.id)

      // Vérifier les permissions
      if (auth.user?.role !== 'admin' && order.userId !== auth.user?.id) {
        return response.forbidden({ message: 'Accès refusé' })
      }

      // On ne peut annuler que les commandes en pending ou processing
      if (!['pending', 'processing'].includes(order.status)) {
        return response.badRequest({ message: 'Cette commande ne peut pas être annulée' })
      }

      // Restaurer le stock
      const orderItems = await OrderItem.query()
        .where('order_id', order.id)
        .useTransaction(trx)

      for (const item of orderItems) {
        const product = await Product.findOrFail(item.productId)
        product.stock += item.quantity
        await product.useTransaction(trx).save()
      }

      order.status = 'cancelled'
      await order.useTransaction(trx).save()

      await trx.commit()

      return response.ok({
        message: 'Commande annulée avec succès',
        order,
      })
    } catch (error) {
      await trx.rollback()
      return response.badRequest({ message: 'Erreur lors de l\'annulation de la commande', error: error.message })
    }
  }
}
