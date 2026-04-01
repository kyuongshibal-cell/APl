const router = require("express").Router()
const Key = require("../../database/keyModel")

router.post("/", async (req, res) => {
    const { key, secret } = req.query

    if (secret !== process.env.BOT_SECRET) {
        return res.status(403).json({ ok: false })
    }

    await Key.deleteOne({ key })

    res.json({ ok: true })
})

module.exports = router