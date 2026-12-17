import BasePage from './BasePage';

class LoginPage extends BasePage {
  elements = {
    email: () => this.getByTestId('email'),
    password: () => this.getByTestId('password'),
    submit: () => this.getByTestId('login-submit'),
    error: () => cy.contains('Invalid email or password')
  };

  open() {
    return this.visit('/auth/login');
  }

  login(email, password) {
    this.elements.email().clear().type(email);
    this.elements.password().clear().type(password, { log: false });
    this.elements.submit().click();
    return this;
  }
}

export default new LoginPage();
