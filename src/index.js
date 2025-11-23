import express from 'express'
import dotenv from 'dotenv'
import dbConnect from './config/dbConnect.js';
import userRouter from './routes/userRoutes.js'

dotenv.config();

const app = express();
dbConnect();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res)=>{
    res.send("Hello World")
})


app.use('/api/users', userRouter)

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Server is listening on port ${PORT}`)
})