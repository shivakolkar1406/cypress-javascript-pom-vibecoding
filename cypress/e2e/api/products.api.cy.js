describe('API: products', () => {
  const apiUrl = Cypress.env('apiUrl');

  it('returns a paginated product collection with product fields', () => {
    cy.request(`${apiUrl}/products?page=1`).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.data).to.be.an('array');
      expect(body).to.have.property('current_page');
      expect(body).to.have.property('last_page');
      expect(body).to.have.property('total');

      if (body.data.length > 0) {
        expect(body.data[0]).to.include.all.keys('id', 'name', 'price');
      }
    });
  });

  it('retrieves a product using an id from the live collection', () => {
    cy.request(`${apiUrl}/products?page=1`).then(({ body }) => {
      expect(body.data, 'current product collection').to.have.length.greaterThan(0);
      const product = body.data[0];

      cy.request(`${apiUrl}/products/${encodeURIComponent(product.id)}`).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body.id).to.eq(product.id);
        expect(response.body).to.have.property('name');
      });
    });
  });
});
