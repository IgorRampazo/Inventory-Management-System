import React, { useEffect, useState } from "react";
import * as Sty from './styles';
import api from '../../services/api';
import { useNavigate, useParams } from 'react-router-dom';

export default function ProductEdit()
{
   const navigate = useNavigate();
   const { id } = useParams();

   const [nome, setNome] = useState('');
   const [preco, setPreco] = useState(0.0);

   async function getProduct()
   {
      await api.get(`/produto/${id}`)
         .then(resp =>
            {
               const p = resp.data[0];
               
               setNome(p.nome);
               setPreco(p.preco);
            })
         .catch(err => console.log('Erro ao carregar o produto'));
   }

   async function putProduct()
   {
      const product = { nome, preco }

      await api.put(`/produto/${id}`, product)
         .then(resp =>
         {
            alert('Produto atualizado com sucesso!');
            navigate('/');
         })
         .catch(err => console.log('Erro ao carregar o produto'));
   }

   useEffect(() =>
   {
      getProduct();
   }, []);

   return (
      <Sty.Container>
         <h1>Editar Produto</h1>

         <Sty.Form>
            <Sty.InputField>
               <label>Nome</label>
               <input value={nome} onChange={e => setNome(e.target.value)}/>
            </Sty.InputField>

            <Sty.InputField>
               <label>Preço</label>
               <input type="number" value={preco} onChange={e => setPreco(e.target.value)}/>
            </Sty.InputField>

            <Sty.InputField>
               <button type="button" className="salvar" onClick={putProduct}>Salvar</button>
            </Sty.InputField>
         </Sty.Form>
      </Sty.Container>
   );
}