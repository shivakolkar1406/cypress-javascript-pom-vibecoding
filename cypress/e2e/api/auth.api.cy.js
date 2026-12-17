describe('API: authentication', () => {
  const apiUrl = Cypress.env('apiUrl');

  it('returns a bearer token for valid customer credentials', () => {
    cy.request('POST', `${apiUrl}/users/login`, {
      email: Cypress.env('customerEmail'),
      password: Cypress.env('password')
    }).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.access_token).to.be.a('string').and.not.be.empty;
      expect(body.token_type.toLowerCase()).to.eq('bearer');
    });
  });

  it('rejects invalid credentials', () => {
    cy.fixture('users').then(({ invalidUser }) => {
      cy.request({
        method: 'POST',
        url: `${apiUrl}/users/login`,
        body: invalidUser,
        failOnStatusCode: false
      }).its('status').should('eq', 401);
    });
  });

  it('accepts a bearer token for the current-user endpoint', () => {
    cy.loginAPI('customer').then((token) => {
      cy.request({
        method: 'GET',
        url: `${apiUrl}/users/me`,
        headers: { Authorization: `Bearer ${token}` }
      }).then(({ status, body }) => {
        expect(status).to.eq(200);
        expect(body).to.have.property('email', Cypress.env('customerEmail'));
      });
    });
  });
});
