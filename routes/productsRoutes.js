const express = require('express')
const router = express.Router()

const ProductController = require('../controllers/productController')

router.get('/create', ProductController.getCreateProduct)
router.post('/create', ProductController.postCreateProduct)

router.post('/remove/:id', ProductController.deleteProduct)

router.get('/edit/:id', ProductController.getEditProduct)
router.post('/edit/:id', ProductController.postEditProduct)

router.get('/', ProductController.getAllProducts)



module.exports = router