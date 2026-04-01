const mongoose = require("mongoose")

const keySchema = new mongoose.Schema({
    key: String,
    hwid: { type: String, default: null },
    expiresAt: Date
})

module.exports = mongoose.model("Key", keySchema)