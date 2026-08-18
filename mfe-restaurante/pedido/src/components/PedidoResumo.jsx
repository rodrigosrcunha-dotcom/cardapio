import React, { useState, useEffect } from 'react';

export default function PedidoResumo() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    // Handler para capturar o evento do Cardápio
    const handleAddToCart = (event) => {
      setItens((prevItens) => [...prevItens, event.detail]);
    };

    window.addEventListener('ADD_TO_CART', handleAddToCart);
    return () => window.removeEventListener('ADD_TO_CART', handleAddToCart);
  }, []);

  return (
    <div style={{ border: '1px solid #007bff', padding: '15px', borderRadius: '8px' }}>
      <h2>Seu Pedido ({itens.length})</h2>
      {itens.length === 0 ? (
        <p>Nenhum item selecionado.</p>
      ) : (
        <ul>
          {itens.map((item, index) => (
            <li key={index}>{item.nome}</li>
          ))}
        </ul>
      )}
    </div>
  );
}