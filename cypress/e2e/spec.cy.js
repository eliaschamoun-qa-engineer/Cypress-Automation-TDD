describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
  })
});

it('acksession', function() {
  cy.eyesOpen({
    appName: 'acksession',
    testName: Cypress.currentTest.title,
  });
  cy.visit('https://acksession.com');
  cy.eyesCheckWindow('acksession page');
  cy.eyesClose();
});