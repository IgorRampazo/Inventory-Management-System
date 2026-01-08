// _____________________________________ //
// ********** Routes: Movimento ********** //

const express = require('express');
const router = express.Router();

const MovimentoMiddleware = require('../middlewares/MovimentoMiddleware');
const MovimentoController = require('../controllers/MovimentoController');

// ---------- Rotas ---------- //

router.post('/', MovimentoMiddleware, MovimentoController.postMovimento);
router.put('/:id', MovimentoMiddleware, MovimentoController.putMovimento);
router.delete('/:id', MovimentoController.deleteMovimento);

router.get('/', MovimentoController.getMovimento);
router.get('/:id', MovimentoController.getMovimento);
router.get('/data/:inicio/:fim', MovimentoController.getMovimentoByIntervalDate);

module.exports = router;