import { getAllProducts, updateProductsById } from "../Service/products.service";

export const getProductsController = async () => {
    let productList = await getAllProducts();
    return response.status(200).json(productList);
};

export const getCurrentProductController = async () => {
    let productList = await updateProductsById();
    return response.status(201).json(productList)
}
