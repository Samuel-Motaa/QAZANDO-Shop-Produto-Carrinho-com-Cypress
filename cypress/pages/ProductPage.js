// Page Object do Detalhe do Produto — /product-details-two/21
class ProductPage {
  // Abre o detalhe do monitor Samsung C49J89
  visitar() {
    cy.visit('/product-details-two/21')
  }

  // Clica em ADICIONAR AO CARRINHO
  adicionarAoCarrinho() {
    cy.contains('ADICIONAR AO CARRINHO').click()
  }

  // Clica em ADICIONAR AOS FAVORITOS
  adicionarAosFavoritos() {
    cy.contains('ADICIONAR AOS FAVORITOS').click()
  }
}

export default new ProductPage()
