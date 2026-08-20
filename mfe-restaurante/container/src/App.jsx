import React, { Suspense } from 'react';
import './App.css';

const CardapioList = React.lazy(() => import('cardapio/CardapioList'));
const PedidoResumo = React.lazy(() => import('pedido/PedidoResumo'));

export default function App() {
  return (
    <div className="app-main">
      <h1>Restaurante MFE</h1>
      <div className="container-grid">
        <Suspense fallback={<div>Carregando Cardápio...</div>}>
          <CardapioList />
        </Suspense>
        
        <Suspense fallback={<div>Carregando Pedido...</div>}>
          <PedidoResumo />
        </Suspense>
      </div>
    </div>
  );
}