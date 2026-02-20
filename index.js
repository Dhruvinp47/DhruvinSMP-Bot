const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

// When bot is ready
client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

// Example command
client.on('messageCreate', message => {
    if (message.content === '!ping') {
        message.reply('Pong!');
    }
});

// Use environment variable for the token
client.login(process.env.MTQ3NDI0OTE2Njg5NjEwNzYzMw.GyN4Dt.HUKAWyVCtQv3LuwSvQTs4BRUJ80xDnOfpe5QeI);