const { MongoClient } = require("mongodb")

const uri = "mongodb://localhost:27017"
const client = new MongoClient(uri)

let db

async function connectToDatabase() {
    await client.connect()
    db = client.db("mydatabase")

    console.log("Connected to MongoDB")
}

function getDb() {
    return db
}

module.exports = {
    connectToDatabase,
    getDb,
};