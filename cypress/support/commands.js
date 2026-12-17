Cypress.Commands.add('loginAPI', (role = 'customer') => {
  const emailKey = role === 'admin' ? 'adminEmail' : 'customerEmail';
  const email = Cypress.env(emailKey);
  const password = Cypress.env('password');
  const apiUrl = Cypress.env('apiUrl');

  if (!email || !password || !apiUrl) {
    throw new Error(`Missing Cypress environment configuration for ${role} API login`);
  }

  return cy.request('POST', `${apiUrl}/users/login`, { email, password })
    .its('body.access_token');
});
