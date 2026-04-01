const router = require("express").Router()
const Key = require("../../database/keyModel")

router.get("/", async (req, res) => {
    const { key, hwid } = req.query

    if (!key || !hwid) return res.json({ valid: false })

    const found = await Key.findOne({ key })

    if (!found) return res.json({ valid: false })

    if (new Date() > found.expiresAt) {
        return res.json({ valid: false, reason: "expired" })
    }

    if (!found.hwid) {
        found.hwid = hwid
        await found.save()
        return res.json({ valid: true })
    }

    if (found.hwid !== hwid) {
        return res.json({ valid: false })
    }

    res.json({ valid: true })
})

module.exports = router