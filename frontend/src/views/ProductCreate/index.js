import React, { useState } from "react";
import * as Sty from './styles';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function ProductCreate()
{
   const navigate = useNavigate();

   const [nome, setNome] = useState('');
   const [preco, setPreco] = useState(0.0);

   async function postProduct()
   {
      const product = { nome, preco }

      await api.post(`/produto/`, product)
         .then(resp =>
         {
            alert('Produto cadastrado com sucesso!');
            navigate('/');
         })
         .catch(err => console.log('Erro ao carregar o produto'));
   }

   return (
      <Sty.Container>
         <h1>Cadastrar Produto</h1>

         <Sty.Form>
            <Sty.InputField>
               <label>Nome</label>
               <input value={nome} onChange={e => setNome(e.target.value)}/>
            </Sty.InputField>

            <Sty.InputField>
               <label>Preço</label>
               <input value={preco} type="number" onChange={e => setPreco(e.target.value)}/>
            </Sty.InputField>

            <Sty.InputField>
               <button type="button" className="salvar" onClick={postProduct}>Salvar</button>
            </Sty.InputField>
         </Sty.Form>
      </Sty.Container>
   );
}