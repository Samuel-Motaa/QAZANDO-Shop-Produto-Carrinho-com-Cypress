# QAZANDO Shop — Produto, Favoritos e Carrinho com Cypress

Automação E2E do detalhe do produto, da lista de desejos e do carrinho do QAZANDO Shop com Cypress. Valida o produto Samsung C49J89 (R$ 1.000,00), as opções de tamanho, cor e quantidade, a adição ao carrinho, o total do carrinho e a exibição da wishlist. Cenários em Gherkin e Page Object.

Site: https://www.automationpratice.com.br/product-details-two/21

## Cenários (Gherkin)

Ver `cypress/e2e/features/04-produto-carrinho.feature`

- Exibir o detalhe do produto
- Adicionar o produto ao carrinho
- Exibir o carrinho com itens e total
- Exibir a lista de desejos

## Como rodar

```bash
npm install
npx cypress open
# ou
npx cypress run --spec "cypress/e2e/04-produto-carrinho.cy.js"
```

## Estrutura

```
.
├── cypress.config.js
├── package.json
└── cypress/
    ├── e2e/
    │   ├── 04-produto-carrinho.cy.js
    │   └── features/
    │       └── 04-produto-carrinho.feature
    ├── fixtures/
    │   └── produto.json
    ├── pages/
    │   ├── ProductPage.js
    │   └── CartPage.js
    └── support/
        ├── commands.js
        └── e2e.js
```

## Tecnologias

- Cypress 13+
- JavaScript
- Page Object + Gherkin
