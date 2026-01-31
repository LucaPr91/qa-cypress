Feature: Carrinho de compras

  Scenario: Adicionar um produto ao carrinho
    Given que o usuário está na página de produtos
    When ele clica em "Adicionar ao carrinho" no produto "Mouse Gamer"
    Then o contador de itens do carrinho deve mostrar "1"
