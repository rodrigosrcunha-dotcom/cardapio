import React, { useState } from "react";
import "./PedidoApp.css";

const PEDIDOS_EXEMPLO = [
  {
    id: 1,
    data: "2026-08-18",
    status: "Preparando",
    total: 54.80,
    itens: [
      { nome: "Hambúrguer Clássico", quantidade: 2, preco: 18.90 },
      { nome: "Refrigerante", quantidade: 2, preco: 8.90 },
    ],
  },
  {
    id: 2,
    data: "2026-08-17",
    status: "Entregue",
    total: 42.90,
    itens: [{ nome: "Pizza Margherita", quantidade: 1, preco: 42.90 }],
  },
];

export default function PedidoApp() {
  const [pedidos, setPedidos] = useState(PEDIDOS_EXEMPLO);
  const [novoItem, setNovoItem] = useState("");

  const adicionarItem = () => {
    if (novoItem.trim()) {
      // Aqui você adicionaria a lógica para adicionar um novo item
      setNovoItem("");
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case "Preparando":
        return "#FFA500";
      case "Entregue":
        return "#4CAF50";
      case "Cancelado":
        return "#F44336";
      default:
        return "#999";
    }
  };

  return (
    <div className="pedido-app">
      <div className="pedido-header">
        <h2>🛒 Seus Pedidos</h2>
        <p className="pedido-subtitle">Acompanhe seus pedidos em tempo real</p>
      </div>

      <div className="pedidos-container">
        {pedidos.map((pedido) => (
          <div key={pedido.id} className="pedido-card">
            <div className="pedido-top">
              <div className="pedido-info">
                <h3>Pedido #{pedido.id}</h3>
                <p className="pedido-data">
                  📅 {new Date(pedido.data).toLocaleDateString("pt-BR")}
                </p>
              </div>
              <span
                className="pedido-status"
                style={{ backgroundColor: statusColor(pedido.status) }}
              >
                {pedido.status}
              </span>
            </div>

            <div className="pedido-itens">
              <h4>Itens:</h4>
              <ul>
                {pedido.itens.map((item, idx) => (
                  <li key={idx}>
                    <span>{item.nome}</span>
                    <span className="item-qtd">x{item.quantidade}</span>
                    <span className="item-preco">
                      R$ {(item.preco * item.quantidade).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pedido-total">
              <strong>Total:</strong>
              <strong className="total-amount">
                R$ {pedido.total.toFixed(2)}
              </strong>
            </div>

            <button className="pedido-button">Ver Detalhes</button>
          </div>
        ))}
      </div>

      {pedidos.length === 0 && (
        <div className="empty-state">
          <p>Você ainda não tem pedidos. Faça seu primeiro pedido!</p>
        </div>
      )}

      <div className="novo-pedido-section">
        <h3>📝 Novo Pedido</h3>
        <div className="input-group">
          <input
            type="text"
            value={novoItem}
            onChange={(e) => setNovoItem(e.target.value)}
            placeholder="Descreva seu pedido..."
            className="novo-item-input"
          />
          <button onClick={adicionarItem} className="pedido-button">
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}
