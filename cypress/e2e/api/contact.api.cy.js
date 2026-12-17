describe('API: contact messages', () => {
  it('accepts a valid contact message', () => {
    cy.fixture('contactMessage').then((message) => {
      cy.request({
        method: 'POST',
        url: `${Cypress.env('apiUrl')}/messages`,
        body: message
      }).then(({ status, body }) => {
        expect(status).to.eq(200);
        expect(body).to.include({
          name: message.name,
          email: message.email,
          subject: message.subject,
          message: message.message
        });
        expect(body.id).to.be.a('string').and.not.be.empty;
      });
    });
  });

  it('rejects a message without its required fields', () => {
    cy.request({
      method: 'POST',
      url: `${Cypress.env('apiUrl')}/messages`,
      body: {},
      failOnStatusCode: false
    }).its('status').should('be.within', 400, 499);
  });
});
