import Product from "../models/product.model.js";
import mongoose from "mongoose";

const productController = {};

productController.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json({success:true, data: products})
    } catch (error) {
        res.status(500).json({success:false, message: "Products could not be fetched"});
    }
};

productController.createNewProduct = async (req, res) => {
    const product = req.body; // User will send this data
 
    if(!product.name || !product.price || !product.image) {
         return res.status(404).json({success:false, message: "Please provide all fields"});
    }
 
    const newProduct = new Product(product);
 
    try {
     await newProduct.save();
     res.status(200).json({success:true, data: newProduct});
    } catch (error) {
     console.error("Error in Create Product:", error.message);
     res.status(500).json({success: false, message: "Server Error"});
    }
 };

 productController.updateProduct = async (req, res) => {
    const { id } = req.params;

    const productInfo = req.body;

    try {
        const product = await Product.findByIdAndUpdate(id, productInfo, {new:true});
        
        if (!product) {
            return res.status(404).json({success:false, message: "Product not found"});
        }

        const updatedProduct = await Product.findById(id);
        res.status(200).json({success:true, data: updatedProduct});
    } catch (error) {
        res.status(500).json({success:false, message: "Server Error"})
    }
};

productController.deleteProduct = async (req, res) => {
    const { id } = req.params;

    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({success:true, message: "Product Deleted"})
    } catch (error) {
        res.status(404).json({success:false, message: "Product not found"});
    }
};






export default productController;