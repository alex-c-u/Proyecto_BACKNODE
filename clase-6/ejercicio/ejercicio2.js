// Realizá el mismo ejercicio anterior, pero esta vez usá una función asíncrona con async y await para consumir la API.

// Asegurate de manejar errores correctamente con un bloque try/catch.
async function obtener_pjs() {
    try {
        const response = await fetch("https://rickandmortyapi.com/api/character", { method: "GET" });
        if (!response.ok) {
            throw new Error("Error")
        }
        const data = await response.json();
        const primeros_pjs = data.results.slice(0, 5)
        //console.log("Dentro del fetch",primeros_pjs)
        return primeros_pjs
    } catch (error) {
        console.log(error)
    } finally {
        console.log("Proceso terminado")
    }
}

const pjs = await obtener_pjs()

console.log("Por fuera de la función", pjs)

console.log("luego de obtener pjs")
