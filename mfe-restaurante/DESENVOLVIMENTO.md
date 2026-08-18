# 🚀 Guia de Instalação e Desenvolvimento

## Pré-requisitos
- Node.js 16.0.0 ou superior
- npm 8.0.0 ou superior (ou yarn/pnpm)

## 📥 Instalação Rápida

### Opção 1: Usando NPM Workspaces (Recomendado)

```bash
# Na raiz do projeto (mfe-restaurante/)
npm install

# Depois inicie todas as aplicações
npm start
```

### Opção 2: Instalação Manual

```bash
# Container
cd container
npm install
npm start

# Em outro terminal - Cardápio
cd cardapio
npm install
npm start

# Em outro terminal - Pedido
cd pedido
npm install
npm start
```

## 🌐 Acessar a Aplicação

Após iniciar, acesse:
- **Host (Container)**: http://localhost:3000
- **Cardápio**: http://localhost:3001 (standalone)
- **Pedido**: http://localhost:3002 (standalone)

## 📦 Scripts Disponíveis

### Na raiz do projeto (com workspaces)
```bash
npm start       # Inicia todas as 3 aplicações
npm run build   # Build em produção de todas
npm run dev     # Modo desenvolvimento
```

### Em cada aplicação individual
```bash
npm start       # Inicia em dev server
npm run build   # Build de produção
npm run dev     # Inicia com hot reload
```

## 🏗️ Estrutura de Diretórios

```
mfe-restaurante/
├── container/          # Host Principal
│   ├── src/
│   │   ├── index.js         # Entrada
│   │   ├── App.jsx          # Componente principal
│   │   ├── CardapioApp.jsx  # Importa cardápio remoto
│   │   └── App.css          # Estilos
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js    # Module Federation Host
│   └── package.json
│
├── cardapio/           # Micro Frontend 1
│   ├── src/
│   │   ├── index.js
│   │   ├── App.jsx
│   │   ├── CardapioApp.jsx  # Componente exportado
│   │   └── CardapioApp.css
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js    # Module Federation Remote
│   └── package.json
│
├── pedido/             # Micro Frontend 2
│   ├── src/
│   │   ├── index.js
│   │   ├── App.jsx
│   │   ├── PedidoApp.jsx    # Componente exportado
│   │   └── PedidoApp.css
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js    # Module Federation Remote
│   └── package.json
│
├── package.json        # Workspaces
├── README.md          # Documentação
└── DESENVOLVIMENTO.md # Este arquivo
```

## 🔧 Tecnologias & Versões

| Tecnologia | Versão | Propósito |
|------------|--------|----------|
| React | 18.2.0 | Framework UI |
| React-DOM | 18.2.0 | Renderização |
| Webpack | 5.92.0 | Bundler |
| Webpack-Dev-Server | 4.15.0 | Dev Server |
| Babel | 7.25.0 | Transpilador |
| concurrently | 9.0.0 | Executar múltiplos comandos |

## 🔌 Module Federation Configuration

### Host (Container)
```javascript
name: "container",
remotes: {
  cardapio: "cardapio@http://localhost:3001/remoteEntry.js",
  pedido: "pedido@http://localhost:3002/remoteEntry.js",
}
```

### Remotes (Cardápio & Pedido)
```javascript
// Cardápio
exposes: {
  "./CardapioApp": "./src/CardapioApp.jsx",
}

// Pedido
exposes: {
  "./PedidoApp": "./src/PedidoApp.jsx",
}
```

## 💡 Como Usar

### Container carrega Cardápio
```javascript
const CardapioApp = React.lazy(() => import("cardapio/CardapioApp"));
```

### Container carrega Pedido
```javascript
const PedidoApp = React.lazy(() => import("pedido/PedidoApp"));
```

## 🐛 Troubleshooting

### Erro: "Failed to load remoteEntry"
**Solução:** Verifique se todas as 3 aplicações estão rodando nas portas corretas
```bash
# Verifique processos usando as portas
netstat -ano | findstr ":3000\|:3001\|:3002"
```

### CORS error
**Solução:** As aplicações já têm CORS configurado no webpack.config.js
```javascript
headers: {
  "Access-Control-Allow-Origin": "*",
}
```

### Dependencies não instaladas
**Solução:**
```bash
# Limpe e reinstale
rm -r node_modules
npm install --workspaces
```

### Build falha
**Solução:**
```bash
# Limpe todos os builds
cd container && rm -r dist && cd ..
cd cardapio && rm -r dist && cd ..
cd pedido && rm -r dist && cd ..

# Reinstale e rebuild
npm install --workspaces
npm run build --workspaces
```

## 🚢 Build para Produção

```bash
# Na raiz, build de todas as aplicações
npm run build

# Os arquivos compilados estarão em:
# container/dist
# cardapio/dist
# pedido/dist
```

## 📋 Checklist de Desenvolvimento

- [ ] Node.js 16+ instalado
- [ ] NPM/Yarn instalado
- [ ] Clone/Baixe o projeto
- [ ] Execute `npm install` na raiz
- [ ] Execute `npm start`
- [ ] Acesse http://localhost:3000
- [ ] Verifique se pode navegar entre abas
- [ ] Teste busca de produtos
- [ ] Teste ver pedidos

## 🎯 Próximas Implementações

- [ ] Integração com API Backend
- [ ] Gerenciamento de estado global
- [ ] Autenticação e autorização
- [ ] Testes unitários e E2E
- [ ] Deploy em CI/CD
- [ ] Versionamento de micro frontends
- [ ] Shared modules avançados

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique o console do navegador (F12)
2. Verifique o terminal de cada aplicação
3. Consulte README.md principal

---

**Happy coding! 🎉**
