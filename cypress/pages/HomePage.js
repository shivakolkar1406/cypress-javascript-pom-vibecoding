import BasePage from './BasePage';

class HomePage extends BasePage {
  elements = {
    homeLink: () => this.getByTestId('nav-home'),
    signInLink: () => this.getByTestId('nav-sign-in'),
    contactLink: () => this.getByTestId('nav-contact'),
    cartLink: () => this.getByTestId('nav-cart'),
    cartQuantity: () => this.getByTestId('cart-quantity'),
    categoryMenu: () => this.getByTestId('nav-categories'),
    sortSelect: () => cy.get('select').first(),
    productLinks: () => cy.get('a[href^="/product/"]')
  };

  open() {
    return this.visit('/');
  }

  openSignIn() {
    this.elements.signInLink().click();
    return this;
  }

  openContact() {
    this.elements.contactLink().click();
    return this;
  }

  openCart() {
    this.elements.cartLink().click();
    return this;
  }
}

export default new HomePage();
