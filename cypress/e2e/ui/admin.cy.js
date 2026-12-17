import LoginPage from '../../pages/LoginPage';
import AdminPage from '../../pages/AdminPage';

describe('UI: admin access', () => {
  it('shows admin navigation after an administrator signs in', () => {
    const email = Cypress.env('adminEmail');
    const password = Cypress.env('password');

    expect(email, 'admin email configured').to.be.a('string').and.not.be.empty;
    expect(password, 'password configured').to.be.a('string').and.not.be.empty;

    LoginPage.open().login(email, password);
    cy.url().should('include', '/admin');

    AdminPage.openUserMenu();
    AdminPage.elements.dashboardLink().should('be.visible');
    AdminPage.elements.productsLink().should('be.visible');
    AdminPage.elements.categoriesLink().should('be.visible');
    AdminPage.elements.messagesLink().should('be.visible');
  });
});
