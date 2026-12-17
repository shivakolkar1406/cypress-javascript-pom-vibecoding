import HomePage from '../../pages/HomePage';
import ProductPage from '../../pages/ProductPage';

describe('UI: catalogue', () => {
  it('shows the catalogue shell and category navigation', () => {
    HomePage.open();
    cy.get('h1').should('be.visible');
    HomePage.elements.categoryMenu().should('be.visible');
    HomePage.elements.sortSelect().should('be.visible');
  });

  it('opens a product detail page using current catalogue data', () => {
    cy.request(`${Cypress.env('apiUrl')}/products?page=1`).then(({ body }) => {
      expect(body.data).to.be.an('array').and.not.be.empty;
      ProductPage.open(body.data[0].id);
      ProductPage.elements.productHeading().should('be.visible').and('not.be.empty');
      ProductPage.elements.addToCart().should('be.visible');
    });
  });
});
