import React from "react";
import * as Sty from './styles';
import icone from '../../utils/icones';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

export default function ProductCard({id, nome, preco})
{
   const navigate = useNavigate();

   async function deleteProduct(e)
   {
      e.preventDefault();
      e.stopPropagation();

      if (window.confirm('Tem ceteza que deseja remover o produto?'))
      {
         await api.delete(`/produto/${id}`)
         .then(resp =>
            {
               alert('Produto Removido com sucesso!');
               window.location.reload();
            })
         .catch(err => console.log('Erro ao remover produto'));
      }
   }

   return (
      <Link to={`/produto/${id}`} style={{textDecoration: 'none'}}>
         <Sty.Container>
            <img src={icone.produto} alt="icone produto"></img>

            <Sty.Details>
               <h1 className="name">{nome}</h1>
               <span className="price">{preco}</span>
               <button onClick={deleteProduct}>Remover</button>
            </Sty.Details>
         </Sty.Container>
      </Link>
   );
}