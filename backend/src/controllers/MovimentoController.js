// ___________________________________________ //
// ********** Controller: Movimento ********** //

const MovimentoModel = require('../models/MovimentacaoModel');
const { parseISO } = require('date-fns');

class MovimentoController
{
   static async postMovimento(req, res)
   {
      const Movimento = new MovimentoModel(req.body);

      await Movimento.save()
         .then(resp => res.status(200).json(`Movimento registrado com sucesso!`))
         .catch(err => res.status(500).json(`Erro ao registrar o movimento ${err}`));
   }

   static async putMovimento(req, res)
   {
      const id = req.params;

      await MovimentoModel.findByIdAndUpdate(id, req.body, {new: true})
         .then(resp => res.status(200).json(`Movimento registrado com sucesso!`))
         .catch(err => res.status(500).json(`Erro ao registrar o movimento ${err}`));
   }

   static async deleteMovimento(req, res)
   {
      const id = req.params;

      await MovimentoModel.findByIdAndDelete({_id: id})
         .then(resp => res.status(200).json(resp))
         .catch(err => res.status(500).json(`Erro ao registrar o movimento ${err}`));
   }

   static async getMovimento(req, res)
   {
      await MovimentoModel.find()
         .then(resp => res.status(200).json(resp))
         .catch(err => res.status(500).json(`Erro ao registrar o movimento ${err}`));
   }

   static async getMovimentoByIntervalDate(req, res)
   {
      const inicio = parseISO(req.params.inicio).setHours(0, 0, 0, 0);
      const fim = parseISO(req.params.fim).setHours(23, 59, 29, 999);

      await MovimentoModel.find({dataMov: {$gte: inicio, $lte: fim}})
         .then(resp => res.status(200).json(resp))
         .catch(err => res.status(500).json(`Erro ao registrar o movimento ${err}`));
   }
}

module.exports  = MovimentoController;