import { Router } from 'express';
import { getProductsController } from '../controllers/products.controllers';

const productRouters = Router();

productRouters.get("/products",getProductsController);
productRouters.post("", () => { });
productRouters.get("/:id", () => { });
productRouters.put(":/id", () => { });
productRouters.delete(":/id", () => { });

export default productRouters;