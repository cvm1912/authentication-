import express from 'express'
import dotenv from 'dotenv'
import dbConnect from './config/dbConnect.js';

dotenv.config();

const app = express();
dbConnect();

app.get('/', (req, res)=>{
    res.send("Hello World")
})

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Server is listening on port ${PORT}`)
})