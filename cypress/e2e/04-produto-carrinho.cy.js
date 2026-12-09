/// <reference types="cypress" />
// ============================================================
// PROJETO 4 — PRODUTO, FAVORITOS E CARRINHO | QAZANDO Shop
// Gherkin: cypress/e2e/features/04-produto-carrinho.feature
// URLs: /product-details-two/21, /wishlist, /cart
// ============================================================
import ProductPage from '../pages/ProductPage'
import CartPage from '../pages/CartPage'

describe('Projeto 4 — Produto, Favoritos e Carrinho', () => {
  it('deve exibir o detalhe do produto', () => {
    // Abre o detalhe do monitor Samsung C49J89
    ProductPage.visitar()

    // Valida nome e preço do produto
    cy.contains('Samsung C49J89').should('be.visible')
    cy.contains('R$ 1.000,00').should('be.visible')

    // Valida disponibilidade em estoque
    cy.contains('Em estoque').should('be.visible')

    // Valida os botões principais da página
    cy.contains('ADICIONAR AO CARRINHO').should('be.visible')
    cy.contains('ADICIONAR AOS FAVORITOS').should('be.visible')
  })

  it('deve adicionar o produto ao carrinho', () => {
    // Abre o detalhe do produto
    ProductPage.visitar()

    // Clica em ADICIONAR AO CARRINHO
    ProductPage.adicionarAoCarrinho()

    // Vai para o carrinho e valida que o produto está lá
    CartPage.visitarCarrinho()
    cy.contains('Samsung C49J89').should('be.visible')
  })

  it('deve exibir o carrinho com itens e total', () => {
    // Abre o carrinho — o site já vem com 3 itens de demonstração
    CartPage.visitarCarrinho()

    // Valida os itens de demonstração e o total
    cy.contains('Green Dress with details').should('be.visible')
    cy.contains('Total: R$ 1.070,00').should('be.visible')

    // Valida o botão para ir ao checkout
    cy.contains('PROSSEGUIR PARA O CHECKOUT').should('be.visible')
  })

  it('deve exibir a lista de desejos', () => {
    // Abre a wishlist — o site já vem com 4 itens
    cy.visit('/wishlist')

    // Valida o título e um item conhecido
    cy.contains('Wishlist').should('be.visible')
    cy.contains('Green Dress with details').should('be.visible')
    cy.contains('Em estoque').should('be.visible')
  })
})
