# API REST eCommerce - Node.js, Express, MongoDB

Une mini API REST pour gérer un système commercial simple avec trois modules : **Clients**, **Produits**, et **Commandes**.

## Structure du Projet

```
├── config/
│   └── db.js                 # Configuration MongoDB
├── models/
│   ├── Client.js             # Modèle Client
│   ├── Product.js            # Modèle Produit
│   └── Order.js              # Modèle Commande
├── controllers/
│   ├── clientController.js   # Logique métier - Clients
│   ├── productController.js  # Logique métier - Produits
│   └── orderController.js    # Logique métier - Commandes
├── routes/
│   ├── clientRoutes.js       # Routes - Clients
│   ├── productRoutes.js      # Routes - Produits
│   └── orderRoutes.js        # Routes - Commandes
├── .env                      # Variables d'environnement
├── server.js                 # Fichier principal
└── package.json              # Dépendances
```

## Installation

1. **Cloner le projet et installer les dépendances** :
```bash
npm install
```

2. **Configurer MongoDB** :
   - Assurez-vous que MongoDB est installé et en cours d'exécution sur `localhost:27017`
   - Ou modifiez l'URI dans le fichier `.env`

3. **Démarrer le serveur** :
```bash
# Mode développement (avec nodemon)
npm run dev

# Mode production
npm start
```

Le serveur démarrera sur `http://localhost:5000`

## Endpoints de l'API

### Clients (`/api/clients`)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/clients` | Récupérer tous les clients |
| GET | `/api/clients/:id` | Récupérer un client par ID |
| POST | `/api/clients` | Créer un nouveau client |
| PUT | `/api/clients/:id` | Modifier un client |
| DELETE | `/api/clients/:id` | Supprimer un client |

**Exemple de création de client (POST /api/clients)** :
```json
{
  "nomComplet": "Oussama Ezahidi",
  "email": "oussama@example.com",
  "telephone": "+33612345678",
  "ville": "Paris"
}
```

### Produits (`/api/products`)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/products` | Récupérer tous les produits |
| GET | `/api/products/:id` | Récupérer un produit par ID |
| POST | `/api/products` | Créer un nouveau produit |
| PUT | `/api/products/:id` | Modifier un produit |
| DELETE | `/api/products/:id` | Supprimer un produit |

**Exemple de création de produit (POST /api/products)** :
```json
{
  "nom": "Laptop Pro",
  "categorie": "Électronique",
  "prix": 1299.99,
  "quantiteStock": 50
}
```

### Commandes (`/api/orders`)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/orders` | Récupérer toutes les commandes |
| GET | `/api/orders/:id` | Récupérer une commande par ID |
| POST | `/api/orders` | Créer une nouvelle commande |
| PUT | `/api/orders/:id` | Modifier le statut d'une commande |
| DELETE | `/api/orders/:id` | Supprimer une commande |
| GET | `/api/orders/client/:clientId` | Récupérer les commandes d'un client |

**Exemple de création de commande (POST /api/orders)** :
```json
{
  "clientId": "ID_DU_CLIENT",
  "produits": [
    {
      "produitId": "ID_DU_PRODUIT_1",
      "quantite": 2
    },
    {
      "produitId": "ID_DU_PRODUIT_2",
      "quantite": 1
    }
  ]
}
```

**Exemple de mise à jour de statut (PUT /api/orders/:id)** :
```json
{
  "statut": "confirmee"
}
```

Statuts valides : `en_attente`, `confirmee`, `expediee`, `livree`, `annulee`

## Fonctionnalités Principales

✅ **CRUD Complet** : Ajouter, afficher, modifier, supprimer pour chaque module
✅ **Architecture MVC** : Models, Controllers, Routes bien séparés
✅ **Validation des données** : Validation côté serveur
✅ **Gestion des relations** : Relations entre Clients, Produits et Commandes
✅ **Gestion du stock** : Vérification et mise à jour automatique du stock
✅ **Codes HTTP appropriés** : 200, 201, 400, 404, 500
✅ **Réponses JSON structurées** : Success, data, message
✅ **Timestamps** : Date de création et modification automatiques

## Tester avec Postman

1. Téléchargez et installez [Postman](https://www.postman.com/downloads/)
2. Créez une nouvelle collection
3. Testez les endpoints selon l'ordre :
   - Créer des clients
   - Créer des produits
   - Créer des commandes
   - Récupérer les données
   - Modifier les données
   - Supprimer les données

## Variables d'Environnement (.env)

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce_db
NODE_ENV=development
```

## Auteur

Oussama Ezahidi

## Licence

MIT
