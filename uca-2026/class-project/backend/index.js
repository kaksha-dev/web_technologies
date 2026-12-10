import express from "express";
import userRoute from "./routes/user.js";
import productRoute from "./routes/product.js";
import "./config/dbConnection.js";

const app = express();

app.use(express.json());

app.get(
  "/",
  (req, res, next) => {
    console.log("Incoming request");
  },
  (req, res, next) => {
    res.send({ data: { name: "John Doe" } });
  },
);

app.use("/users", userRoute);
app.use("/product", productRoute);

// app.use()

const hostname = "127.0.0.1";
const port = 5001;
app.listen(port, hostname, () => {
  console.log("Server is listening", hostname, port);
});
