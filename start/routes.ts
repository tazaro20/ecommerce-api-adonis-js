import Route from '@ioc:Adonis/Core/Route'

// Route de santé
Route.get('/', async () => {
  return { message: 'API E-commerce - Bienvenue!' }
})

Route.get('/health', async () => {
  return { status: 'OK', timestamp: new Date().toISOString() }
})

// Routes d'authentification
Route.group(() => {
  Route.post('/register', 'AuthController.register')
  Route.post('/login', 'AuthController.login')
  Route.post('/logout', 'AuthController.logout').middleware('auth')
  Route.get('/me', 'AuthController.me').middleware('auth')
}).prefix('/api/auth')

// Routes des catégories
Route.group(() => {
  Route.get('/', 'CategoriesController.index')
  Route.get('/:id', 'CategoriesController.show')
  Route.post('/', 'CategoriesController.store').middleware('auth')
  Route.put('/:id', 'CategoriesController.update').middleware('auth')
  Route.delete('/:id', 'CategoriesController.destroy').middleware('auth')
}).prefix('/api/categories')

// Routes des produits
Route.group(() => {
  Route.get('/', 'ProductsController.index')
  Route.get('/:id', 'ProductsController.show')
  Route.post('/', 'ProductsController.store').middleware('auth')
  Route.put('/:id', 'ProductsController.update').middleware('auth')
  Route.delete('/:id', 'ProductsController.destroy').middleware('auth')
}).prefix('/api/products')

// Routes des commandes
Route.group(() => {
  Route.get('/', 'OrdersController.index')
  Route.get('/:id', 'OrdersController.show')
  Route.post('/', 'OrdersController.store')
  Route.put('/:id', 'OrdersController.update')
  Route.post('/:id/cancel', 'OrdersController.cancel')
}).prefix('/api/orders').middleware('auth')
