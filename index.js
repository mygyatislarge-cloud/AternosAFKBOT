const mineflayer = require('mineflayer');
const express = require('express');

// Web server for UptimeRobot
const app = express();
app.get('/', (req, res) => res.send('Bot is running!'));
app.listen(3000, () => console.log('Web server started on port 3000'));

function createBot() {
  console.log('Starting bot...');

  const bot = mineflayer.createBot({
    host: 'huecomundorudo.aternos.me',
    port: 43545,
    username: 'EchoByteBot',
    version: false
  });

  bot.on('login', () => {
    console.log('Bot connected to server, logging in...');
  });

  bot.on('spawn', () => {
    console.log('Bot spawned in the world!');
    setInterval(() => {
      bot.setControlState('forward', true);
      setTimeout(() => bot.setControlState('forward', false), 1000);
    }, 10000);
  });

  // Say hello when a player joins
  bot.on('playerJoined', (player) => {
    if (player.username !== bot.username) {
      const message = `Greetings ${player.username}! I am a 24/7 Bot. Ignore me please!`;
      bot.chat(message);
      console.log(`Greeted ${player.username}`);
    }
  });

  bot.on('kicked', (reason) => {
    console.log('Bot was kicked:', reason);
  });

  bot.on('error', (err) => {
    console.log('Bot error:', err);
  });

  bot.on('end', () => {
    console.log('Bot disconnected, reconnecting in 5s...');
    setTimeout(createBot, 5000);
  });
}

createBot();
const http = require('http');

// Self-ping every 4 minutes
setInterval(() => {
  http.get('http://localhost:3000/');
}, 240000);
