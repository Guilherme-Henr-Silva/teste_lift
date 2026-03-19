# Desafio Técnico - Sistema Lift (Estágio Desenvolvimento)

Este projeto é uma aplicação web simples desenvolvida para o processo seletivo da **Sistema Lift**. A aplicação consome uma API REST para listar pedidos e exibir informações detalhadas de cada pedido, incluindo dados do cliente e produtos relacionados.

---

## 🚀 Funcionalidades

- **Listagem de Pedidos:** Busca e exibe todos os pedidos emitidos através da API.
- **Detalhes do Pedido:** Ao clicar em um pedido, a aplicação detalha:
  - ID do Pedido.
  - Nome do Cliente (obtido via ID do cliente).
  - Tabela de Itens (com nome do produto, quantidade e valor).
- **Tratamento de Fallback:** Caso algum dado (como o nome do produto) não seja retornado, o sistema exibe um identificador padrão para não interromper a experiência do usuário.

---

## 🛠️ Tecnologias Utilizadas

Para este desafio, optei por utilizar tecnologias web nativas para garantir performance e simplicidade:

``HTML5``  
``CSS3``  
``JavaScript``

---

## 📂 Estrutura de Arquivos

```text
.
├── index.html    # Estrutura principal e links de dependências
├── style.css     # Estilização visual dos painéis e tabelas
├── script.js     # Lógica de consumo da API e renderização
└── README.md     # Documentação do projeto