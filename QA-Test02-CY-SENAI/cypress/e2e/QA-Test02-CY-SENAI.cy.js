//QA VAGNER SANTOS LIMA 15.12.26

describe('Teste Portal SENAI Bahia - HEADER', () => {

  beforeEach(() => {
    // Evita que erros de scripts externos (VLibras, Analytics, etc.) parem o teste
    Cypress.on('uncaught:exception', () => false)
    // Garante resolução Desktop
    cy.viewport(1366, 768)
    cy.visit('/')
    cy.wait(500)
    cy.get('#pum-742 .pum-close').should('be.visible').click({ force: true })
  });

  it('Deve exibir a marca do SENAI Bahia no cabeçalho', () => {
    cy.get('.marca:visible > a').should('be.visible').click()
    // cy.url().should('include', '/cursos-tecnicos')
    // Verifica a URL exata
    cy.url().should('eq', 'https://www.senaibahia.com.br/')
  });

  it('Abrir e Fechar Menu', () => {
    cy.get('.fechar-menu').first().click({ force: true })
    cy.wait(500)
    cy.get('.fechar-menu').first().click({ force: true })
    cy.wait(500)
  });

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
  });

  it('Testar Campo de Busca', () => {
    cy.get('.abre-pesquisa').click()
    cy.wait(500)
    // cy.get('#pum-742 .pum-close').click({ force: true })
    cy.get('.abre-pesquisa').click()
    
    cy.get('#site-search').type('Senai{enter}')
  });

  it('Barra Utilitaria', () => {
    cy.scrollTo(0, 500)
    cy.wait(2000)
    cy.contains('Sistema FIEB').should('be.visible').click({ force: true })
    cy.contains('Portais').should('be.visible').click({ force: true })
    cy.contains('Acessibilidade').should('be.visible').click({ force: true })
  });
})

// Banner

describe('Teste Portal SENAI Bahia - BANNER', () => {
  beforeEach(() => {
    // Evita que erros de scripts externos (VLibras, Analytics, etc.) parem o teste
    Cypress.on('uncaught:exception', () => false)
    // Garante resolução Desktop
    cy.viewport(1366, 768)
    cy.visit('/')
    cy.wait(500)
    cy.get('#pum-742 .pum-close').should('be.visible').click({ force: true })
  });

  it('Check Titulo Banner', () => {
    cy.contains('A educação profissional').should('be.visible')
  });

  it('Check Sub Titulo', () => {
    cy.contains('Se capacite, transforme a sua história e construa o futuro da indústria com a gente.').should('be.visible')
  });

  it('Check Botão', () => {
    cy.contains('Encontrar cursos').should('be.visible').click()
  });
 
})


describe('Sessão Descubra',()=>{
  it('Novo', function() {
    cy.get('a.marca-footer img').click();
    cy.get('a[title="Sobre o SENAI"]').click();
    cy.get('header.topo img').click();
    cy.get('div:nth-child(2) > ul > li:nth-child(2) > a').click();
    cy.get('a[title="Notícias"]').click();
    cy.get('a[href="https://www.senaibahia.com.br/politica-de-privacidade/"]').click();
  });

  it('Unidades', function() {
    cy.get('a.abre-submenu-atendimento').click();
    cy.get('div.submenu-atendimento span small').click();
    cy.get('#pu-unit-list button.active').click();
    cy.get('#pu-unit-list button:nth-child(2) span').click();
    cy.get('#pu-unit-list button:nth-child(3) span').click();
    cy.get('#pu-unit-list button:nth-child(4)').click();
    cy.get('#pu-unit-list button:nth-child(5) span').click();
    cy.get('#pu-unit-list button:nth-child(6) span').click();
    cy.get('#pu-unit-list button:nth-child(7) span').click();
    cy.get('#pu-unit-list button:nth-child(8) span').click();
    cy.get('#pu-unit-list button:nth-child(9) span').click();
    cy.get('#pu-unit-list button:nth-child(10) span').click();
    cy.get('#pu-unit-list button:nth-child(11)').click();
    cy.get('#pu-unit-list button:nth-child(12)').click();
    cy.get('#pu-unit-list button:nth-child(13) span').click();
    cy.get('#pu-unit-list button:nth-child(14)').click();
    cy.get('#pu-unit-list button:nth-child(15)').click();
    cy.get('#pu-unit-list button:nth-child(16) span').click();
    cy.get('#pu-unit-list button:nth-child(17) span').click();
    cy.get('#pu-unit-list button:nth-child(18)').click();
    cy.get('#pu-unit-list button:nth-child(19)').click();
  });
})