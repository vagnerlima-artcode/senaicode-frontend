describe('Primeiro Teste', () => {
  
  it('Teste', ()=>{

    expect(true).to.equal(true)

  })

  it('Teste 02', ()=>{
    // 
  })

  it('Encontre Texto "type"', () => {
    //01 Visitar um Link
    cy.visit('https://example.cypress.io')
    //Encontrar um texto e clicar
    cy.contains('type').click()
    //Afirmar s
    cy.url().should('include', 'commands/actions')

    //Pega um input atraves da classe e digita o email
    cy.get('.action-email').type('email@email.com')

    cy.get('.action-email').should('have.value','email@email.com')


  })

})