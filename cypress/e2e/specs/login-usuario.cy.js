/**
 * Feature: Login no sistema
 * 
 * Scenario: Login bem-sucedido
 *   Given que o usuário está na tela de login
 *   When ele preenche o usuário com "usuario_teste" e a senha com "senha123"
 *   And clica no botão "Entrar"
 *   Then ele deve ser redirecionado para a página "Painel de Controle"
 * 
 * Scenario: Login com credenciais inválidas
 *   Given que o usuário está na tela de login
 *   When ele preenche o usuário com "usuario_invalido" e a senha com "senha_errada"
 *   And clica no botão "Entrar"
 *   Then a mensagem de erro "Usuário ou senha inválidos." deve ser exibida
 */

describe('Login no sistema', () => {
  beforeEach(() => {
    cy.visitarLogin()
  })

  it('Login bem-sucedido', () => {
    cy.fazerLogin('usuario_teste', 'senha123')
    cy.verificarRedirecionamento('Painel de Controle')
  })

  it('Login com credenciais inválidas', () => {
    cy.fazerLogin('usuario_invalido', 'senha_errada')
    cy.verificarMensagemErro('Usuário ou senha inválidos.')
  })
})
