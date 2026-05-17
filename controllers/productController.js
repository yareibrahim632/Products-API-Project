const Product = require("../models/Product");


// CREATE PRODUCT
exports.createProduct = async (req, res) => {
    try {
        const newProduct = new Product(req.body);

        const savedProduct = await newProduct.save();

        res.status(201).json(savedProduct);

    } catch (error) {
        res.status(500).json(error);
    }
};


// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        res.status(500).json(error);
    }
};


// GET SINGLE PRODUCT
exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        res.status(200).json(product);

    } catch (error) {
        res.status(500).json(error);
    }
};


// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
    try {

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(500).json(error);
    }
};


// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
    try {

        await Product.findByIdAndDelete(req.params.id);

        res.status(200).json("Product Deleted");

    } catch (error) {
        res.status(500).json(error);
    }
};