require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// Stockage temporaire des données (perdu après redémarrage)
const clans = {};
const profiles = {};

client.once('ready', () => {
    console.log(`✅ Bot Achilléa est en ligne en tant que ${client.user.tag}`);
});

// ✅ Commande pour créer un clan
client.on('interactionCreate', async interaction => {
    if (!interaction.isCommand()) return;

    const { commandName } = interaction;

    if (commandName === 'create_clan') {
        await interaction.reply({ content: '📌 **Veuillez entrer le nom de votre clan** (3-20 caractères) dans le chat.', ephemeral: true });

        const filter = msg => msg.author.id === interaction.user.id;
        const collector = interaction.channel.createMessageCollector({ filter, time: 60000, max: 1 });

        collector.on('collect', async msg => {
            const clanName = msg.content.trim();

            if (clanName.length < 3 || clanName.length > 20) {
                return msg.reply('❌ **Nom invalide !** Il doit contenir entre **3 et 20 caractères**.');
            }
            if (clans[clanName]) {
                return msg.reply('❌ **Ce nom de clan est déjà pris !** Choisissez-en un autre.');
            }

            clans[clanName] = {
                capitaine: interaction.user.id,
                membres: [interaction.user.id],
                logo: null
            };

            msg.reply('🖼️ **Envoyez un lien d’image pour le logo du clan (ou écrivez "aucun" si vous n’en voulez pas).**');

            const logoCollector = interaction.channel.createMessageCollector({ filter, time: 60000, max: 1 });

            logoCollector.on('collect', async logoMsg => {
                const logo = logoMsg.content.trim();
                if (logo.toLowerCase() !== 'aucun') {
                    clans[clanName].logo = logo;
                }

                logoMsg.reply(`🎉 **Le clan "${clanName}" a été créé !**  
                👑 **Capitaine** : <@${interaction.user.id}>  
                🖼️ **Logo** : ${clans[clanName].logo ? clans[clanName].logo : 'Aucun'}`);
            });
        });
    }

    // ✅ Commande pour supprimer un clan
    if (commandName === 'delete_clan') {
        const clanName = interaction.options.getString('name');

        if (!clans[clanName]) {
            return interaction.reply({ content: '❌ **Ce clan n’existe pas !**', ephemeral: true });
        }

        if (clans[clanName].capitaine !== interaction.user.id) {
            return interaction.reply({ content: '❌ **Seul le capitaine peut supprimer ce clan !**', ephemeral: true });
        }

        delete clans[clanName];

        return interaction.reply(`🗑️ **Le clan "${clanName}" a été supprimé avec succès !**`);
    }

    // ✅ Commande pour définir un surnom
    if (commandName === 'set_nickname') {
        const nickname = interaction.options.getString('nickname');

        if (nickname.length < 3 || nickname.length > 20) {
            return interaction.reply({ content: '❌ **Le surnom doit faire entre 3 et 20 caractères !**', ephemeral: true });
        }

        if (!profiles[interaction.user.id]) {
            profiles[interaction.user.id] = { nickname: nickname, clan: "Aucun" };
        } else {
            profiles[interaction.user.id].nickname = nickname;
        }

        interaction.reply(`✅ **Votre surnom a été mis à jour :** \`${nickname}\``);
    }

    // ✅ Commande pour afficher le profil d'un joueur
    if (commandName === 'profile') {
        const user = interaction.options.getUser('target') || interaction.user;
        const userId = user.id;

        let nickname = profiles[userId] ? profiles[userId].nickname : "Aucun";
        let userClan = "Aucun";

        for (const [clanName, clanData] of Object.entries(clans)) {
            if (clanData.membres.includes(userId)) {
                userClan = clanName;
                break;
            }
        }

        const profileEmbed = {
            color: 0x0099ff,
            title: `Profil de ${user.username}`,
            thumbnail: { url: user.displayAvatarURL({ dynamic: true }) },
            fields: [
                { name: "🆔 Pseudo", value: user.username, inline: true },
                { name: "🏷️ Surnom", value: nickname, inline: true },
                { name: "🏰 Clan actuel", value: userClan, inline: true }
            ],
            footer: { text: `ID: ${user.id}` }
        };

        interaction.reply({ embeds: [profileEmbed] });
    }
});

// Lancer le bot
client.login(process.env.TOKEN);

// Lancer le bot
client.login(process.env.TOKEN);
