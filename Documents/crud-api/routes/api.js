const express = require('express');
const Product = require('../models/product-model');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/all', productController.getAllProducts);

router.get('/search/:id', productController.findProduct);

router.post('/create', productController.createNewProduct);

router.put('/update/:id', productController.updateProduct);

router.delete('/delete/:id', productController.deleteProduct);

module.exports = router;