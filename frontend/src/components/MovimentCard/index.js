import React, { useEffect, useState } from "react";
import * as Sty from './styles';
import icone from '../../utils/icones';
import api from '../../services/api';

export default function MovimentCard({tipo, quantidade, dataMov, produtoId})
{
   const [product, setProduct] = useState('');

   async function getProduct()
   {
      try
      {
         const resp = await api.get(`/produto/${produtoId}`);
         setProduct(resp.data[0].nome);
      }
      catch (err)
      {
         console.log(`Erro ao carregar o produto!`, err);
      }
   }

   useEffect(() =>
   {
      getProduct();
   });

   return (
      <Sty.Container>
         <img src={icone.movimentacao} alt="Ícone movimentação" />

         <Sty.Details>
            <span className={tipo.toLowerCase()}>{tipo}</span>
            <span className="number">Qtd: {quantidade}</span>
            <span className="date">
               {new Date(dataMov).toLocaleDateString('pt-BR')}
            </span>
            <span className="produto">{product}</span>
         </Sty.Details>
      </Sty.Container>
   );
}