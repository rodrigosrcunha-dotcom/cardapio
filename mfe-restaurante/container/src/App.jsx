import React, { Suspense } from 'react';

// Importação assíncrona dos Micro Frontends
const CardapioList = React.lazy(() => import('cardapio/CardapioList'));
const PedidoResumo = React.lazy(() => import('pedido/PedidoResumo'));

export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Restaurante MFE</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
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