console.log("inicio de programa")

console.log(process.argv)
const args = process.argv.slice(2);

async function obtenerProductos() {
    try {
        const response = fetch("https://fakestoreapi.com/products")
        const data = await response.json
        return data
    } catch (error) {
        console.log(error)
    }
}

switch (args[0]) {
    case "GET":
        console.log(args[0]);
        if (args[1] == "products") {
            const productos = await obtenerProductos()
            console.log (productos)
        } else {
            console.log("comando incorrecto")
        }
        break;
    case "POST":
}
//nfff