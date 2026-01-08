import React, { useEffect, useState } from "react";
import * as Sty from './styles';
import api from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function MovimentacaoCreate()
{
   const navigate = useNavigate();

   const [tipo, setTipo] = useState('');
   const [quantidade, setQuantidade] = useState(0);
   const [dataMov, setDataMov] = useState('');
   const [produtoId, setProdutoId] = useState('');
   const [produtos, setProdutos] = useState([]);

   async function getProdutos()
   {
      await api.get('/produto')
         .then(resp => setProdutos(resp.data))
         .catch (err => console.log('Erro ao carregar produtos'));
   }

   async function postMovimentacao()
   {
      const movimentacao = { tipo, quantidade, dataMov, produtoId};

      await api.post('/movimento', movimentacao)
         .then(resp =>
         {
            alert('Movimentação cadastrada com sucesso!');
            navigate('/');
         })
      .catch (err => console.log('Erro ao cadastrar movimentação', err));
   }

   useEffect(() =>
   {
      getProdutos();
   }, []);

   return (
      <Sty.Container>
         <h1>Cadastrar Movimentação</h1>

         <Sty.Form>
            <Sty.InputField>
               <label>Tipo</label>
               <select value={tipo} onChange={e => setTipo(e.target.value)}>
                  <option value="">Selecione</option>
                  <option value="Entrada">Entrada</option>
                  <option value="Saida">Saída</option>
               </select>
            </Sty.InputField>

            <Sty.InputField>
               <label>Quantidade</label>
               <input type="number" value={quantidade} onChange={e => setQuantidade(Number(e.target.value))} />
            </Sty.InputField>

            <Sty.InputField>
               <label>Data da Movimentação</label>
               <input type="date" value={dataMov} onChange={e => setDataMov(e.target.value)}/>
            </Sty.InputField>

            <Sty.InputField>
               <label>Produto</label>
               <select value={produtoId} onChange={e => setProdutoId(e.target.value)}
               >
                  <option value="">Selecione um produto</option>
                  {
                     produtos.map(produto =>
                     (
                        <option key={produto._id} value={produto._id}>{produto.nome}</option>
                     ))
                  }
               </select>
            </Sty.InputField>

            <Sty.InputField>
               <button type="button" className="salvar" onClick={postMovimentacao}>Salvar</button>
            </Sty.InputField>
         </Sty.Form>
      </Sty.Container>
   );
}