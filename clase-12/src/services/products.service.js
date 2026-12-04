import { getProducts } from "../models/products.models.js";


export const getAllProductsService = async (category) => {
  const products = await getProducts();
console.log(products)
  if (category) {
    const products_q = await products.filter(product => product.category == category);
    return products_q

  } else {

    return products
  }
}

export const getProductService = async (id) => {
  const products = await getProducts();
  const product = products.find(product => product.id == id)
  return product

}

