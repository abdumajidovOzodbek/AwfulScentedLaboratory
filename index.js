const TelegramBot = require("node-telegram-bot-api");

// O'zingizning bot tokeningizni shu yerga yozing
const token = "7576986824:AAGI-CY5MtM2ZyFJx1X8iNu1bD7RSdc4fi8";

const bot = new TelegramBot(token, { polling: true });

// /location buyrug'i kelganda Toshkent koordinatasini yuboradi
bot.onText(/\/location/, (msg) => {
    const chatId = 