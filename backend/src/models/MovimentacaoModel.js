// _________________________________________ //
// ********** Model: Movimentação ********** //

const mongoose = require('../config/database');
const Schema = mongoose.Schema;

const MovimentacaoModel = new Schema(
{
   tipo: {type: String, enum: ['Entrada', 'Saida'], required: true},
   quantidade: {type: Number, required: true},
   dataMov: {type: Date, required: true},
   produtoId: {type: Schema.Types.ObjectId, required: true}
});

module.exports = mongoose.model('Movimento', MovimentacaoModel);