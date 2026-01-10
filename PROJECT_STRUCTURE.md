# 📁 Structure du Projet

Voici l'organisation des fichiers et dossiers de l'API E-commerce.

```
ecommerce-api/
│
├── app/                                    # Code de l'application
│   ├── Controllers/
│   │   └── Http/
│   │       ├── AuthController.ts          # Gestion authentification (login, register, logout)
│   │       ├── CategoriesController.ts    # CRUD catégories
│   │       ├── OrdersController.ts        # Gestion des commandes
│   │       └── ProductsController.ts      # CRUD produits
│   │
│   ├── Models/
│   │   ├── User.ts                        # Modèle utilisateur
│   │   ├── Category.ts                    # Modèle catégorie
│   │   ├── Product.ts                     # Modèle produit
│   │   ├── Order.ts                       # Modèle commande
│   │   └── OrderItem.ts                   # Modèle article de commande
│   │
│   └── Middleware/                        # Middlewares personnalisés (à ajouter)
│
├── config/
│   └── database.ts                        # Configuration PostgreSQL
│
├── database/
│   ├── migrations/
│   │   ├── 1_users.ts                     # Migration table users
│   │   ├── 2_categories.ts                # Migration table categories
│   │   ├── 3_products.ts                  # Migration table products
│   │   ├── 4_orders.ts                    # Migration table orders
│   │   └── 5_order_items.ts               # Migration table order_items
│   │
│   └── seeders/
│       └── MainSeeder.ts                  # Données de test
│
├── start/
│   └── routes.ts                          # Définition des routes API
│
├── .env                                   # Variables d'environnement (NE PAS COMMITER)
├── .gitignore                             # Fichiers à ignorer par Git
├── package.json                           # Dépendances et scripts npm
├── tsconfig.json                          # Configuration TypeScript
├── README.md                              # Documentation principale
├── QUICK_START.md                         # Guide de démarrage rapide
└── api-examples.http                      # Exemples de requêtes API
```

## 📂 Détails des Dossiers

### `/app`
Contient tout le code métier de l'application.

#### `/app/Controllers/Http`
- **AuthController** : Gère l'inscription, la connexion et la déconnexion
- **CategoriesController** : CRUD complet pour les catégories
- **ProductsController** : CRUD produits avec recherche et filtres
- **OrdersController** : Gestion des commandes (création, annulation, mise à jour)

#### `/app/Models`
Modèles Lucid ORM qui représentent les tables de la base de données :
- **User** : Utilisateurs (clients et admins)
- **Category** : Catégories de produits
- **Product** : Catalogue de produits
- **Order** : Commandes des clients
- **OrderItem** : Détails des articles dans chaque commande

### `/config`
Fichiers de configuration de l'application.
- **database.ts** : Configuration de la connexion PostgreSQL

### `/database`

#### `/database/migrations`
Scripts de migration pour créer/modifier les tables.
- Exécutés avec `node ace migration:run`
- Ordre d'exécution : 1 → 2 → 3 → 4 → 5

#### `/database/seeders`
Scripts pour peupler la base avec des données de test.
- Exécutés avec `node ace db:seed`

### `/start`
Fichiers de démarrage de l'application.
- **routes.ts** : Définit toutes les routes de l'API

## 🔗 Relations entre les Modèles

```
User (1) ────────< (N) Order
                        │
                        │
                        │ (1)
                        │
                        ▼
                   (N) OrderItem (N) ────────> (1) Product
                                                      │
                                                      │ (N)
                                                      │
                                                      ▼
                                                  (1) Category
```

### Explication des Relations

1. **User ↔ Order** : Un utilisateur peut avoir plusieurs commandes
2. **Order ↔ OrderItem** : Une commande contient plusieurs articles
3. **Product ↔ OrderItem** : Un produit peut être dans plusieurs commandes
4. **Category ↔ Product** : Une catégorie contient plusieurs produits

## 📋 Tables de la Base de Données

### `users`
Stocke les informations des utilisateurs (clients et administrateurs).

**Colonnes principales :**
- `id` : Identifiant unique
- `email` : Email (unique)
- `password` : Mot de passe hashé
- `first_name`, `last_name` : Nom et prénom
- `role` : 'customer' ou 'admin'
- `is_active` : Compte actif ou non

### `categories`
Catégories pour organiser les produits.

**Colonnes principales :**
- `id` : Identifiant unique
- `name` : Nom de la catégorie
- `slug` : URL-friendly (unique)
- `description` : Description
- `is_active` : Catégorie active ou non

