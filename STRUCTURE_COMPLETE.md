# 📁 Structure Complète du Projet (Mise à jour)

Voici l'organisation complète et mise à jour des fichiers et dossiers de l'API E-commerce.

```
ecommerce-api/
│
├── app/                                    # Code de l'application
│   ├── Controllers/
│   │   └── Http/
│   │       ├── AuthController.ts          # 🔐 Gestion authentification (login, register, logout)
│   │       ├── CategoriesController.ts    # 📂 CRUD catégories
│   │       ├── OrdersController.ts        # 🛒 Gestion des commandes
│   │       └── ProductsController.ts      # 📦 CRUD produits
│   │
│   ├── Models/
│   │   ├── User.ts                        # 👤 Modèle utilisateur
│   │   ├── Category.ts                    # 📂 Modèle catégorie
│   │   ├── Product.ts                     # 📦 Modèle produit
│   │   ├── Order.ts                       # 🛒 Modèle commande
│   │   └── OrderItem.ts                   # 📝 Modèle article de commande
│   │
│   └── Middleware/
│       └── Auth.ts                        # ✅ NOUVEAU - Middleware d'authentification
│
├── config/
│   ├── database.ts                        # 🗄️ Configuration PostgreSQL
│   └── auth.ts                            # ✅ NOUVEAU - Configuration de l'authentification
│
├── contracts/
│   └── auth.ts                            # ✅ NOUVEAU - Types TypeScript pour Auth
│
├── database/
│   ├── migrations/
│   │   ├── 1_users.ts                     # Migration table users
│   │   ├── 2_categories.ts                # Migration table categories
│   │   ├── 3_products.ts                  # Migration table products
│   │   ├── 4_orders.ts                    # Migration table orders
│   │   ├── 5_order_items.ts               # Migration table order_items
│   │   └── 6_api_tokens.ts                # ✅ NOUVEAU - Migration table api_tokens (pour JWT)
│   │
│   └── seeders/
│       └── MainSeeder.ts                  # 🌱 Données de test
│
├── start/
│   ├── routes.ts                          # 🛣️ Définition des routes API
│   └── kernel.ts                          # ✅ NOUVEAU - Enregistrement des middlewares
│
├── .env                                   # 🔧 Variables d'environnement (NE PAS COMMITER)
├── .gitignore                             # 📝 Fichiers à ignorer par Git
├── package.json                           # 📦 Dépendances et scripts npm (MISE À JOUR)
├── tsconfig.json                          # ⚙️ Configuration TypeScript
├── README.md                              # 📖 Documentation principale
├── QUICK_START.md                         # 🚀 Guide de démarrage rapide
├── PROJECT_STRUCTURE.md                   # 📁 Ce fichier (structure du projet)
└── api-examples.http                      # 🧪 Exemples de requêtes API
```

## ✅ Nouveaux Fichiers Ajoutés

### 1. `/config/auth.ts`
**Rôle :** Configure le système d'authentification AdonisJS
- Définit le guard 'api' avec le driver 'oat' (Opaque Access Tokens)
- Configure le provider Lucid pour utiliser le modèle User
- Configure le stockage des tokens dans la table `api_tokens`

```typescript
// Extrait du fichier
const authConfig: AuthConfig = {
  guard: 'api',
  guards: {
    api: {
      driver: 'oat',
      provider: {
        driver: 'lucid',
        model: () => import('App/Models/User'),
      },
      tokenProvider: {
        type: 'api',
        driver: 'database',
        table: 'api_tokens',
      },
    },
  },
}
```

### 2. `/contracts/auth.ts`
**Rôle :** Définit les types TypeScript pour l'authentification
- Permet à TypeScript de reconnaître `auth` dans HttpContext
- Définit les interfaces pour les providers et guards
- **Résout l'erreur : "Property 'auth' does not exist on type 'HttpContextContract'"**

```typescript
declare module '@ioc:Adonis/Addons/Auth' {
  import User from 'App/Models/User'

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
```

### 3. `/app/Middleware/Auth.ts`
**Rôle :** Middleware qui vérifie l'authentification
- Vérifie que l'utilisateur est connecté via un token valide
- Retourne une erreur 401 si non authentifié
- Utilisé sur les routes protégées

```typescript
// Utilisation dans routes.ts
Route.get('/me', 'AuthController.me').middleware('auth')
```

### 4. `/start/kernel.ts`
**Rôle :** Enregistre les middlewares globaux et nommés
- Configure le middleware 'auth' pour être utilisable dans les routes
- Enregistre le BodyParser pour parser les requêtes JSON

```typescript
Server.middleware.registerNamed({
  auth: () => import('App/Middleware/Auth'),
})
```

### 5. `/database/migrations/6_api_tokens.ts`
**Rôle :** Crée la table pour stocker les tokens d'authentification
- Stocke les tokens JWT générés lors de la connexion
- Permet de révoquer les tokens (déconnexion)
- Gère l'expiration des tokens

**Structure de la table :**
```sql
CREATE TABLE api_tokens (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  type VARCHAR NOT NULL,
  token VARCHAR(64) UNIQUE NOT NULL,
  expires_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL
);
```

## 🔄 Fichiers Mis à Jour

### `package.json`
**Ajouts :**
- `@adonisjs/repl`: REPL pour AdonisJS
- `youch` et `youch-terminal`: Gestion des erreurs
- Script `start` mis à jour: `node build/server.js`

## 📊 Nouvelle Table de la Base de Données

### `api_tokens`
Stocke les tokens d'authentification JWT.

