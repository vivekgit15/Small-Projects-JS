import express from "express";
import { nanoid } from "nanoid";
import dotenv from "dotenv";
dotenv.config({ path: './.env' }); // ✅ Fix here

import connectDB from "./src/config/mongodb.config.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/api/create', (req, res) => {
  const { url } = req.body;
  res.send(nanoid(10));
  console.log(url);
});

app.get('/', (req, res) => {
  res.send(nanoid(10));
});

app.listen(8000, () => {
  connectDB();
  console.log("App is running on port 8000");
});
