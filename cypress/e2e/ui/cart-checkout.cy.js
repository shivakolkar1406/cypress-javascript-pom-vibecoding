import HomePage from '../../pages/HomePage';
import ProductPage from '../../pages/ProductPage';
import CartPage from '../../pages/CartPage';

describe('UI: cart and checkout', () => {
  it('adds an available product to the cart and opens checkout', () => {
    cy.request(`${Cypress.env('apiUrl')}/products?page=1`).then(({ body }) => {
      const availableProduct = body.data.find((product) => product.in_stock);
      expect(availableProduct, 'an in-stock product in the current collection').to.exist;

      ProductPage.open(availableProduct.id);
      ProductPage.elements.productHeading().should('be.visible');
      ProductPage.addCurrentProductToCart();
    });

    HomePage.elements.cartQuantity().should('be.visible');
    HomePage.openCart();
    cy.url().should('include', '/checkout');
    CartPage.elements.cartItems().should('have.length.greaterThan', 0);
    CartPage.elements.continueButton().should('be.visible');
  });
});
