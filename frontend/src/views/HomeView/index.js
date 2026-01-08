import React, { useEffect, useState } from "react";
import * as Sty from './styles';
import Header from '../../components/Header';
import MovimentCard from '../../components/MovimentCard';
import api from '../../services/api';

export default function HomeView()
{
   const [movimentos, setMovimentos] = useState([]);

   async function getMovimentos()
   {
      try
      {
         const resp = await api.get('/movimento');
         setMovimentos(resp.data);
      }
      catch
      {
         console.log('Erro ao carregar movimentações');
      }
   }

   useEffect(() =>
   {
      getMovimentos();
   }, []);

   return (
      <Sty.Container>
         <Header />

         <Sty.Content>
            {movimentos.length === 0 && (<p>Nenhuma movimentação cadastrada</p>)}

            {
               movimentos.map(mov =>
               (
                  <MovimentCard key={mov._id} tipo={mov.tipo} quantidade={mov.quantidade} dataMov={mov.dataMov} produtoId={mov.produtoId}/>
               ))
            }
         </Sty.Content>
      </Sty.Container>
   );
}