# 🚀 Guide de Démarrage Rapide - API E-commerce

Ce guide vous aidera à démarrer rapidement avec l'API E-commerce.

## ⚡ Installation en 5 minutes

### Étape 1 : Prérequis
Assurez-vous d'avoir installé :
- Node.js (version 14 ou supérieure)
- PostgreSQL (version 12 ou supérieure)
- npm ou yarn

### Étape 2 : Créer la base de données

Ouvrez votre terminal PostgreSQL et exécutez :

```sql
CREATE DATABASE ecommerce;
```

### Étape 3 : Configuration

1. Copiez le fichier `.env.example` en `.env` (si disponible) ou modifiez `.env`
2. Mettez à jour vos identifiants PostgreSQL dans `.env` :

```env
PG_HOST=127.0.0.1
PG_PORT=5432
PG_USER=postgres
PG_PASSWORD=votre_mot_de_passe
PG_DB_NAME=ecommerce
```

### Étape 4 : Installation des dépendances

```bash
npm install
```

### Étape 5 : Migrations et données de test

```bash
# Exécuter les migrations pour créer les tables
node ace migration:run

# Ajouter des données de test (optionnel)
node ace db:seed
```

### Étape 6 : Démarrer le serveur

```bash
npm run dev
```

Votre API est maintenant accessible sur `http://localhost:3333` ! 🎉

## 🧪 Tester l'API

### Avec curl

```bash
# Tester que l'API fonctionne
curl http://localhost:3333/health

# S'inscrire
curl -X POST http://localhost:3333/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "firstName": "Test",
    "lastName": "User",
    "phone": "+237600000000"
  }'

# Se connecter
curl -X POST http://localhost:3333/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Avec Postman ou Insomnia

Importez le fichier `api-examples.http` dans votre outil préféré pour avoir tous les exemples de requêtes prêts à l'emploi.

## 📊 Données de test

Si vous avez exécuté le seeder (`node ace db:seed`), voici les comptes disponibles :

**Administrateur :**
- Email: `admin@ecommerce.com`
- Mot de passe: `admin123`

**Utilisateurs :**
- Email: `john@example.com` / Mot de passe: `password123`
- Email: `jane@example.com` / Mot de passe: `password123`

## 🔑 Obtenir un token d'authentification

1. **Se connecter** avec POST `/api/auth/login`
2. **Copier le token** retourné dans la réponse
3. **Utiliser le token** dans vos requêtes :
   ```
   Authorization: Bearer votre_token_ici
   ```

## 📝 Exemples rapides

### Lister les produits

```bash
curl http://localhost:3333/api/products
```

### Voir les catégories

```bash
curl http://localhost:3333/api/categories
```

### Créer une commande (nécessite un token)

```bash
curl -X POST http://localhost:3333/api/orders \
  -H "Authorization: Bearer VOTRE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      {
        "productId": 1,
        "quantity": 2
      }
    ],
    "shippingAddress": "123 Rue Example",
    "billingAddress": "123 Rue Example",
    "paymentMethod": "card"
  }'
```

## 🛠️ Commandes utiles

```bash
# Démarrer en mode développement (avec rechargement automatique)
npm run dev

# Créer une nouvelle migration
node ace make:migration nom_de_la_migration

# Annuler la dernière migration
node ace migration:rollback

# Réinitialiser toute la base de données
node ace migration:rollback --batch=0
node ace migration:run
node ace db:seed

# Voir les routes disponibles
node ace list:routes
```

## 🔍 Résolution des problèmes courants

### Erreur de connexion à PostgreSQL

**Problème :** `ECONNREFUSED` ou `connection refused`

**Solution :**
1. Vérifiez que PostgreSQL est démarré
2. Vérifiez les identifiants dans `.env`
3. Vérifiez que la base de données existe

```bash
# Sur Linux/Mac
sudo service postgresql start

# Vérifier la connexion
psql -U postgres -d ecommerce
```

### Port 3333 déjà utilisé

**Problème :** `EADDRINUSE: address already in use :::3333`

**Solution :**
1. Changez le port dans `.env` : `PORT=3334`
2. Ou arrêtez l'autre processus utilisant le port 3333

### Migrations échouent

**Problème :** Erreurs lors de `node ace migration:run`

**Solution :**
1. Vérifiez la connexion à la base de données
2. Assurez-vous que la base de données existe
3. Vérifiez les permissions de l'utilisateur PostgreSQL

### Module non trouvé

**Problème :** `Cannot find module '@adonisjs/core'`

**Solution :**
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

## 📚 Prochaines étapes

1. Consultez le fichier `README.md` pour la documentation complète
2. Explorez le fichier `api-examples.http` pour tous les exemples de requêtes
3. Personnalisez les modèles selon vos besoins
4. Ajoutez de nouvelles fonctionnalités (wishlist, avis, etc.)
5. Configurez l'upload d'images
6. Ajoutez des tests unitaires

## 💡 Conseils de développement

- Utilisez `npm run dev` pendant le développement pour le rechargement automatique
- Activez les logs de base de données en mettant `debug: true` dans `config/database.ts`
- Testez vos endpoints avec Postman, Insomnia ou Thunder Client
- Gardez vos modèles et migrations synchronisés
- Utilisez des seeders pour générer des données de test

## 🆘 Besoin d'aide ?

- Consultez la [documentation AdonisJS](https://docs.adonisjs.com/)
- Vérifiez le fichier `README.md` pour plus de détails
- Consultez les exemples dans `api-examples.http`

Bon développement ! 🚀
