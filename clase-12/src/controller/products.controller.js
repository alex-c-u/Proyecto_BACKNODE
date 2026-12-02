import { getAllProductsService } from "../services/products.service.js";

export const getAllProducts = async (req, res) => {
    const products = await getAllProductsService()    //generalmente esta linea es asincronica asique hiria un await quedando asi: const products = await getAllProductsService() 
    res.status(200).json(products);
};

export const getProductById = async (req, res) => {
    const id = req.params.id;
    const product = await getAllProductsService(id);
    if (product) {
        res.status(200).json(product);
    } else {
        res.status(404).json({ message: 'Producto no encontrado' });
    }
};