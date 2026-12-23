import { prisma } from "../configs/db.js";

export const createProduct = async (req, res) => {
    try{
        const {name, price}= req.body;

        if(!name || price==undefined){
            return res.status(400).json({ error: "Name and price are required" });
        }

        const product=await prisma.product.create({
            data:{
                name,
                price: parseFloat(price)
            }
        });

        res.status(201).json(product);

    }catch(error){
        console.error("Error creating product:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

export const getProducts = async (req, res) => {
    try{
        const products=await prisma.product.findMany(); 
        res.status(200).json(products);
    }catch(error){
        console.error("Error fetching products:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

export const getProductById = async (req, res) => {
    try{
        const id=Number(req.params.id);

        const product=await prisma.product.findUnique({
            where:{
                id
            }
        });
        if(!product){
            return res.status(404).json({ error: "Product not found" });
        }
        res.status(200).json(product);

    }catch(error){
        console.error("Error fetching product by ID:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}