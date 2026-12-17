class BasePage {
  visit(path) {
    cy.visit(path);
    return this;
  }

  getByTestId(testId) {
    return cy.get(`[data-test="${testId}"]`);
  }
}

export default BasePage;
