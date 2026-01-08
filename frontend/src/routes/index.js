import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import HomeView from '../views/HomeView';

import MovimentCreate from '../views/MovimentCreate';

import ProductView from '../views/ProductView';
import ProductCreate from '../views/ProductCreate';
import ProductEdit from '../views/ProductEdit';

export default function Rotas()
{
   return (
      <Router>
         <Routes>
            <Route path="/" element={ <HomeView /> }/>

            {/* Rotas de movimentação */}
            <Route path="/movimento/create" element={ <MovimentCreate /> }/>

            {/* Rotas de produto */}
            <Route path="/produto" element={ <ProductView /> }/>
            <Route path="/produto/create" element={ <ProductCreate /> }/>
            <Route path="/produto/:id" element={ <ProductEdit /> }/>
         </Routes>
      </Router>
   );
}