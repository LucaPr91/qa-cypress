/**
 * Scenario: Cadastro de novo usuário com sucesso
 * Given que o usuário está na tela de cadastro
 * When ele preenche nome, email e senha válidos
 * And clica no botão "Cadastrar"
 * Then o sistema deve exibir a mensagem "Cadastro realizado com sucesso."
 */

describe('Cadastro de novo usuário', () => {
  it('Deve cadastrar um usuário com sucesso', () => {
    cy.visit('/cadastro')

    cy.get('#nome').type('Usuário Teste')
    cy.get('#email').type('usuario@teste.com')
    cy.get('#senha').type('senha123')

    cy.contains('Cadastrar').click()

    cy.contains('Cadastro realizado com sucesso.')
  })
})
