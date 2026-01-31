// ***********************************************
// Custom Commands para testes E2E
// ***********************************************

// ==================== LOGIN ====================

Cypress.Commands.add('visitarLogin', () => {
  cy.visit('/login')
})

Cypress.Commands.add('fazerLogin', (usuario, senha) => {
  cy.get('#usuario').type(usuario)
  cy.get('#senha').type(senha)
  cy.contains('Entrar').click()
})

Cypress.Commands.add('verificarRedirecionamento', (pagina) => {
  const urlMap = {
    'Painel de Controle': '/painel'
  }
  const url = urlMap[pagina] || `/${pagina.toLowerCase().replace(/ /g, '-')}`
  cy.url().should('include', url)
})

Cypress.Commands.add('verificarMensagemErro', (mensagem) => {
  cy.contains(mensagem).should('be.visible')
})

// ==================== CARRINHO ====================

Cypress.Commands.add('visitarProdutos', () => {
  cy.visit('/produtos')
})

Cypress.Commands.add('visitarCarrinho', () => {
  cy.visit('/carrinho')
})

Cypress.Commands.add('adicionarAoCarrinho', (nomeProduto) => {
  cy.contains(nomeProduto).parent().contains('Adicionar ao carrinho').click()
})

Cypress.Commands.add('setupCarrinhoComProdutos', () => {
  cy.visit('/produtos')
  cy.contains('Adicionar ao carrinho').first().click()
  cy.contains('Adicionar ao carrinho').first().click()
})

Cypress.Commands.add('removerProduto', (textoBotao) => {
  cy.contains(textoBotao).first().click()
})

Cypress.Commands.add('obterContadorCarrinho', () => {
  return cy.get('#contador-carrinho').invoke('text')
})

Cypress.Commands.add('verificarContadorCarrinho', (valorEsperado) => {
  cy.get('#contador-carrinho').should('have.text', valorEsperado)
})

Cypress.Commands.add('verificarContadorDecrementado', (valorAnterior) => {
  cy.get('#contador-carrinho').should(($contador) => {
    const valorAtual = parseInt($contador.text())
    expect(valorAtual).to.equal(valorAnterior - 1)
  })
})
