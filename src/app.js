const mongoose = require('mongoose');
const express = require('express');
const cookies = require('cookie-parser');


const app=express();  
app.use(express.json())
app.use (cookies())
app.use("/api/auth",require('./routes/auth.routes'))
app.use("/api/music",require('./routes/music.routes'))

module.exports = app;