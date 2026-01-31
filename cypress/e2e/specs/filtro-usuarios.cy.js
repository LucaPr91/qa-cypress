/**
 * Scenario: Filtrar usuários pelo nome
 * Given que o usuário está na tela de usuários
 * When ele digita um nome no campo de busca e pressiona Enter
 * Then o sistema deve exibir apenas usuários compatíveis com o filtro
 */

describe('Filtro de usuários', () => {
  it('Deve filtrar usuários pelo nome', () => {
    cy.visit('/usuarios')

    cy.get('#filtro-nome').type('João{enter}')

    cy.contains('João').should('be.visible')
    cy.contains('Maria').should('not.be.visible')
    cy.contains('Carlos').should('not.be.visible')
  })
})