/**
 * Discord "E Reminder" bot.
 * Sends a message on the first day of every month to remind users to send a message.
 * 
 * The script only connects to Discord once a month, sends the message(s), waits for a response, and then disconnects.
 * This minimizes resource usage and avoids unnecessary connections to Discord.
 */

import { Client, GatewayIntentBits } from 'discord.js';
import cron from 'node-cron';
import dotenv from 'dotenv';
import messages from './messages.js';

dotenv.config();

function sendReminder() {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });

  client.once('clientReady', () => {
    console.log(`Logged in as ${client.user.tag}!`);

    const channelId = process.env.DISCORD_CHANNEL_ID;
    const channel = client.channels.cache.get(channelId);

    if (channel) {
      const sendMessages = async () => {
        const randomSet = messages[Math.floor(Math.random() * messages.length)];

        for (const message of randomSet) {
          if (message.delay) {
            await new Promise(resolve => setTimeout(resolve, message.delay));
          }
          await channel.send(message.content);
        }
      };

      sendMessages().then(async () => {
        console.log('All reminder messages sent. Disconnecting...');

        await client.destroy();
      }).catch(async (error) => {
        console.error('Error sending messages:', error);
        await client.destroy();
      });
    }
  });

  client.login(process.env.DISCORD_BOT_TOKEN);
}

// Schedule the reminder to run on the first day of every month at 07:00 (12:00 midnight in PST)
cron.schedule('0 7 1 * *', () => {
  console.log('Running scheduled task: Sending monthly reminder.');
  sendReminder();
});

console.log('E Reminder bot is running. Waiting for the first day of the month to send reminders.');