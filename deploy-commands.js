require('dotenv').config();
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
    new SlashCommandBuilder()
        .setName('create_clan')
        .setDescription('Démarre la création d’un clan étape par étape'),

    new SlashCommandBuilder()
        .setName('delete_clan')
        .setDescription('Supprime un clan dont tu es le capitaine')
        .addStringOption(option => 
            option.setName('name')
                .setDescription('Nom du clan à supprimer')
                .setRequired(true)),

    new SlashCommandBuilder()
        .setName('profile')
        .setDescription("Affiche le profil d'un joueur")
        .addUserOption(option => 
            option.setName('target')
                .setDescription("Joueur dont vous voulez voir le profil")
                .setRequired(false)),

    new SlashCommandBuilder()
        .setName('set_nickname')
        .setDescription("Définit un surnom")
        .addStringOption(option => 
            option.setName('nickname')
                .setDescription("Le surnom à ajouter")
                .setRequired(true))
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
    try {
        console.log('🔄 Déploiement des commandes...');
        await rest.put(Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID), { body: commands });
        console.log('✅ Commandes déployées avec succès !');
    } catch (error) {
        console.error(error);
    }
})();


