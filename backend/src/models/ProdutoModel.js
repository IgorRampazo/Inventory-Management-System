// ____________________________________ //
// ********** Model: Produto ********** //

const mongoose = require('../config/database');
const Schema = mongoose.Schema;

const ProdutoModel = new Schema(
{
   nome: { type: String, required: true },
   preco: { type: Number, required: true }
});

module.exports = mongoose.model('Produto', ProdutoModel);