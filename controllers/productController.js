const Product = require('../models/productModel')

module.exports = class ProductController {  
    static async getAllProducts(req, res) {
        const products = await Product.fetchAll()
        res.render('products/all', { products: products })
        console.log(products)
    }

    static async getCreateProduct(req, res) {
        res.render('products/create')
    }
    
    static async postCreateProduct(req, res) {
        const name = req.body.name
        const price = req.body.price
        const description = req.body.description
        const product = new Product(name, price, description)
        await product.save()
        res.redirect('/')
    }
    
    static async getEditProduct(req, res) {
        const productId = req.params.id
        const product = await Product.findById(productId)
        res.render('products/edit', { product: product })
    }

    static async postEditProduct(req, res) {
        const productId = req.params.id
        const name = req.body.name
        const price = req.body.price
        const description = req.body.description
        const product = new Product(name, price, description, productId)
        await Product.updateById(productId, product )
        res.redirect('/')
    }    

    static async deleteProduct(req, res) {
        const productId = req.params.id
        await Product.deleteById(productId)
        res.redirect('/')
    }   

}    