**Colonnes :**
- `id` : Identifiant unique du token
- `user_id` : Référence vers l'utilisateur (clé étrangère)
- `name` : Nom du token (ex: "Login Token")
- `type` : Type de token (ex: "api")
- `token` : Le token JWT (64 caractères, unique)
- `expires_at` : Date d'expiration (nullable)
- `created_at` : Date de création

**Relation :**
```
User (1) ──────< (N) ApiToken
```
Un utilisateur peut avoir plusieurs tokens actifs (connexion sur plusieurs appareils).

## 🔐 Flux d'Authentification

### 1. Inscription
```
Client → POST /api/auth/register → AuthController.register()
  ↓
Création User dans la DB
  ↓
Retourne les infos de l'utilisateur (sans token)
```

### 2. Connexion
```
Client → POST /api/auth/login → AuthController.login()
  ↓
Vérification email/password
  ↓
Génération d'un token JWT → Stockage dans api_tokens
  ↓
Retourne { token, user }
```

### 3. Requête Authentifiée
```
Client → GET /api/auth/me + Header: "Authorization: Bearer TOKEN"
  ↓
Middleware Auth → Vérifie le token dans api_tokens
  ↓
Si valide → auth.user est disponible dans le contrôleur
  ↓
AuthController.me() → Retourne les infos de l'utilisateur
```

### 4. Déconnexion
```
Client → POST /api/auth/logout + Header: "Authorization: Bearer TOKEN"
  ↓
Middleware Auth → Vérifie le token
  ↓
AuthController.logout() → Supprime le token de api_tokens
  ↓
Retourne { message: "Déconnexion réussie" }
```

## 🎯 Utilisation de `auth` dans les Contrôleurs

Maintenant, grâce au fichier `/contracts/auth.ts`, TypeScript reconnaît la propriété `auth` :

```typescript
// ✅ AVANT (erreur TypeScript)
public async me({ auth, response }: HttpContextContract) {
  // ❌ Property 'auth' does not exist on type 'HttpContextContract'
  const user = auth.user
}

// ✅ APRÈS (fonctionne correctement)
public async me({ auth, response }: HttpContextContract) {
  // ✅ TypeScript reconnaît 'auth' grâce à /contracts/auth.ts
  const user = auth.user!
  return response.ok({ user })
}
```

## 📝 Points Importants

### 1. Le fichier `/contracts/auth.ts` est crucial
- Il permet à TypeScript de comprendre que `auth` existe dans HttpContext
- Sans ce fichier, vous aurez l'erreur : "Property 'auth' does not exist"

### 2. La migration `6_api_tokens.ts` doit être exécutée
```bash
node ace migration:run
```

### 3. Le middleware doit être enregistré
Le fichier `/start/kernel.ts` enregistre le middleware 'auth' pour qu'il soit utilisable dans les routes.

### 4. Configuration dans `.env`
Aucune variable supplémentaire n'est nécessaire pour l'authentification de base, mais vous pouvez ajouter :
```env
# Optionnel : Durée de vie des tokens (par défaut 7 jours dans le code)
TOKEN_EXPIRY=7days
```

## 🚀 Ordre de Migration

Les migrations s'exécutent dans cet ordre :
1. `1_users.ts` → Crée la table users
2. `2_categories.ts` → Crée la table categories
3. `3_products.ts` → Crée la table products (référence categories)
4. `4_orders.ts` → Crée la table orders (référence users)
5. `5_order_items.ts` → Crée la table order_items (référence orders et products)
6. `6_api_tokens.ts` → ✅ NOUVEAU - Crée la table api_tokens (référence users)

## 📦 Installation Complète

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer .env avec vos infos PostgreSQL

# 3. Créer la base de données
psql -U postgres
CREATE DATABASE ecommerce;
\q

# 4. Exécuter TOUTES les migrations (y compris api_tokens)
node ace migration:run

# 5. Ajouter des données de test (optionnel)
node ace db:seed

# 6. Démarrer le serveur
npm run dev
```

## ✅ Vérification que tout fonctionne

### Test 1 : Inscription
```bash
curl -X POST http://localhost:3333/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@test.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User"
  }'
```

### Test 2 : Connexion
```bash
curl -X POST http://localhost:3333/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@test.com",
    "password": "password123"
  }'
```
**Vous devriez recevoir un token dans la réponse.**

### Test 3 : Utiliser le token
```bash
curl http://localhost:3333/api/auth/me \
  -H "Authorization: Bearer VOTRE_TOKEN_ICI"
```
**Vous devriez recevoir les informations de l'utilisateur.**

## 🔧 Résolution du Problème TypeScript

L'erreur initiale :
```
Property 'auth' does not exist on type 'HttpContextContract'.ts(2339)
```

**Cause :** TypeScript ne savait pas que `auth` existe dans HttpContext

**Solution :** Le fichier `/contracts/auth.ts` étend les types d'AdonisJS pour inclure `auth`

**Résultat :** TypeScript reconnaît maintenant `auth` et vous avez l'auto-complétion ! ✅

## 📁 Résumé des Changements

| Fichier | Status | Description |
|---------|--------|-------------|
| `/config/auth.ts` | ✅ NOUVEAU | Configuration de l'authentification |
| `/contracts/auth.ts` | ✅ NOUVEAU | Types TypeScript pour auth |
| `/app/Middleware/Auth.ts` | ✅ NOUVEAU | Middleware de vérification |
| `/start/kernel.ts` | ✅ NOUVEAU | Enregistrement des middlewares |
| `/database/migrations/6_api_tokens.ts` | ✅ NOUVEAU | Table pour stocker les tokens |
| `/package.json` | 🔄 MIS À JOUR | Ajout de dépendances |
| Autres fichiers | ✔️ INCHANGÉS | Fonctionnent comme avant |

Le projet est maintenant complet et prêt à fonctionner ! 🎉
