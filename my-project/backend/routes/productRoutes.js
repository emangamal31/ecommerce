const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// CRUD for products
router.post('/', productController.createProduct);       // create
router.get('/', productController.getProducts);         // read all
router.get('/:id', productController.getProduct);       // read one
router.put('/:id', productController.updateProduct);    // update
router.delete('/:id', productController.deleteProduct);// delete

module.exports = router;