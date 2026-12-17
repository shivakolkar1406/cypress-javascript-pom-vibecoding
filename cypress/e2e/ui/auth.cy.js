import HomePage from '../../pages/HomePage';
import LoginPage from '../../pages/LoginPage';

describe('UI: authentication', () => {
  it('allows a customer to sign in', () => {
    const email = Cypress.env('customerEmail');
    const password = Cypress.env('password');

    expect(email, 'customer email configured').to.be.a('string').and.not.be.empty;
    expect(password, 'password configured').to.be.a('string').and.not.be.empty;

    HomePage.open().openSignIn();
    LoginPage.login(email, password);

    cy.url().should('include', '/account');
    HomePage.elements.signInLink().should('not.exist');
  });

  it('shows feedback when credentials are invalid', () => {
    cy.fixture('users').then(({ invalidUser }) => {
      LoginPage.open().login(invalidUser.email, invalidUser.password);
      LoginPage.elements.error().filter(':visible').should('exist');
    });
  });
});
