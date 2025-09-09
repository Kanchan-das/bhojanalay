// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import { dbconnection } from './database/dbconnection.js';

// dotenv.config({path: "./config/config.env"});

// const app = express();


// app.use(
//     cors({
//     origin:[process.env.FRONTEND_URL],
//     methods:["POST"],
//     credentials:true,
// })
// );
// // string ko json mein convert krne k liye
// app.use(express.json());
// app.use(express.urlencoded({extended:true}));

// dbconnection();

// export default app;

import express from "express";
import dotenv from "dotenv";

import cors from "cors";
import { errorMiddleware } from "./middlewares/error.js";
import reservationRouter from "./routes/reservationRoute.js";
import { dbconnection } from "./database/dbconnection.js";

const app = express();
dotenv.config({ path: "./config/config.env" });

app.use(
  cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/reservation", reservationRouter);
app.get("/", (req, res, next)=>{return res.status(200).json({
  success: true,
  message: "HELLO WORLD AGAIN"
})})

dbconnection();

app.use(errorMiddleware);

export default app;


