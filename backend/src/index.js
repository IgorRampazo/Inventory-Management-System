// ___________________________________________ //
// ********** Server: Movimentações ********** //

const express = require('express');
const cors = require('cors');
const chalk = require('chalk');

const ProdutoRoutes = require('./routes/ProdutoRoutes');
const MovimentoRoutes = require('./routes/MovimentoRoutes');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
app.use('/produto', ProdutoRoutes);
app.use('/movimento', MovimentoRoutes);

app.listen(port, () =>
{
   console.clear();

   console.log(chalk.bgBlueBright('/ ----------------------------- /'));
   console.log(chalk.bgGreenBright('/ ----- Server in Running ----- /'));
   console.log(chalk.bgBlueBright('/ ----------------------------- /'));
})