import express from "express";
import fs from "fs";

// const app = express();

const router = express.Router();

router.get("/list", (req, res) => {
  const fileData = JSON.parse(fs.readFileSync("./data/products.json", "utf-8"));
  console.log("file data is : ", fileData);
  res.send(fileData);
});

export default router;
