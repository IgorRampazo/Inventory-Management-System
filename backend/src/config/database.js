// _____________________________ //
// ********** Conexão ********** //

const mongoose = require('mongoose');
const url = 'mongodb://127.0.0.1:27017/estoque';

mongoose.connect(url)
   .catch(err => console.log(`Erro ao conectar com o Banco: ${err}`));

module.exports = mongoose;