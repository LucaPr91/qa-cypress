# QA E2E - Cypress

Projeto de testes automatizados E2E utilizando Cypress com suporte a BDD (Cucumber).

## Aplicacao de Teste

Este projeto foi desenvolvido para ser executado em conjunto com o [QA Demo App](https://github.com/LucaPr91/qa-demo-app), uma aplicacao de demonstracao que simula cenarios de e-commerce e gerenciamento de usuarios.

> **Nota:** Certifique-se de que o QA Demo App esteja rodando em `http://localhost:3000` antes de executar os testes.

## Estrutura do Projeto

```
cypress/
├── e2e/
│   ├── features/          # Cenarios BDD em Gherkin
│   │   ├── adicionar-produto.feature
│   │   └── remover-produto.feature
│   └── specs/             # Testes Cypress tradicionais
│       ├── cadastro-usuario.cy.js
│       ├── exclusao-tarefa.cy.js
│       ├── filtro-usuarios.cy.js
│       ├── login-usuario.cy.js
│       └── recuperar-senha.cy.js
└── support/
    ├── commands.js        # Custom Commands reutilizaveis
    ├── e2e.js             # Configuracao de suporte
    └── step_definitions/  # Step Definitions para BDD
        ├── adicionar-produto.steps.js
        └── remover-produto.steps.js
```

## Instalacao

```bash
npm install
```

## Execucao

Abrir Cypress em modo interativo:
```bash
npm run cypress:open
```

Executar testes em modo headless:
```bash
npm run cypress:run
```

## Tecnologias

- **Cypress** - Framework de testes E2E
- **Cucumber** - BDD com Gherkin
- **Custom Commands** - Comandos reutilizaveis para acoes comuns

## Cenarios de Teste

### Specs (Cypress Puro)
- Login de usuario
- Cadastro de usuario
- Recuperacao de senha
- Filtro de usuarios
- Exclusao de tarefas

### Features (BDD)
- Adicionar produto ao carrinho
- Remover produto do carrinho
