
describe('Teste Portal SENAI Bahia - HEADER', () => {

  beforeEach(() => {
    // Evita que erros de scripts externos (VLibras, Analytics, etc.) parem o teste
    Cypress.on('uncaught:exception', () => false)
    // Garante resolução Desktop
    cy.viewport(1366, 768)
    cy.visit('/')
    cy.get('#pum-742 .pum-close').click({ force: true })

  })

  it('Fechar Pop-up', () => {
    cy.get('#pum-742 .pum-close').click({ force: true })
  })


  it('Deve exibir a marca do SENAI Bahia no cabeçalho', () => {
    cy.get('.marca:visible > a').should('be.visible').click()
    // cy.url().should('include', '/cursos-tecnicos')
    // Verifica a URL exata
    cy.url().should('eq', 'https://www.senaibahia.com.br/')
  })

  it('Testar o MENU', () => {
    cy.get('.abre-submenu-cursos').click({ force: true })
    cy.wait(1000)
    cy.get('.abre-submenu-aluno').click({ force: true })
    cy.wait(1000)
    cy.get('.abre-submenu-empresas').click({ force: true })
    cy.wait(1000)
    cy.get('.abre-submenu-osenai').click({ force: true })
    cy.wait(1000)
    cy.get('.abre-submenu-atendimento').click({ force: true })
  })

  it('Testar Campo de Busca', () => {
    cy.get('#pum-742 .pum-close').click({ force: true })

    cy.get('#site-search').click()
  })










})