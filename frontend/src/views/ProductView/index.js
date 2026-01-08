import React, { useEffect, useState } from "react";
import * as Sty from './styles';
import ProductCard from '../../components/ProductCard';
import api from '../../services/api';

export default function ProductView()
{
   const [products, setProducts] = useState([]);

   async function getProducts()
   {
      await api.get('/produto/')
         .then(resp => setProducts(resp.data))
         .catch(err => console.log('erro ao carregar os dados'));
   }

   useEffect(() =>
   {
      getProducts();
   }, []);

   return (
      <Sty.Container>
         <h1 className="main-title">Produtos</h1>

         <Sty.Wrapper>
            {
               products.map(p =>
               (
                  <ProductCard key={p._id} id={p._id} nome={p.nome} preco={p.preco} />
               ))
            }
         </Sty.Wrapper>
      </Sty.Container>
   );
}