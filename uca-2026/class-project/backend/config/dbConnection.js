import { dbConnectionString } from "./constants.js";
import mongoose from "mongoose";

try {
  await mongoose.connect(dbConnectionString);
  console.log("DB connection success");
} catch (error) {
  console.log("Error connecting to db: ", error);
}