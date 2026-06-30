const conn = require("../db/conn")
const { ObjectId } = require("mongodb")

class Product {
    constructor(name, price, description) {
        this.name = name
        this.price = price
        this.description = description
    }

    async save() {
        const db = conn.getDb()

        return db.collection("products").insertOne({
            name: this.name,
            price: this.price,
            description: this.description,
        })
    }

    static async fetchAll() {
        const db = conn.getDb()
        const products = await db.collection("products").find().toArray()
        return products
    }

    static async findById(id) {
        const db = conn.getDb()
        const product = await db.collection("products").findOne({ _id: new ObjectId(id) })
        return product
    }

    static async deleteById(id) {
        const db = conn.getDb()
        return db.collection("products").deleteOne({ _id: new ObjectId(id) })
    }

    static async updateById(id, updateData) {
        const db = conn.getDb()
        return db.collection("products").updateOne({ _id: new ObjectId(id) }, { $set: updateData })
    }
}
module.exports = Product