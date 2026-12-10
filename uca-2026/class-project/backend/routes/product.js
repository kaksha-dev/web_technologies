import express from "express";
import fs from "fs";
import productCollectionModel from "../models/product.js";

// const app = express();

const router = express.Router();

// router.get("/list", (req, res) => {
//   const fileData = JSON.parse(fs.readFileSync("./data/products.json", "utf-8"));
//   console.log("file data is : ", fileData);
//   res.send(fileData);
// });

router.get("/list", async (req, res) => {
  const response = await productCollectionModel.getProducts(
    (response) => {
      res.send(response);
    },
    (error) => {
      console.log("Error", error);
      res.statusCode = 500;
      res.send("Error processing the request");
    },
  );
  res.send(response);
});

router.post("/", async (req, res) => {
  const requestBody = req.body;
  console.log("The request body is: ", requestBody);

  if (requestBody && typeof requestBody === "object") {
    // implementation
    const products = Array.isArray(requestBody) ? requestBody : [requestBody];
    productCollectionModel.addProducts(
      products,
      (response) => {
        res.send(response);
      },
      (error) => {
        res.statusCode = 500;
        console.log("Error adding product", error.message);
        res.send({ type: "error", message: error.message });
      },
    );
  } else {
    res.statusCode = 400;
    res.send("Invalid request");
  }
});

router.put("/", async (req, res) => {
  const requestBody = req.body;
  console.log("The request body is: ", requestBody);

  if (requestBody && typeof requestBody === "object") {
    // implementation
    const product = requestBody;
    const filter = { name: product.name };
    productCollectionModel.updateProduct(
      filter,
      product,
      (response) => {
        res.send(response);
      },
      (error) => {
        res.statusCode = 500;
        console.log("Error updating product", error.message);
        res.send({ error: "Error updating product", message: error.message });
      },
    );
  } else {
    res.statusCode = 400;
    res.send("Invalid request");
  }
});

router.delete("/", async (req, res) => {
  const requestBody = req.body;
  console.log("The request body is: ", requestBody);

  if (requestBody && typeof requestBody === "object") {
    // implementation
    const filter = { name: requestBody.name };
    productCollectionModel.deleteProduct(
      filter,
      (response) => {
        res.send(response);
      },
      (error) => {
        res.statusCode = 500;
        console.log("Error deleting product", error.message);
        res.send({ error: "Error updating product", message: error.message });
      },
    );
  } else {
    res.statusCode = 400;
    res.send("Invalid request");
  }
});

export default router;
