# 🛒 Catálogo de Produtos

Aplicação front-end desenvolvida com **React + Vite** como atividade prática do módulo de React.

## ✅ Requisitos atendidos

| Requisito | Status |
|-----------|--------|
| Criado com Vite | ✅ |
| Estrutura: `components/`, `pages/`, `assets/` | ✅ |
| Componente `ProdutoCard` reutilizável com props | ✅ |
| Listagem dinâmica com `useState` + `.map()` | ✅ |
| Formulário controlado para cadastro de produto | ✅ |
| Campos obrigatórios com validação (nome, preço, descrição) | ✅ |
| Simulação de API com `useEffect` + `setTimeout` | ✅ |
| Mensagem de "Carregando..." durante o fetch simulado | ✅ |

## 🚀 Como rodar o projeto

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo desenvolvimento
npm run dev

# 3. Build para produção
npm run build
```

## 📁 Estrutura do projeto

```
src/
├── assets/
│   └── mockData.js          # Dados fictícios dos produtos
├── components/
│   ├── Header.jsx / .css    # Cabeçalho com contador de produtos
│   ├── ProdutoCard.jsx/.css # Card reutilizável de produto
│   ├── FormularioProduto.jsx/.css # Formulário controlado de cadastro
│   └── Loading.jsx / .css   # Indicador de carregamento
├── pages/
│   └── Catalogo.jsx / .css  # Página principal (state, useEffect, .map)
├── App.jsx                  # Componente raiz
├── main.jsx                 # Entry point
└── index.css                # Estilos globais
```

## 🧩 Conceitos utilizados

- **Componentes funcionais** com JSX
- **Props** para comunicação entre componentes
- **useState** para gerenciar lista de produtos e campos do formulário
- **useEffect** para simular carregamento inicial via API (com `setTimeout`)
- **Formulário controlado** com validação e feedback visual
- **Renderização dinâmica** com `.map()` e chave `key`
- **Elevação de estado** (state lifting) do `Catalogo` para o `App`

## 🎨 Visual

Design artesanal/gourmet com paleta âmbar e tipografia editorial (Playfair Display + DM Sans).

---

Desenvolvido para a atividade prática do módulo de React.
