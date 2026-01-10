import type { GuardsList } from '@ioc:Adonis/Addons/Auth'
import type { HttpContextContract } from '@ioc:Adonis/Core/HttpContext'

export default class AuthMiddleware {
  protected redirectTo = '/login'

  protected async authenticate(
    auth: HttpContextContract['auth'],
    guards: (keyof GuardsList)[]
  ): Promise<any> {
    let guardLastAttempted: string | undefined

    for (let guard of guards) {
      guardLastAttempted = guard

      if (await auth.use(guard).check()) {
        auth.defaultGuard = guard
        return true
      }
    }

    throw new Error(
      `Authentication failed. None of the guards [${guards.join(', ')}] were able to authenticate the request.`
    )
  }

  public async handle(
    { auth, response }: HttpContextContract,
    next: () => Promise<void>,
    customGuards: (keyof GuardsList)[]
  ) {
    const guards = customGuards.length ? customGuards : [auth.name]

    try {
      await this.authenticate(auth, guards)
    } catch (error) {
      return response.unauthorized({ message: 'Non authentifié' })
    }

    await next()
  }
}
