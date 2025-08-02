const TelegramBot = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN; // set in environment
const bot = new TelegramBot(token, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "🎯 Welcome! Type /play to start the Ludo game.");
});

bot.onText(/\/play/, (msg) => {
  const gameLink = "https://your-game-link.com"; // hosted Ludo game URL
  bot.sendMessage(msg.chat.id, `Click to play: ${gameLink}`);
});
