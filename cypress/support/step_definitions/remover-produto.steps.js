import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

let contadorAntes = 0

Given('que existem produtos no carrinho', () => {
  cy.setupCarrinhoComProdutos()
})

Given('que o usuário está na página do carrinho', () => {
  cy.visitarCarrinho()
  cy.obterContadorCarrinho().then((valor) => {
    contadorAntes = parseInt(valor)
  })
})

When('ele clica no botão {string} de um produto', (botao) => {
  cy.removerProduto(botao)
})

Then('o contador do carrinho deve ser decrementado', () => {
  cy.verificarContadorDecrementado(contadorAntes)
})
