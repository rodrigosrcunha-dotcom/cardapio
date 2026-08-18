import React from 'react';

const pratos = [
  { id: 1, nome: 'Hambúrguer Artesanal', descricao: 'Pão brioche, 180g de carne e queijo cheddar.' },
  { id: 2, nome: 'Pizza Margherita', descricao: 'Molho de tomate fresco, mussarela e manjericão.' },
  { id: 3, nome: 'Batata Frita Rustica', descricao: 'Batatas temperadas com alecrim e páprica.' },
];

export default function CardapioList() {
  const adicionarAoPedido = (prato) => {
    // Comunicação desacoplada via CustomEvent global
    const event = new CustomEvent('ADD_TO_CART', { detail: prato });
    window.dispatchEvent(event);
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
      <h2>Cardápio</h2>
      {pratos.map((prato) => (
        <div key={prato.id} style={{ marginBottom: '10px', paddingBottom: '5px', borderBottom: '1px dashed #eee' }}>
          <h3>{prato.nome}</h3>
          <p>{prato.descricao}</p>
          <button onClick={() => adicionarAoPedido(prato)}>Adicionar ao pedido</button>
        </div>
      ))}
    </div>
  );
}