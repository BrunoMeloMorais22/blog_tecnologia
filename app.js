const express = require("express");
const path = require("path");
const userRoutes = require('./src/routes/userRoutes')
const postRoutes = require('./src/routes/postRoutes')
const commentRoutes = require("./src/routes/commentRoutes")
const errorHandler = require('./src/middleware/errorHandler')
const categoriaRoutes = require('./src/routes/categoriaRoutes')
const app = express();

app.use(express.json())

app.use(express.static(path.join(__dirname, "public")))


app.use("/upload", express.static(path.join(__dirname, "src", "upload")))

app.use("/users", userRoutes)
app.use("/posts", postRoutes)
app.use("/comment", commentRoutes)
app.use("/categoria", categoriaRoutes)

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public/html/index.html"))
})

app.get("/cadastro", (req, res) => {
    res.sendFile(path.join(__dirname, "public/html/cadastro.html"))
})

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "public/html/login.html"))
})

app.get("/perfil", (req, res) => {
    res.sendFile(path.join(__dirname, "public/html/perfil.html"))
})
app.get("/criar_post", (req, res) => {
    res.sendFile(path.join(__dirname, "public/html/post.html"))
})

app.get("/admin", (req, res) => {
    res.sendFile(path.join(__dirname, "/public/html/admin.html"))
})

app.get("/configuracoes", (req, res) => {
    res.sendFile(path.join(__dirname, "/public/html/configurações.html"))
})

app.get("/alterar_senha", (req, res) => {
    res.sendFile(path.join(__dirname, "/public/html/alterar_senha.html"))
})


app.get('/categoria.html', (req, res) => {
    res.sendFile(path.join(__dirname, '/public/html/categoria.html'));
});
app.use(errorHandler)

module.exports = app;