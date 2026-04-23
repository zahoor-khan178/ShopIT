
import express from 'express';
import dotenv from 'dotenv';
dotenv.config({path:"backend/config/config.env"});
import cookieParser from 'cookie-parser';
import { connectDatabase } from './config/dbConnect.js';
import  errormiddleware  from './middlewares/errormiddleware.js';
import cors from 'cors';



//handling uncautch error
process.on("uncaughtException", (err)=>{
    console.log(`error:${err}`);
    console.log("shutting down server due to uncautch exception error");
    process.exit(1);
})
const app=express();
app.use(cookieParser());

app.use(cors({
    origin: 'http://localhost:3000', // Your frontend URL
    credentials: true                // Allows cookies to pass through
}));

connectDatabase();
app.use(express.json());

const port= process.env.PORT;

import products from './routes/products.js';
import AauthRoutes from './routes/Auth.js';
import OrderRoutes from './routes/order.js';

app.use('/api/v1', products);
app.use('/api/v1', AauthRoutes);
app.use('/api/v1', OrderRoutes);

app.use(errormiddleware);

 const server=app.listen(port,()=>{

    console.log(`app is running on port ${port} in ${process.env.NODE_ENV} mode`);
});



// handle unhandled promise rejections

process.on("unhandledRejection", (err)=>{
  
  console.log(`error:${err}`);
  console.log("shutting down server due to unhandled promise rejection");
  server.close(()=>{

    process.exit();
  })
})