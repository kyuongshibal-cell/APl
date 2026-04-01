module.exports = function () {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    const rand = (len) =>
        Array.from({ length: len }, () =>
            chars[Math.floor(Math.random() * chars.length)]
        ).join("")

    return `KRYPTON-${rand(4)}-${rand(4)}-${rand(4)}`
}