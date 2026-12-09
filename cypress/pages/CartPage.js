// Page Object do Carrinho e do Checkout — /cart e /checkout-one
class CartPage {
  // Abre o carrinho
  visitarCarrinho() {
    cy.visit('/cart')
  }

  // Abre o checkout
  visitarCheckout() {
    cy.visit('/checkout-one')
  }

  // Abre o rastreamento de pedido
  visitarRastreamento() {
    cy.visit('/order-tracking')
  }

  // Clica em PROSSEGUIR PARA O CHECKOUT
  prosseguirParaCheckout() {
    cy.contains('PROSSEGUIR PARA O CHECKOUT').click()
  }
}

export default new CartPage()
