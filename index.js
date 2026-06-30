const express = require("express")
const { engine } = require("express-handlebars")
const db = require("./db/conn");

const app = express();
const productsRoutes = require("./routes/productsRoutes.js")

app.engine("handlebars", engine())
app.set("view engine", "handlebars")
app.set('views', './views')
app.use(express.urlencoded({ extended: true }))
app.use(express.json());

app.use("/", productsRoutes)

db.connectToDatabase().then(() => {
    app.listen(3000, () => {
        console.log("Servidor iniciado");
    });
});