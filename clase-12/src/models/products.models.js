import fs from 'node:fs/promises';
import path from 'path';
const __dirname = import.meta.dirname;
import datos from "../data/data.json" with {type: "json"};
console.log(datos)
const dataPath = path.join(__dirname, '../data/data.json');

export async function getProducts() {
    try {
        const data = await fs.readFile(dataPath, 'utf-8');
        console.log(data);

        const data_obj = JSON.parse(data);
        console.log(data_obj);

        return data_obj;

    } catch (err) {
        console.error('Error al leer el archivo:', err);
        return;
    }
    console.log(data);

}





/*

const ruta = path.join()

console.log(__dirname)
export async function getProducts() {
    return datos
}*/