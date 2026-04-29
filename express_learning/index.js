require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const routes = require('./routes');

const mongoString = process.env.DATABASE_URL;
const app = express();

// middleware
app.use(express.json());
app.use(`/api`,routes)
mongoose.connect(mongoString);

const database = mongoose.connection;

database.on(`error`, (err) => console.log(err));

database.on(`connected`, () => console.log(`Database connected`));

app.listen(3000, () => {
    console.log("server started at localhost:3000")
})

