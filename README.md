# Bot Achillea

Bot Discord de l'association Rose Griffon (discord.js 14) : création et gestion de clans, profils et surnoms de joueurs.

## Commandes

| Commande | Effet |
|---|---|
| `/create_clan` | Crée un clan étape par étape (nom, puis logo) |
| `/delete_clan <name>` | Supprime un clan dont on est le capitaine |
| `/profile [target]` | Affiche le profil d'un joueur |
| `/set_nickname <nickname>` | Définit un surnom |

Les données sont gardées en mémoire : elles sont perdues au redémarrage du bot.

## Lancer le bot

1. `npm install`
2. Créer un fichier `.env` (jamais publié, il est dans `.gitignore`) :
   ```
   TOKEN=...
   CLIENT_ID=...
   GUILD_ID=...
   ```
3. `npm run deploy` pour enregistrer les commandes sur le serveur, puis `npm start`.
