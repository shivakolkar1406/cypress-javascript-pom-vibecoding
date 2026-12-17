import BasePage from './BasePage';

class ProductPage extends BasePage {
  elements = {
    addToCart: () => this.getByTestId('add-to-cart'),
    productHeading: () => cy.get('h1')
  };

  open(productId) {
    return this.visit(`/product/${encodeURIComponent(productId)}`);
  }

  addCurrentProductToCart() {
    this.elements.addToCart().click();
    return this;
  }
}

export default new ProductPage();
