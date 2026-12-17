describe('API: catalogue data', () => {
  const apiUrl = Cypress.env('apiUrl');

  it('returns categories with identifiers and names', () => {
    cy.request(`${apiUrl}/categories`).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body).to.be.an('array');

      if (body.length > 0) {
        expect(body[0]).to.include.all.keys('id', 'name');
      }
    });
  });

  it('returns the nested category tree', () => {
    cy.request(`${apiUrl}/categories/tree`).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body).to.be.an('array');

      if (body.length > 0) {
        expect(body[0]).to.include.all.keys('id', 'name', 'sub_categories');
        expect(body[0].sub_categories).to.be.an('array');
      }
    });
  });

  it('returns brands with identifiers and names', () => {
    cy.request(`${apiUrl}/brands`).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body).to.be.an('array');

      if (body.length > 0) {
        expect(body[0]).to.include.all.keys('id', 'name');
      }
    });
  });
});
