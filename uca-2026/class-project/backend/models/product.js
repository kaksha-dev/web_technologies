import mongoose from "mongoose";

const productschema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  price: Number,
  image: String,
  description: String,
});

const productCollectionModel = mongoose.model("Product", productschema);

productCollectionModel.getProducts = async (successCallback, errorCallback) => {
  try {
    const response = await productCollectionModel.find({});
    successCallback(response);
  } catch (error) {
    errorCallback(error);
  }
};

productCollectionModel.addProducts = async (
  products,
  successCallback,
  errorCallback,
) => {
  try {
    const response = await productCollectionModel.insertMany(products);
    successCallback(response);
  } catch (error) {
    errorCallback(error);
  }
};

productCollectionModel.updateProduct = async (
  filter,
  product,
  successCallback,
  errorCallback,
) => {
  try {
    const response = await productCollectionModel.updateOne(filter, product, {
      upsert: true,
    });
    successCallback(response);
  } catch (error) {
    errorCallback(error);
  }
};

productCollectionModel.deleteProduct = async (
  filter,
  successCallback,
  errorCallback,
) => {
  try {
    const response = await productCollectionModel.deleteOne(filter);
    successCallback(response);
  } catch (error) {
    errorCallback(error);
  }
};

export default productCollectionModel;
