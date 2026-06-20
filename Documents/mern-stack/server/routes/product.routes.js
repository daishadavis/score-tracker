import express from "express";
import productController from "../controllers/product.controller.js";

const router = express.Router();

router.get('/all', productController.getAllProducts)

router.post('/create', productController.createNewProduct);

router.put('/update/:id', productController.updateProduct);


router.delete('/delete/:id', productController.deleteProduct);


export default router;