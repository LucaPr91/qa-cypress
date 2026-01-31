import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que o usuário está na página de produtos', () => {
  cy.visitarProdutos()
})

When('ele clica em {string} no produto {string}', (botao, produto) => {
  cy.adicionarAoCarrinho(produto)
})

Then('o contador de itens do carrinho deve mostrar {string}', (quantidade) => {
  cy.verificarContadorCarrinho(quantidade)
})
