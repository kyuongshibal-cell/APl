const express = require("express")
require("../database/connection")

const validateRoute = require("./routes/validate")
const addKeyRoute = require("./routes/addKey")
const removeKeyRoute = require("./routes/removeKey")

const app = express()
app.use(express.json())

app.use("/validate", validateRoute)
app.use("/addkey", addKeyRoute)
app.use("/removekey", removeKeyRoute)

app.get("/", (req, res) => res.send("API running"))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log("[API] Running"))