// ___________________________________________ //
// ********** Middleware: Movimento ********** //

const ProdutoModel = require('../models/ProdutoModel');

async function MovimentoMiddleware(req, res, next)
{
   const { tipo, quantidade, dataMov, produtoId } = req.body;

   if (!tipo || !['Entrada', 'Saida'].includes(tipo))
      return res.status(500).json('Tipo é obrigatório!');

   if (!quantidade)
      return res.status(500).json('Quantidade é obrigatório!');

   if (!dataMov)
      return res.status(500).json('Data de Movimentação é obrigatório!');

   if (!produtoId)
      return res.status(500).json('Produto é obrigatório!');

   const produto = await ProdutoModel.findById(produtoId);

   if (!produto)
      return res.status(500).json('Produto inexistente!');

   next();
}

module.exports = MovimentoMiddleware;