import mongoose from "mongoose";

const ProdutoSchema = new mongoose.Schema({
    nome: String,
    preco: Number,
})

export default mongoose.model('Produto', ProdutoSchema)