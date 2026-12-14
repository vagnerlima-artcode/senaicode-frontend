describe('Primeiro Teste', () => {
  
   it('Encontre Texto "type"', () => {
    //01 Visitar um Link
    cy.visit('/')
    //Encontrar um texto e clicar
    // cy.contains('type').click()
    //Afirmar s
    // cy.url().should('include', 'commands/actions')

    //Pega um input atraves da classe e digita o email
    // cy.get('.action-email').type('email@email.com')

   // cy.get('.action-email').should('have.value','email@email.com')
    // cy.contains('titulo').should('have.value','Flashcards de Estudo')

  })

})