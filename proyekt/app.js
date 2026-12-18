
const express = require('express');
const app = express();

app.get('/health', (req,res) => {
    res.status(200).json({
        success: true,
        message: "server isleyir"
    })
})

module.exports = app