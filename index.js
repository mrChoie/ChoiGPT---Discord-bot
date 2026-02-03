require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
]
});

// const blacklistFlags = new Set(["nsfw", "religious", "political", "racist", "sexist", "explicit"]);

client.on('messageCreate', async message => {
    if (message.author.bot) return;

    if (message.content === '.ping') {
        message.reply('Pong! 🏓');
    }

    if (message.content === '.joke') {
        fetch('https://v2.jokeapi.dev/joke/Any?safe-mode')
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                message.reply('Failed to fetch joke.');
            } else {
                if (data.type === 'twopart') {
                    message.reply(`${data.setup}\n${data.delivery}`);
                } else {
                    message.reply(data.joke);
                }
            }
        })
        .catch(error => {
            console.error('Error fetching joke:', error);
            message.reply('Failed to fetch joke.');
        });
    }

    if (message.content.startsWith('.joke dark')) {
        fetch('https://v2.jokeapi.dev/joke/Dark')
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                message.reply('Failed to fetch joke.');
            } else {
                if (data.type === 'twopart') {
                    message.reply(`||${data.setup}||\n\n||${data.delivery}||`);
                } else {
                    message.reply(`||${data.joke}||`);
                }
            }
        })
        .catch(error => {
            console.error('Error fetching joke:', error);
            message.reply('Failed to fetch joke.');
        });
    }

    if (message.content === '.daily') {
        message.reply(`Daily affirmation for ${message.author}: You are so handsome! 💖💗🥰💞`);
    }

    if (message.author.bot) return;
    
    if (!message.reference) return; // not a reply

    const repliedMessage = await message.channel.messages.fetch(
        message.reference.messageId
    );

    if (repliedMessage.author.id !== client.user.id) return;

    // ✅ User replied to your bot
    message.reply("That's what she said!");
});

function sendMessage(channel, content) {
channel.send(content)
    .then(() => console.log('Message sent successfully'))
    .catch(console.error);
}

client.login(process.env.DISCORD_TOKEN);