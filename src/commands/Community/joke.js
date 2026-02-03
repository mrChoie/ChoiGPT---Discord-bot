const {SlashCommandBuilder} = require('@discordjs/builders');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('joke')
        .setDescription('Tells a random joke (safe-mode)'),
    async execute(interaction, client) {
        fetch('https://v2.jokeapi.dev/joke/Any?safe-mode')
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                interaction.reply('Failed to fetch joke.');
            } else {
                if (data.type === 'twopart') {
                    interaction.reply(`${data.setup}\n${data.delivery}`);
                } else {
                    interaction.reply(data.joke);
                }
            }
        })
        .catch(error => {
            console.error('Error fetching joke:', error);
            interaction.reply('Failed to fetch joke.');
        });
    },

    // data: new SlashCommandBuilder()
    //     .setName('joke')
    //     .addStringOption(option => 
    //         option.setName('dark')
    //         .setDescription('Get a dark joke')
    //         .setRequired(false))
    //     .setDescription('Tells a random joke'), 
    // async execute(interaction, client) {
    //     fetch('https://v2.jokeapi.dev/joke/Dark')
    //     .then(response => response.json())
    //     .then(data => {
    //         if (data.error) {
    //             interaction.reply('Failed to fetch joke.');
    //         } else {
    //             if (data.type === 'twopart') {
    //                 interaction.reply(`||${data.setup}||\n\n||${data.delivery}||`);
    //             } else {
    //                 interaction.reply(`||${data.joke}||`);
    //             }   
    //         }
    //     })
    //     .catch(error => {
    //         console.error('Error fetching joke:', error);
    //         interaction.reply('Failed to fetch joke.');
    //     });
    // },
};