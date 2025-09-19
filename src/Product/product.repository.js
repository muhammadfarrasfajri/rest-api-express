const prisma = require("../db");

const getAll = async () => {
  return await prisma.product.findMany();
};

const getbyId = async (id) => {
  return await prisma.product.findUnique({
    where: { id: id },
  });
};

const addProduct = async (productData) => {
  return await prisma.product.create({
    data: {
      name: productData.name,
      price: productData.price,
      description: productData.description,
      image: productData.image,
    },
  });
};
const updateProduct = async (id, productData) => {
  const updatedProduct = productData;
  const product = await prisma.product.update({
    where: { id: id },
    data: {
      name: updatedProduct.name,
      price: updatedProduct.price,
      description: updatedProduct.description,
      image: updatedProduct.image,
    },
  });
};
module.exports = {
  getAll,
  getbyId,
  addProduct,
  updateProduct,
};
