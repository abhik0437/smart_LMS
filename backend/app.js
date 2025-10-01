import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import morgan from 'morgan';

import connectDB from './config/db.js';


const app = express();

const port = Number(process.env.PORT);


//middlewares
app.use(express.json());
app.use(cors());

if(process.env.NODE_DEV === 'dev'){
    app.use(morgan('dev'));
}



app.get('/', (req,res)=> {
    res.send('Welcome to our app!');

});

app.listen(port, ()=>{
    connectDB();
    console.log(`server running at port ${port}`);
});