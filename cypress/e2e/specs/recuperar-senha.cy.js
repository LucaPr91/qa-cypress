/**
 * Scenario: Recuperação de senha
 * Given que o usuário está na tela de recuperação de senha
 * When ele informa um e-mail válido
 * And clica no botão "Recuperar"
 * Then o sistema deve exibir a mensagem "Um link de recuperação foi enviado para seu e-mail."
 */

describe('Recuperação de senha', () => {
  it('Deve enviar link de recuperação', () => {
    cy.visit('/recuperar-senha')

    cy.get('#email-recuperacao').type('usuario@teste.com')
    cy.contains('button', 'Recuperar').click()

    cy.get('#mensagem').should('contain', 'Um link de recuperação foi enviado para seu e-mail.')
  })
})
