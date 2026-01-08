import React from 'react';
import { useNavigate } from 'react-router-dom';
import * as Sty from './styles';

export default function Header()
{
   const navigate = useNavigate();

   return (
      <Sty.Container>
         <Sty.Logo onClick={() => navigate('/')}>
            <h1>Meu Estoque</h1>
         </Sty.Logo>

         <Sty.Nav>
            <button onClick={() => navigate('/produto')}>Produtos</button>
            <button onClick={() => navigate('/produto/create')}>Novo Produto</button>
            <button onClick={() => navigate('/movimento/create')}>Novo Movimento</button>
         </Sty.Nav>
      </Sty.Container>
   );
}