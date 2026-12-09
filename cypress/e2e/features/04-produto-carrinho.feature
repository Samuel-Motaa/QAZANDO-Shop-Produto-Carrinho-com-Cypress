# language: pt
Funcionalidade: Produto, Favoritos e Carrinho — QAZANDO Shop
  Como visitante da loja
  Quero ver o detalhe do produto e usar o carrinho
  Para decidir a compra

  Cenário: Exibir o detalhe do produto
    Dado que estou no detalhe do monitor Samsung C49J89
    Quando a página carrega
    Então devo ver o nome, o preço R$ 1.000,00 e a disponibilidade Em estoque
    E devo ver as opções de tamanho, cor e quantidade

  Cenário: Adicionar o produto ao carrinho
    Dado que estou no detalhe do produto
    Quando clico em ADICIONAR AO CARRINHO
    Então o produto deve ir para o carrinho

  Cenário: Exibir o carrinho com itens e total
    Dado que estou na página do carrinho
    Quando a lista carrega
    Então devo ver os itens, preços e o total
    E devo ver o botão PROSSEGUIR PARA O CHECKOUT

  Cenário: Exibir a lista de desejos
    Dado que estou na página de wishlist
    Quando a lista carrega
    Então devo ver os produtos favoritados com preço e estoque
