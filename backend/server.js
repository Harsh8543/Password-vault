// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const connectDB = require('./config/db');


// const authRoutes = require('./routes/auth');
// const vaultRoutes = require('./routes/vault');


// const app = express();
// const PORT = process.env.PORT || 5000;


// app.use(cors());
// app.use(express.json());


// connectDB();


// app.use('/api/auth', authRoutes);
// app.use('/api/vault', vaultRoutes);


// app.get('/', (req, res) => res.send('Password Vault API'));


// app.listen(PORT, () => console.log(`Server running on ${PORT}`));


import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/auth.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes); // 👈 This is critical!

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

app.listen(process.env.PORT || 5000, () =>
  console.log(`🚀 Server running on port ${process.env.PORT || 5000}`)
);
