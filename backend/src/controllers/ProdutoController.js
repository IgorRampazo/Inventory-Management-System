// _________________________________________ //
// ********** Controller: Produto ********** //

const ProdutoModel = require('../models/ProdutoModel');
const { parseISO } = require('date-fns');

class ProdutoController
{
   static async postProduto(req, res)
   {
      const Produto = new ProdutoModel(req.body);

      await Produto.save()
         .then(resp => res.status(200).json(`Produto registrado com sucesso!`))
         .catch(err => res.status(500).json(`Erro ao tentar gravar o Produto: ${err}`));
   }

   static async putProduto(req, res)
   {
      const id = req.params.id;

      await ProdutoModel.findByIdAndUpdate(id, req.body, {new: true})
         .then(resp => res.status(200).json(`Produto atualizado com sucesso!`))
         .catch(err => res.status(500).json(`Erro ao tentar atualizar o Produto: ${err}`));
   }

   static async deleteProduto(req, res)
   {
      const id = req.params.id;

      await ProdutoModel.findByIdAndDelete({_id: id})
         .then(resp => res.status(200).json(`Produto removido com sucesso!`))
         .catch(err => res.status(500).json(`Erro ao tentar remover o Produto: ${err}`));
   }

   static async getProduto(req, res)
   {
      const id = req.params.id;

      if (id)
         await ProdutoModel.find({_id: id})
            .then(resp => res.status(200).json(resp))
            .catch(err => res.status(500).json(`Erro ao tentar resgatar o Produto: ${err}`));
      
      else
         await ProdutoModel.find()
            .then(resp => res.status(200).json(resp))
            .catch(err => res.status(500).json(`Erro ao tentar resgatar os Produto: ${err}`));
   }
}

module.exports = ProdutoController;