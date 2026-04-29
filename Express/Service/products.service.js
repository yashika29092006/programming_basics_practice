import { client } from "../index.js";
import {ObjectId} from "mongodb"

const createProduct = async () => { };

const getAllProducts = async () => {
    let productList = await client.db("batch_5_demo").collection("products").find().toArray();
    return productList;
}

const getProductsById = async (id) => { 
    let curentProduct = await client.db().collection("products").findOne({
        _id: ObjectId(id),
    });
    return curentProduct;
};

const updateProductsById = async () => { };


const deleteProductsById = async () => { };

export {
    createProduct,
    getAllProducts,
    getProductsById,
    updateProductsById,
    deleteProductsById
}