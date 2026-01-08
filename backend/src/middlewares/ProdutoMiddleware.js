// _________________________________________ //
// ********** Middleware: Produto ********** //

function ProdutoMiddleware(req, res, next)
{
   const { nome, preco } = req.body;

   if (!nome)
      return res.status(500).json(`Nome é Obrigatório`);

   if (!preco)
      return res.status(500).json(`Preço é Obrigatório`);

   next();
}

module.exports = ProdutoMiddleware;