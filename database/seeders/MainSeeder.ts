import BaseSeeder from '@ioc:Adonis/Lucid/Seeder'
import User from 'App/Models/User'
import Category from 'App/Models/Category'
import Product from 'App/Models/Product'

export default class extends BaseSeeder {
  public async run() {
    // Créer un admin
    const admin = await User.create({
      email: 'admin@ecommerce.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'System',
      role: 'admin',
      phone: '+237600000000',
    })

    // Créer quelques utilisateurs
    const user1 = await User.create({
      email: 'john@example.com',
      password: 'password123',
      firstName: 'John',
      lastName: 'Doe',
      role: 'customer',
      phone: '+237611111111',
    })

    const user2 = await User.create({
      email: 'jane@example.com',
      password: 'password123',
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'customer',
      phone: '+237622222222',
    })

    // Créer des catégories
    const electronics = await Category.create({
      name: 'Électronique',
      slug: 'electronique',
      description: 'Appareils électroniques et gadgets',
      isActive: true,
    })

    const fashion = await Category.create({
      name: 'Mode',
      slug: 'mode',
      description: 'Vêtements et accessoires',
      isActive: true,
    })

    const home = await Category.create({
      name: 'Maison & Jardin',
      slug: 'maison-jardin',
      description: 'Articles pour la maison et le jardin',
      isActive: true,
    })

    const books = await Category.create({
      name: 'Livres',
      slug: 'livres',
      description: 'Livres et magazines',
      isActive: true,
    })

    // Créer des produits pour Électronique
    await Product.createMany([
      {
        categoryId: electronics.id,
        name: 'iPhone 14 Pro',
        slug: 'iphone-14-pro',
        description: 'Le dernier iPhone avec la puce A16 Bionic et un écran Super Retina XDR',
        price: 1099.99,
        compareAtPrice: 1299.99,
        stock: 50,
        sku: 'IPH14PRO-128',
        images: ['iphone14pro-1.jpg', 'iphone14pro-2.jpg'],
        isActive: true,
        isFeatured: true,
      },
      {
        categoryId: electronics.id,
        name: 'MacBook Pro 16"',
        slug: 'macbook-pro-16',
        description: 'MacBook Pro avec puce M2 Pro, 16 pouces',
        price: 2499.99,
        stock: 30,
        sku: 'MBP16-M2-512',
        images: ['macbook-1.jpg', 'macbook-2.jpg'],
        isActive: true,
        isFeatured: true,
      },
      {
        categoryId: electronics.id,
        name: 'AirPods Pro 2',
        slug: 'airpods-pro-2',
        description: 'Écouteurs sans fil avec réduction active du bruit',
        price: 249.99,
        stock: 100,
        sku: 'AIRPODS-PRO2',
        images: ['airpods-1.jpg'],
        isActive: true,
        isFeatured: false,
      },
    ])

    // Créer des produits pour Mode
    await Product.createMany([
      {
        categoryId: fashion.id,
        name: 'T-Shirt Premium Coton',
        slug: 't-shirt-premium-coton',
        description: 'T-shirt en coton bio de haute qualité',
        price: 29.99,
        compareAtPrice: 39.99,
        stock: 200,
        sku: 'TSHIRT-PREM-M',
        images: ['tshirt-1.jpg'],
        isActive: true,
        isFeatured: false,
      },
      {
        categoryId: fashion.id,
        name: 'Jean Slim Fit',
        slug: 'jean-slim-fit',
        description: 'Jean slim fit confortable et élégant',
        price: 79.99,
        stock: 150,
        sku: 'JEAN-SLIM-32',
        images: ['jean-1.jpg', 'jean-2.jpg'],
        isActive: true,
        isFeatured: false,
      },
    ])

    // Créer des produits pour Maison & Jardin
    await Product.createMany([
      {
        categoryId: home.id,
        name: 'Cafetière Italienne',
        slug: 'cafetiere-italienne',
        description: 'Cafetière italienne classique en aluminium',
        price: 34.99,
        stock: 75,
        sku: 'CAFE-ITAL-6CUP',
        images: ['cafetiere-1.jpg'],
        isActive: true,
        isFeatured: false,
      },
      {
        categoryId: home.id,
        name: 'Plante d\'intérieur - Monstera',
        slug: 'plante-monstera',
        description: 'Belle plante Monstera Deliciosa pour votre intérieur',
        price: 24.99,
        stock: 40,
        sku: 'PLANT-MONS-MED',
        images: ['monstera-1.jpg'],
        isActive: true,
        isFeatured: true,
      },
    ])

    // Créer des produits pour Livres
    await Product.createMany([
      {
        categoryId: books.id,
        name: 'Le Petit Prince',
        slug: 'le-petit-prince',
        description: 'Le classique d\'Antoine de Saint-Exupéry',
        price: 12.99,
        stock: 500,
        sku: 'BOOK-PETITPRINCE',
        images: ['petitprince-1.jpg'],
        isActive: true,
        isFeatured: false,
      },
    ])

    console.log('✅ Seeding terminé avec succès!')
    console.log('👤 Admin: admin@ecommerce.com / admin123')
    console.log('👤 User1: john@example.com / password123')
    console.log('👤 User2: jane@example.com / password123')
  }
}
