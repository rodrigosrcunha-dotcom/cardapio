import React, { useState } from "react";
import "./CardapioApp.css";

const PRODUTOS = [
  {
    id: 1,
    nome: "Hambúrguer Clássico",
    descricao: "Pão, carne, alface, tomate e queijo",
    preco: 18.90,
    imagem: "🍔",
  },
  {
    id: 2,
    nome: "Pizza Margherita",
    descricao: "Queijo, tomate e manjericão",
    preco: 35.90,
    imagem: "🍕",
  },
  {
    id: 3,
    nome: "Salada Caesar",
    descricao: "Alface, croutons, parmesão e molho caesar",
    preco: 24.90,
    imagem: "🥗",
  },
  {
    id: 4,
    nome: "Frango Grelhado",
    descricao: "Peito de frango com legumes",
    preco: 32.90,
    imagem: "🍗",
  },
  {
    id: 5,
    nome: "Sushi Mix",
    descricao: "Variedade de sushi fresco",
    preco: 42.90,
    imagem: "🍣",
  },
  {
    id: 6,
    nome: "Brownie",
    descricao: "Chocolate quente e delicioso",
    preco: 12.90,
    imagem: "🍫",
  },
];

export default function CardapioApp() {
  const [filtro, setFiltro] = useState("");
  const [carrinho, setCarrinho] = useState([]);

  const produtosFiltrados = PRODUTOS.filter((p) =>
    p.nome.toLowerCase().includes(filtro.toLowerCase())
  );

  const adicionarAoCarrinho = (produto) => {
    const produtoExistente = carrinho.find((p) => p.id === produto.id);
    if (produtoExistente) {
      setCarrinho(
        carrinho.map((p) =>
          p.id === produto.id ? { ...p, quantidade: p.quantidade + 1 } : p
        )
      );
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }]);
    }
  };

  return (
    <div className="cardapio-app">
      <div className="cardapio-header">
        <h2>📋 Nosso Cardápio</h2>
        <div className="header-info">
          <input
            type="text"
            placeholder="Buscar produtos..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="cardapio-search"
          />
          <span className="cart-badge">{carrinho.length}</span>
        </div>
      </div>

      <div className="cardapio-grid">
        {produtosFiltrados.map((produto) => (
          <div key={produto.id} className="cardapio-card">
            <div className="card-imagem">{produto.imagem}</div>
            <h3>{produto.nome}</h3>
            <p className="card-descricao">{produto.descricao}</p>
            <div className="card-footer">
              <span className="card-preco">R$ {produto.preco.toFixed(2)}</span>
              <button
                className="card-button"
                onClick={() => adicionarAoCarrinho(produto)}
              >
                Adicionar
              </button>
            </div>
          </div>
        ))}
      </div>

      {produtosFiltrados.length === 0 && (
        <div className="empty-state">
          <p>Nenhum produto encontrado para "{filtro}"</p>
        </div>
      )}
    </div>
  );
}
