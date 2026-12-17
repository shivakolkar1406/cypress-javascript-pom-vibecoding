import BasePage from './BasePage';

class AdminPage extends BasePage {
  elements = {
    userMenu: () => this.getByTestId('nav-menu'),
    dashboardLink: () => this.getByTestId('nav-admin-dashboard'),
    productsLink: () => this.getByTestId('nav-admin-products'),
    categoriesLink: () => this.getByTestId('nav-admin-categories'),
    messagesLink: () => this.getByTestId('nav-admin-messages')
  };

  openDashboard() {
    return this.visit('/admin/dashboard');
  }

  openUserMenu() {
    this.elements.userMenu().click();
    return this;
  }
}

export default new AdminPage();
