# Projet Meubles

Application de gestion et de présentation de meubles, composée d'un frontend Angular et d'une API Express avec MongoDB.

## Prérequis

- Node.js et npm
- Une base de données MongoDB

## API

1. Créez `meubles-api/.env` à partir de `meubles-api/.env.example`.
2. Renseignez l'URI de votre base MongoDB dans `MONGO_URI`.
3. Lancez l'API :

   ```powershell
   cd meubles-api
   npm install
   node server.js
   ```

L'API écoute sur le port `3000` par défaut. Vous pouvez définir un autre port avec `PORT`.

Pour charger les meubles d'exemple dans la base :

```powershell
node seed.js
```

## Frontend

Dans un autre terminal :

```powershell
cd meubleshop
npm install
npm start
```

Le serveur de développement Angular est disponible sur `http://localhost:4200/`.
