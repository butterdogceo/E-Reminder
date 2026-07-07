/**
 * This file contains the reminder messages used in the E Reminder Discord bot.
 */

/**
 * An array of reminder messages, each with optional delay settings.
 * Each delay is specified in milliseconds and determines how long to wait before sending the next message in the sequence.
 * @type {Array<{ content: string, delay: number? }[]>}
 */
export default [
  [
    {
      content: 'HELO? rember E?!? <@757022044042035290> <@757022044042035290> <@830165018312966144>'
    }
  ]
  [
    {
      content: 'HEY! REMEMBER TO SEND E! <@551922994923175959> <@757022044042035290> <@1118634064140849183> <@830165018312966144>'
    },
    {
      content: 'pls',
      delay: 5000 // Delay of 5 seconds before sending this message
    },
    {
      content: 'send e',
      delay: 2000 // Delay of 10 seconds before sending this message
    },
    {
      content: 'like now',
      delay: 5000
    }
  ],
  [
    {
      content: 'Hey! E Reminder bot here! Just a friendly reminder to send your message for this month! <@551922994923175959> <@757022044042035290> <@1118634064140849183> <@830165018312966144>'
    },
    {
      content: 'Send it now!',
      delay: 8000
    },
    {
      content: 'SEND E RIGHT NOW',
      delay: 10000
    },
    {
      content: 'SEEEEEENNNNDDDD EEEEEEEEEE',
      delay: 15000
    },
    {
      content: 'https://cdn.discordapp.com/attachments/884488935626113064/1492175295514673172/and-thats.gif',
      delay: 500
    }
  ],
  [
    {
      content: 'send e <@757022044042035290> <@757022044042035290> <@757022044042035290> <@757022044042035290>'
    },
    {
      content: 'https://cdn.discordapp.com/attachments/857788290509832203/1500406333810409562/watermark.gif',
      delay: 500
    }
  ]
];