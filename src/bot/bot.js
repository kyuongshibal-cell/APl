const { Client, GatewayIntentBits } = require("discord.js")
const fetch = global.fetch
const generateKey = require("../utils/generateKey")

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
})

client.once("ready", () => {
    console.log("[Bot] Ready")
})

client.on("interactionCreate", async (interaction) => {
    if (!interaction.isChatInputCommand()) return

    if (interaction.commandName === "genkey") {
        const key = generateKey()

        await fetch(`https://your-api-url/addkey?key=${key}&secret=${process.env.BOT_SECRET}`, {
            method: "POST"
        })

        await interaction.reply(`Key: ${key}`)
    }
})

client.login(process.env.BOT_TOKEN)