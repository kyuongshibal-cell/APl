const router = require("express").Router()
const Key = require("../../database/keyModel")

router.post("/", async (req, res) => {
    const { key, secret } = req.query

    if (secret !== process.env.BOT_SECRET) {
        return res.status(403).json({ ok: false })
    }

    const expiry = new Date(Date.now() + 24 * 60 * 60 * 1000)

    await Key.create({ key, expiresAt: expiry })

    res.json({ ok: true })
})

module.exports = router