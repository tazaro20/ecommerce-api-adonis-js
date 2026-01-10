import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'
import User from 'App/Models/User'
import Hash from '@ioc:Adonis/Core/Hash'

export default class AuthController {
  public async register({ request, response }: HttpContextContract) {
    try {
      const data = request.only(['email', 'password', 'firstName', 'lastName', 'phone'])

      const existingUser = await User.findBy('email', data.email)
      if (existingUser) {
        return response.badRequest({ message: 'Cet email est déjà utilisé' })
      }

      const user = await User.create({
        ...data,
        role: 'customer',
      })

      return response.created({
        message: 'Inscription réussie',
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        },
      })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de l\'inscription', error: error.message })
    }
  }

  public async login({ request, response, auth }: HttpContextContract) {
    try {
      const { email, password } = request.only(['email', 'password'])

      const user = await User.findBy('email', email)
      if (!user) {
        return response.unauthorized({ message: 'Identifiants invalides' })
      }

      if (!user.isActive) {
        return response.unauthorized({ message: 'Compte désactivé' })
      }

      const isPasswordValid = await Hash.verify(user.password, password)
      if (!isPasswordValid) {
        return response.unauthorized({ message: 'Identifiants invalides' })
      }

      const token = await auth.use('api').generate(user, {
        expiresIn: '7days',
      })

      return response.ok({
        message: 'Connexion réussie',
        token: token.token,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
        },
      })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la connexion', error: error.message })
    }
  }

  public async logout({ auth, response }: HttpContextContract) {
    try {
      await auth.use('api').revoke()
      return response.ok({ message: 'Déconnexion réussie' })
    } catch (error) {
      return response.badRequest({ message: 'Erreur lors de la déconnexion' })
    }
  }

  public async me({ auth, response }: HttpContextContract) {
    try {
      const user = auth.user!
      return response.ok({
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          phone: user.phone,
        },
      })
    } catch (error) {
      return response.unauthorized({ message: 'Non authentifié' })
    }
  }
}
