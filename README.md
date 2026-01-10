# API E-commerce avec AdonisJS 5

API REST complète pour un site e-commerce développée avec AdonisJS 5 et PostgreSQL.

## 🚀 Fonctionnalités

- **Authentification** : Inscription, connexion, déconnexion avec tokens JWT
- **Gestion des produits** : CRUD complet avec pagination et recherche
- **Gestion des catégories** : Organisation des produits par catégories
- **Gestion des commandes** : Création, suivi et annulation de commandes
- **Gestion du stock** : Mise à jour automatique lors des commandes
- **Autorisation** : Rôles utilisateur (customer/admin)

## 📋 Prérequis

- Node.js >= 14.x
- PostgreSQL >= 12.x
- npm ou yarn

## 🔧 Installation

### 1. Cloner le projet

```bash
git clone <votre-repo>
cd ecommerce-api
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configuration de la base de données

Créez une base de données PostgreSQL :

```sql
CREATE DATABASE ecommerce;
```

Ensuite, configurez le fichier `.env` avec vos informations :

```env
PORT=3333
HOST=0.0.0.0
NODE_ENV=development
APP_KEY=votre-clé-secrète-ici
DRIVE_DISK=local
SESSION_DRIVER=cookie

# Database PostgreSQL
DB_CONNECTION=pg
PG_HOST=127.0.0.1
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=votre_mot_de_passe
PG_DB_NAME=ecommerce

# JWT
JWT_SECRET=votre-jwt-secret-key
```

### 4. Exécuter les migrations

```bash
node ace migration:run
```

### 5. Démarrer le serveur

```bash
# Mode développement
npm run dev

# Mode production
npm run build
npm start
```

L'API sera accessible sur `http://localhost:3333`

## 📚 Documentation API

### Authentication

#### Inscription
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+237123456789"
}
```

#### Connexion
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Obtenir l'utilisateur connecté
```http
GET /api/auth/me
Authorization: Bearer <token>
```

#### Déconnexion
```http
POST /api/auth/logout
Authorization: Bearer <token>
```

### Catégories

#### Lister toutes les catégories
```http
GET /api/categories
```

#### Obtenir une catégorie
```http
GET /api/categories/:id
```

#### Créer une catégorie (Admin)
```http
POST /api/categories
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Électronique",
  "slug": "electronique",
  "description": "Produits électroniques",
  "image": "url-de-l-image"
}
```

#### Mettre à jour une catégorie (Admin)
```http
PUT /api/categories/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Électronique Premium",
  "isActive": true
}
```

#### Supprimer une catégorie (Admin)
```http
DELETE /api/categories/:id
Authorization: Bearer <admin-token>
```

### Produits

#### Lister les produits
```http
GET /api/products?page=1&limit=20&category_id=1&search=phone&featured=true
```

#### Obtenir un produit
```http
GET /api/products/:id
```

#### Créer un produit (Admin)
```http
POST /api/products
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "categoryId": 1,
  "name": "iPhone 14 Pro",
  "slug": "iphone-14-pro",
  "description": "Dernier iPhone avec puce A16",
  "price": 1099.99,
  "compareAtPrice": 1299.99,
  "stock": 50,
  "sku": "IPH14PRO-128",
  "images": ["url1.jpg", "url2.jpg"],
  "isFeatured": true
}
```

#### Mettre à jour un produit (Admin)
```http
PUT /api/products/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "price": 999.99,
  "stock": 45,
  "isActive": true
}
```

#### Supprimer un produit (Admin)
```http
DELETE /api/products/:id
Authorization: Bearer <admin-token>
```

### Commandes

#### Lister les commandes
```http
GET /api/orders?page=1&limit=20
Authorization: Bearer <token>
```

#### Obtenir une commande
```http
GET /api/orders/:id
Authorization: Bearer <token>
```

#### Créer une commande
```http
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "productId": 1,
      "quantity": 2
    },
    {
      "productId": 3,
      "quantity": 1
    }
  ],
  "shippingAddress": "123 Rue Example, Douala, Cameroun",
  "billingAddress": "123 Rue Example, Douala, Cameroun",
  "paymentMethod": "card"
}
```

#### Mettre à jour une commande (Admin)
```http
PUT /api/orders/:id
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "status": "shipped",
  "paymentStatus": "paid",
  "notes": "Commande expédiée via DHL"
}
```

#### Annuler une commande
```http
POST /api/orders/:id/cancel
Authorization: Bearer <token>
```

## 🗄️ Structure de la base de données

### Tables principales

- **users** : Utilisateurs (clients et admins)
- **categories** : Catégories de produits
- **products** : Produits du catalogue
- **orders** : Commandes clients
- **order_items** : Détails des articles commandés

## 🔐 Sécurité

- Mots de passe hashés avec Argon2
- Authentification JWT
- Validation des données d'entrée
- Protection CORS
- Limitation des requêtes (rate limiting)

## 🛠️ Commandes utiles

```bash
# Créer une migration
node ace make:migration nom_de_la_migration

# Créer un modèle
node ace make:model NomDuModele

# Créer un contrôleur
node ace make:controller NomDuControleur

# Réinitialiser la base de données
node ace migration:rollback
node ace migration:run

# Créer un seeder
node ace make:seeder NomDuSeeder

# Exécuter les seeders
node ace db:seed
```

## 📝 Variables d'environnement

Toutes les variables d'environnement doivent être définies dans le fichier `.env` :

- `PORT` : Port du serveur (défaut: 3333)
- `HOST` : Hôte du serveur
- `APP_KEY` : Clé secrète de l'application
- `PG_HOST` : Hôte PostgreSQL
- `PG_PORT` : Port PostgreSQL
- `PG_USER` : Utilisateur PostgreSQL
- `PG_PASSWORD` : Mot de passe PostgreSQL
- `PG_DB_NAME` : Nom de la base de données
- `JWT_SECRET` : Clé secrète pour les tokens JWT

## 🚦 Statuts des commandes

- `pending` : En attente
- `processing` : En cours de traitement
- `shipped` : Expédiée
- `delivered` : Livrée
- `cancelled` : Annulée

## 💳 Statuts de paiement

- `pending` : En attente
- `paid` : Payé
- `failed` : Échoué
- `refunded` : Remboursé

## 📦 Extensions possibles

- Système de wishlist
- Avis et notes sur les produits
- Codes promo et réductions
- Gestion des images avec upload
- Notifications email
- Tableau de bord admin
- Statistiques de vente
- Export des données

## 📄 Licence

MIT

## 👨‍💻 Auteur

Votre nom
