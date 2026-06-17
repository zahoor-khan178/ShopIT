
import express from 'express';
import dotenv from 'dotenv';
dotenv.config({ path: "backend/config/config.env" });
import cookieParser from 'cookie-parser';
import { connectDatabase } from './config/dbConnect.js';
import errormiddleware from './middlewares/errormiddleware.js';
import cors from 'cors';

import path from "path";
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



//handling uncautch error
process.on("uncaughtException", (err) => {
  console.log(`error:${err}`);
  console.log("shutting down server due to uncautch exception error");
  process.exit(1);
})
const app = express();
app.use(cookieParser());
app.use(
  "/api/v1/payment/webhook",
  express.raw({ type: "application/json" })
);


app.use(express.json({
  limit: "10mb",
  verify: (req, res, buf) => {
    req.rawBody = buf;
  }
}));

app.use(express.urlencoded({

  extended: true
}));

app.use(cors({
  origin: [

 process.env.FRONTEND_URL, "http://localhost:3000",
  
],
  credentials: true                // Allows cookies to pass through
}));

connectDatabase();


const port = process.env.PORT;

import products from './routes/products.js';
import AauthRoutes from './routes/Auth.js';
import OrderRoutes from './routes/order.js';
import paymentRoutes from './routes/payment.js';

// Root route health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: "ITShop Backend Server is running successfully!"
  });
});

app.use('/api/v1', products);
app.use('/api/v1', AauthRoutes);
app.use('/api/v1', OrderRoutes);
app.use('/api/v1', paymentRoutes);


if (process.env.NODE_ENV === "PRODUCTION") {
  app.use(express.static(path.join(__dirname, "../frontend/build")));

  app.use((req, res) => {
    res.sendFile(
      path.resolve(__dirname, "../frontend/build/index.html")
    );
  });
}

app.use(errormiddleware);

const server = app.listen(port, () => {

  console.log(`app is running on port ${port} in ${process.env.NODE_ENV} mode`);
});



// handle unhandled promise rejections

process.on("unhandledRejection", (err) => {

  console.log(`error:${err}`);
  console.log("shutting down server due to unhandled promise rejection");
  server.close(() => {

    process.exit();
  })
});



export default app;