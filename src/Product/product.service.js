const prisma = require("../db");
const { get } = require("./product.controller");
const {
  getAll,
  getbyId,
  addProduct,
  updateProduct,
} = require("./product.repository");

const getAllProducts = async () => {
  return await getAll();
};

const getproductbyId = async (id) => {
  if (typeof id !== "number") {
    throw new Error("id must be a number");
  }
  const product = await getbyId(id);
  if (!product) {
    throw new Error("product not found");
  }
  return product;
};

const newProduct = async (productData) => {
  const product = await addProduct(productData);
  return product;
};

const editProduct = async (id, productData) => {
  await getproductbyId(id);
  const product = await updateProduct(id, productData);
  return product;
};

const deleteProduct = async (id) => {
  await getproductbyId(id);
  await prisma.product.delete({
    where: {
      id: id,
    },
  });
};

module.exports = {
  getAllProducts,
  newProduct,
  getproductbyId,
  deleteProduct,
  editProduct,
};
