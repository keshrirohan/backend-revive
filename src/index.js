// require("dotenv").config({path:"./env"});
import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import { connectDB } from "./db/db.js";

import express from "express";
const app = express();

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
