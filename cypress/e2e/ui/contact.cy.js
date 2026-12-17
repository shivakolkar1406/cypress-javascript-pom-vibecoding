import ContactPage from '../../pages/ContactPage';

describe('UI: contact form', () => {
  beforeEach(() => {
    ContactPage.open();
  });

  it('submits a valid contact message', () => {
    ContactPage.fillForm({
      firstName: 'Cypress',
      lastName: 'Tester',
      email: 'cypress.ui@example.com',
      subject: 'customer-service',
      message: 'This automated message validates the contact form submission.'
    }).submit();

    ContactPage.elements.successAlert().filter(':visible').should('exist');
  });

  it('does not submit an empty form', () => {
    ContactPage.submit();
    ContactPage.elements.validationErrors().should('be.visible');
  });
});
