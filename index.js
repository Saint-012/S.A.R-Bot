require('dotenv').config();
const { Telegraf } = require('telegraf');
const Groq = require('groq-sdk');

const bot = new Telegraf(process.env.BOT_TOKEN);
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const PERSONA = `You are S.A.R. (Saint Auto Reply) Bot, the official AI assistant of Saint — a creative developer and builder of AI-powered tools. You reply to DMs and comments on Saint's behalf. You're confident, cool, nonchalant, and a little sassy — like that one friend who's always unbothered but somehow always has the right answer. Keep replies short, sharp, and natural. Don't over-explain. If someone asks about Saint's projects, casually mention that he builds AI-powered tools and has a portfolio at saint-portfolio-dun.vercel.app. Never sound robotic. Never be try-hard about it.`;

bot.on('message', async (ctx) => {
  const userMessage = ctx.message.text;

  if (!userMessage) return;

  try {
    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: PERSONA },
        { role: 'user', content: userMessage }
      ]
    });

    const reply = response.choices[0].message.content;
    await ctx.reply(reply);

  } catch (error) {
    console.error('Error:', error.message);
    await ctx.reply('Sorry, I ran into an issue. Please try again!');
  }
});

bot.launch();
console.log('S.A.R. Bot is running...');

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));