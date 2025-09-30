import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import Produto  from "../models/Produto.js"
import cors from "cors"

dotenv.config()

const app = express()
const PORT = 3000

app.use(express.json())
app.use(cors())

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Conectado do MongoDB');
        
    } catch (error) {
        console.log(`Erro ao conectar no MongoDB: ${error}`);

    }
}

connectDB();

app.get('/produtos', async (req, res) => {
    try {
        const produtos = await Produto.find();
        res.json(produtos);
    } catch (error) {
        res.json({ error: error });
    }
})

app.post('/produtos', async (req, res) => {
    try {
        const novoProduto = await Produto.create(req.body);
        res.json(novoProduto);
    } catch (error) {
        res.json({ error: error });
    }
    
})

app.put('/produtos/:id', async (req, res) => {
    try {
        const novoProduto = await Produto.findByIdAndUpdate(
            req.params.id, 
            req.body,
            { new: true }
        );
        res.json(novoProduto);
    } catch (error) {
        res.json({ error: error });
    }
})

app.delete('/produtos/:id', async (req, res) => {
    try {
        const produtoExcluido = await Produto.findByIdAndDelete(
            req.params.id
        );
        res.json(produtoExcluido);
    } catch (error) {
        res.json({ error: error });
    }
})

app.listen(PORT, () => console.log(`Iniciando servidor na porta ${PORT}`));