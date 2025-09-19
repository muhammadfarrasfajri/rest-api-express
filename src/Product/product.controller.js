const express = require("express");

const prisma = require("../db");
const {
  getAllProducts,
  getproductbyId,
  newProduct,
  deleteProduct,
  editProduct,
} = require("./product.service");

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await getAllProducts();
  res.send(products);
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const products = await getproductbyId(id);
    res.send(products);
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.post("/", async (req, res) => {
  try {
    const addProduct = req.body;
    const product = await newProduct(addProduct);
    res
      .status(201)
      .send({ message: "created product successfully", data: product });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const productData = req.body;
    if (
      !(
        productData.name &&
        productData.price &&
        productData.description &&
        productData.image
      )
    ) {
      return res.status(400).send("All fields are required");
    }
    const updatedProduct = await editProduct(id, productData);
    res.status(200).send({
      data: updatedProduct,
      message: "updated Product successfully",
    });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const updateProducts = req.body;
    const product = await editProduct(id, updateProducts);
    res.status(200).send({
      data: product,
      message: "update product successfully",
    });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (!id) {
      return res.status(400).send("id is required");
    }
    const product = await deleteProduct(id);
    res.status(200).send({ message: "deleted product successfully" });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

module.exports = router;
