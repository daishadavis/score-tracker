const Product = require('../models/product-model');

const productController = {};

// Getting all products 
productController.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

//Find a specific product
productController.findProduct = async (req, res) => {
    try {
        const { id }  = req.params
        const product = await Product.findById(id);

        if(!product) {
            res.status(404).json({message: "Product not found"});
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

//Create a new Product 
productController.createNewProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

//Update a Product
productController.updateProduct = async (req, res) => {
    try {
        const { id } = req.params

        const product = await Product.findByIdAndUpdate(id, req.body);

        if (!product) {
            res.status(404).json({message: "Product not found"});
        }

        const updatedProduct = await Product.findById(id)

        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

//Delete a Product
productController.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params

        const product = await Product.findByIdAndDelete(id);

        res.status(200).json({message: "Product has been deleted"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

module.exports = productController;