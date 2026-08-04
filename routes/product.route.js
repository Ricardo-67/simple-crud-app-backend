const express = require("express");
const Product = require("../models/product.model.js");
const router = express.Router();
const { body } = require("express-validator");
const {getProducts, getProduct, createProduct, updateProduct, deleteProduct} = require("../controllers/product.controller.js");

router.get('/',getProducts);
router.get('/:id',getProduct); 
router.post('/', [
        body("name").notEmpty().withMessage("Name is required"),
        body("price")
            .isFloat({ min: 0 })
            .withMessage("Price must be greater than or equal to 0"),
        body("quantity")
            .isInt({ min: 0 })
            .withMessage("Quantity must be a non-negative integer")
    ],
    createProduct);
router.put('/:id',updateProduct);
router.delete('/:id',deleteProduct);

module.exports = router;