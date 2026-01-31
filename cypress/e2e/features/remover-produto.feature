Feature: Carrinho de compras

  Background:
    Given que existem produtos no carrinho

  Scenario: Remover produto do carrinho
    Given que o usuário está na página do carrinho
    When ele clica no botão "Remover" de um produto
    Then o contador do carrinho deve ser decrementado
