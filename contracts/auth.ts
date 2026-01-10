import { AuthContract } from '@ioc:Adonis/Addons/Auth'
import User from 'App/Models/User'

declare module '@ioc:Adonis/Core/HttpContext' {
  interface HttpContextContract {
    auth: AuthContract
  }
}

declare module '@ioc:Adonis/Addons/Auth' {
  interface ProvidersList {
    user: {
      implementation: LucidProviderContract<typeof User>
      config: LucidProviderConfig<typeof User>
    }
  }

  interface GuardsList {
    api: {
      implementation: OATGuardContract<'user', 'api'>
      config: OATGuardConfig<'user'>
      client: OATClientContract<'user'>
    }
  }
}
