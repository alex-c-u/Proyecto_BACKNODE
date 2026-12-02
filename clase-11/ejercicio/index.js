import express from "express";


const app = express();

const users = [
    { name: "nicolas", email: "nicolas@gmail.com", id: 1, category: "profesor" },
    { name: "nicol", email: "nicol@gmail.com", id: 2, category: "estudiante" },
     { name: "nico", email: "nico@gmail.com", id: 3, category: "estudiante" }
]

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.header('Access-Control-Allow-Credentials', 'true');
    next();
});

app.get("/users/:id", (req, res) => {
    const id = req.params.id;
    const user = users.find(user => user.id == id)
    if (user) {
        res.json({
            menssage: "usuario encontrado con exito",
            data: user
        })
    } else {
        res.status(404).json({
            menssage: "usuario no encontrado"
        })
    }
})

app.use("/users", (req, res) => {
    const name = req.query.name;
    const category = req.query.category;
    const mail = req.query.mail;
    const id = req.query.id;

    if (name && category) {
        const users_query = users.filter(user => user.name == name && user.category == category);
        if (users_query.length > 0) {
            res.json({
                menssage: "usuario encontrado con exito",
                data: users_query
            })
        } else {
            res.status(404).json({
                menssage: "usuario no encontrado"
            })
        }
    } else if (name) {
        const users_query = users.filter(user => user.name == name);
        if (users_query.length > 0) {
            res.json({
                menssage: "usuario encontrado con exito",
                data: users_query
            })
        } else {
            res.status(404).json({
                menssage: "usuario no encontrado"
            })
        }
    } else if (category) {
        const users_query = users.filter(user => user.category == category);
        if (users_query.length > 0) {
            res.json({
                menssage: "usuario encontrado con exito",
                data: users_query
            })
        } else {
            res.status(404).json({
                menssage: "usuario no encontrado"
            })
        }
    }else{
        res.json({
            menssage: "usuarios enviados",
            data: users
        })
    }
})

app.use((req, res, next) => {
    //console.log("test 2")
    res.status(404).json({
        error: "404 ruta no encontrada",
        mensaje: `el recurso ${req.url} no existe`
    })
})

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});