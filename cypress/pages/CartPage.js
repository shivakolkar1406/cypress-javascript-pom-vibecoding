import BasePage from './BasePage';

class CartPage extends BasePage {
  elements = {
    continueButton: () => cy.contains('button', /proceed to checkout/i),
    cartItems: () => cy.get('table tbody tr')
  };

  open() {
    return this.visit('/checkout');
  }
}

export default new CartPage();
