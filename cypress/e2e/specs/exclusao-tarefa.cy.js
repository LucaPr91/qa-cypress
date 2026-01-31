/**
 * Scenario: Exclusão de tarefa
 * Given que o usuário está na tela de tarefas
 * When ele clica no botão "Excluir" de uma tarefa
 * Then a tarefa deve ser removida da lista
 * And o sistema deve exibir a mensagem "Tarefa excluída"
 */

describe('Exclusão de tarefa', () => {
  it('Deve excluir uma tarefa da lista', () => {
    cy.visit('/tarefas')

    cy.contains('Excluir').click()

    cy.contains('Tarefa excluída')
  })
})
