// _____________________________________ //
// ********** Routes: Produto ********** //

const express = require('express');
const router = express.Router();

const ProdutoMiddleware = require('../middlewares/ProdutoMiddleware');
const ProdutoController = require('../controllers/ProdutoController');

// ---------- Rotas ---------- //

router.post('/', ProdutoMiddleware, ProdutoController.postProduto);
router.put('/:id', ProdutoMiddleware, ProdutoController.putProduto);
router.delete('/:id', ProdutoController.deleteProduto);

router.get('/', ProdutoController.getProduto);
router.get('/:id', ProdutoController.getProduto);

module.exports = router;