### `products`
Catalogue de tous les produits disponibles.

**Colonnes principales :**
- `id` : Identifiant unique
- `category_id` : Référence vers la catégorie
- `name` : Nom du produit
- `slug` : URL-friendly (unique)
- `description` : Description détaillée
- `price` : Prix actuel
- `compare_at_price` : Prix de comparaison (prix barré)
- `stock` : Quantité en stock
- `sku` : Référence unique du produit
- `images` : Tableau JSON d'URLs d'images
- `is_featured` : Produit mis en avant
- `is_active` : Produit actif ou non

### `orders`
Commandes passées par les utilisateurs.

**Colonnes principales :**
- `id` : Identifiant unique
- `user_id` : Référence vers l'utilisateur
- `order_number` : Numéro de commande unique
- `status` : 'pending', 'processing', 'shipped', 'delivered', 'cancelled'
- `total_amount` : Montant total
- `shipping_address` : Adresse de livraison
- `billing_address` : Adresse de facturation
- `payment_method` : Méthode de paiement
- `payment_status` : 'pending', 'paid', 'failed', 'refunded'

### `order_items`
Détails des articles dans chaque commande.

**Colonnes principales :**
- `id` : Identifiant unique
- `order_id` : Référence vers la commande
- `product_id` : Référence vers le produit
- `quantity` : Quantité commandée
- `price` : Prix unitaire au moment de la commande
- `subtotal` : Prix × quantité

## 🛣️ Routes de l'API

### Authentification (`/api/auth`)
- `POST /register` - Inscription
- `POST /login` - Connexion
- `POST /logout` - Déconnexion (authentifié)
- `GET /me` - Profil utilisateur (authentifié)

### Catégories (`/api/categories`)
- `GET /` - Lister toutes les catégories
- `GET /:id` - Une catégorie spécifique
- `POST /` - Créer (admin)
- `PUT /:id` - Mettre à jour (admin)
- `DELETE /:id` - Supprimer (admin)

### Produits (`/api/products`)
- `GET /` - Lister avec filtres
- `GET /:id` - Un produit spécifique
- `POST /` - Créer (admin)
- `PUT /:id` - Mettre à jour (admin)
- `DELETE /:id` - Supprimer (admin)

### Commandes (`/api/orders`)
- `GET /` - Lister les commandes (authentifié)
- `GET /:id` - Une commande spécifique (authentifié)
- `POST /` - Créer une commande (authentifié)
- `PUT /:id` - Mettre à jour (admin)
- `POST /:id/cancel` - Annuler (authentifié)

## 🔐 Middlewares

### `auth`
Vérifie qu'un utilisateur est authentifié.
- Utilisé sur toutes les routes qui nécessitent une connexion
- Vérifie la validité du token JWT

### Middleware admin (à implémenter)
Pourrait vérifier que l'utilisateur a le rôle 'admin'.
Actuellement, la vérification est faite dans les contrôleurs.

## 📦 Prochaines Fonctionnalités à Ajouter

Voici des suggestions pour étendre le projet :

1. **Middleware Admin** : Middleware dédié pour vérifier le rôle admin
2. **Validation** : Validators pour valider les données d'entrée
3. **Upload d'images** : Système d'upload pour les images de produits
4. **Wishlist** : Permettre aux utilisateurs de sauvegarder des produits favoris
5. **Avis produits** : Système de notes et commentaires
6. **Codes promo** : Système de coupons de réduction
7. **Emails** : Notifications par email (confirmation de commande, etc.)
8. **Statistiques** : Dashboard admin avec graphiques de ventes
9. **Recherche avancée** : Recherche avec filtres multiples (prix, marque, etc.)
10. **Pagination améliorée** : Métadonnées de pagination dans les réponses

## 🧪 Tests (à implémenter)

Structure suggérée pour les tests :

```
tests/
├── functional/
│   ├── auth.spec.ts
│   ├── products.spec.ts
│   ├── categories.spec.ts
│   └── orders.spec.ts
└── unit/
    ├── models/
    │   ├── user.spec.ts
    │   └── product.spec.ts
    └── services/
        └── order.service.spec.ts
```

## 📝 Notes de Développement

- Les mots de passe sont automatiquement hashés avec Argon2
- Les relations Lucid utilisent le chargement eager/lazy selon les besoins
- Les transactions sont utilisées pour les opérations critiques (commandes)
- Le stock est automatiquement mis à jour lors de la création/annulation de commandes
- Les slugs doivent être uniques pour les catégories et produits
