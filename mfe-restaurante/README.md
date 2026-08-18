# Restaurante Micro Frontends

Aplicação web desenvolvida com a arquitetura de **Micro Frontends (MFE)** utilizando **Webpack Module Federation** e **React**.

## 🚀 Estrutura do Projeto

* **`container`** (Porta `3000`): Host principal que consome os micros.
* **`cardapio`** (Porta `3001`): Remote com a lista de produtos disponíveis.
* **`pedido`** (Porta `3002`): Remote que gerencia os itens adicionados ao carrinho.

## 🛠️ Como Executar

### Pré-requisitos
* Node.js (v16 ou superior)
* npm ou yarn

### Passo a passo
1. Clone o repositório:
   ```bash
   git clone [https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git](https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git)
   cd SEU_REPOSITORIO