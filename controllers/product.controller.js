const Product = require("../models/product.model");


const { validationResult } = require("express-validator");

//read all product
const getProducts = async(req,res) =>{
    try{
            const products = await Product.find({});
            res.status(200).json(products);
        }
        catch (error) {
            res.status(500).json({message: error.message});
        }
}

//read specific product
const getProduct = async(req,res) =>{
    try{
        const {id}=req.params;
        const product=await Product.findById(id);
        res.status(200).json(product);
    }
    catch(error) {
        res.status(500).json({message: error.message});
    }
};

//create a product
const createProduct = async(req,res) =>{

    const errors = validationResult(req);

if (!errors.isEmpty()) {
    return res.status(400).json({
        errors: errors.array()
    });
}

    try {
        const product = await Product.create(req.body);
        res.status(200).json(product);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }  
};

//update a product
const updateProduct = async(req,res) =>{
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndUpdate(id,req.body);

        if(!product)
        {
            return res.status(404).json({message:"Product not found"});
        }
        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);
    }
    catch(error) {
        res.status(500).json({message:error.message});
    }
}

//delete a product
const deleteProduct = async(req,res) =>{
     try{
        const {id} = req.params;
        const product = await Product.findByIdAndDelete(id);

        if(!product){
            return res.status(404).json({message:"Product not found"});
        }

        res.status(200).json({message:"product deleted successfully"});
    }
    catch(error) {
        res.status(500).json({message:error.message});
    }
}

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
};