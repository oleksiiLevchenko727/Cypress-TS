import { faker } from '@faker-js/faker'
class LoginPage{

  emailField = 'input[name="email"]';
  passwordField = 'input[name="password"]';
  loginButton = 'form[data-hide-required="true"] [role="button"]';
  forgotPasswordLink = 'a[href="https://portal.telnyx.com/#/login/password-reset"]';
  resetEmailField = '[placeholder="Enter email"]';
  resetPasswordBtn = 'button[type="submit"]';
  successMessage = 'div[class="MuiBox-root frontend-customer-portal-1qm1lh"]';
  errorMessage = '.MuiFormHelperText-root';
  errorPassword = ''
  
  fillEmail(email) {
    cy.get(this.emailField).type(email);
  }

  fillInvalidEmail() {
    cy.get(this.emailField)
    .type('invalidEmail');
  }

  fillPassword(password) {
    cy.get(this.passwordField)
    .type(password);
  }

  fillInvalidPassword(){
    cy.get(this.passwordField)
    .type(faker.internet.password())
  }

  loginBtnClick() {
    cy.get(this.loginButton)
    .should('be.visible')
    .click();
  }

  forgotPasswordClick() {
    cy.get(this.forgotPasswordLink)
    .should('be.visible')
    .click();
  }

  resetPasswordClick() {
    cy.get(this.resetPasswordBtn)
    .should('be.visible')
    .click();
  }

  assertResetSuccess() {
    cy.get(this.successMessage)
    .should('be.visible')
    .and('contain', 'We have accepted your password reset request');
  }

  assertErrorMessage() {
    cy.get(this.errorMessage)
    .should('be.visible')
      .and('contain', 'enter a valid email address');
  }

  assertErrorPassword() {
    cy.get(this.errorPassword)
    .should('be.visible')
    .and('contain', 'That email and password combination is not valid')
  }

}

export default new LoginPage();