import BasePage from './BasePage';

class ContactPage extends BasePage {
  elements = {
    firstName: () => this.getByTestId('first-name'),
    lastName: () => this.getByTestId('last-name'),
    email: () => this.getByTestId('email'),
    subject: () => this.getByTestId('subject'),
    message: () => this.getByTestId('message'),
    submit: () => this.getByTestId('contact-submit'),
    successAlert: () => cy.get('[role="alert"], .alert-success'),
    validationErrors: () => cy.contains('First name is required')
  };

  open() {
    return this.visit('/contact');
  }

  fillForm({ firstName, lastName, email, subject, message }) {
    this.elements.firstName().clear().type(firstName);
    this.elements.lastName().clear().type(lastName);
    this.elements.email().clear().type(email);
    this.elements.subject().select(subject);
    this.elements.message().clear().type(message);
    return this;
  }

  submit() {
    this.elements.submit().click();
    return this;
  }
}

export default new ContactPage();
