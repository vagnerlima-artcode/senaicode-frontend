import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// --- Passos Compartilhados ---
Given("que acesso a página inicial do Cypress", () => {
  cy.visit("https://example.cypress.io");
});

When("clico na opção {string}", (textoLink) => {
  cy.contains("a:visible", textoLink).click();
});

// --- Cenário 1: Formulário ---
When("digito o e-mail {string}", (email) => {
  cy.get(".action-email").type(email);
});

Then("o campo de e-mail deve conter o valor {string}", (emailEsperado) => {
  cy.get(".action-email").should("have.value", emailEsperado);
});

// --- Cenário 2: Botão ---
When("clico no botão com id {string}", (idBotao) => {
  cy.get(`#${idBotao}`).click();
});

Then("o botão deve exibir o texto {string}", (textoEsperado) => {
  cy.get("#query-btn").should("contain", textoEsperado);
});

// --- Cenário 3: Checkbox ---
When("acesso o caminho {string}", (caminho) => {
  cy.visit(`https://example.cypress.io${caminho}`);
});

When("desço a tela até a seção de checkboxes {string}", (seletor) => {
  cy.get(seletor).scrollIntoView({ duration: 1000 });
});

When("marco o checkbox com valor {string}", (valorCheckbox) => {
  cy.get(`.action-checkboxes [value="${valorCheckbox}"]`).check();
});

Then("o checkbox com valor {string} deve estar marcado", (valorCheckbox) => {
  cy.get(`.action-checkboxes [value="${valorCheckbox}"]`).should("be.checked");
});

When("desmarco o checkbox com valor {string}", (valorCheckbox) => {
  cy.get(`.action-checkboxes [value="${valorCheckbox}"]`).uncheck();
});

Then("o checkbox com valor {string} deve estar desmarcado", (valorCheckbox) => {
  cy.get(`.action-checkboxes [value="${valorCheckbox}"]`).should("not.be.checked");
});


// --- Cenário 4: Select ---
When("acesso o caminho {string}", (caminho) => {
  cy.visit(`https://example.cypress.io${caminho}`);
});

When("desço a tela até a seção de Select {string}", (seletor) => {
  cy.get(seletor).scrollIntoView({ duration: 1000 });
});

When("verifico não deve ter opção para selecionar {string}", (caminho) => {
  cy.get('.action-select').should('have.value', '--Select a fruit--')
});

