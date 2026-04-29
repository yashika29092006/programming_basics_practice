import express from 'express';
import helmet from 'helmet';
import 'dotenv/confiq';
import {MongoClient} from 'mongodb'


const express = require("express")

// const app = express();

// app.use(express.json())

// app.listen(8080, () => {
//     console.log("server running")
// })
// app.get('/', (req, res) => {
//     res.json({ "message": "app is running" })
// });

import { MongoClient } from "mongodb";
console.log(process.env.SECRET_KEY);

const url = process.env.MONGO_URL;
await client.connect();

const app = express();
const port = 3000;

app.get("/",(req,res))





