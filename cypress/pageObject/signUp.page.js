import { faker } from '@faker-js/faker'

class SignUpPage{
  static SPECIAL_SYMBOL = '%';

  signUpBtn = '#main-menu [data-content="Sign up"]';
  createAccountTitle = 'h1[class="c-PJLV c-rMlRu c-frvnKx"]';
  emailField = '#email';
  firstName = '#first_name';
  lastName = '#last_name';
  password = '#password';
  agreeCheckBox = '#terms_and_conditions';
  signUpSubmission = '[data-content="SIGN UP"]';
  successMsg = '[class="c-PJLV"]';
  errorMsg = '[class="c-UUKrH c-UUKrH-kDyeyw-type-error"]';
 
  
  signUpBtnClick() {
    cy.get(this.signUpBtn)
    .click();
  }

  createAccountTitleCheck() {
    cy.get(this.createAccountTitle)
    .should('be.visible')
    .and('contain', 'Create a Telnyx account');
  }
  fillEmail() {
    cy.get(this.emailField)
    .type(faker.internet.email());
  }

  fillInvalidEmail() {
    cy.get(this.emailField)
    .type(faker.lorem.word());
  }

  fillFirstName() {
    cy.get(this.firstName)
    .type(faker.person.firstName());
  }

  fillLastName() {
    cy.get(this.lastName)
    .type(faker.person.lastName());
  }

  fillPassword() {
    cy.get(this.password)
    .type(faker.internet.password({length: 20, pattern: /[A-Za-z0-9-$]/})+"$");
  }

  agreeCheckBoxClick() {
    cy.get(this.agreeCheckBox)
    .should('be.visible')
    .click();
  }

  signUpClick() {
    cy.get(this.signUpSubmission)
    .should('be.visible')
    .click();
  }

  // assertInvalidEmail() {
  //   cy.get(this.emailField) //
  //   .should('be.visible')
  //     .and('contain', 'One last step');
  //   };

  successMessageCheck() {
    cy.get(this.successMsg)
    .should('contain', 'One last step');
  }

  assertInvalidEmail() {
  cy.get(this.errorMsg)
  .should('be.visible');

  cy.get(this.errorMsg)
  .invoke('text')
  .then((text) => {
    expect(
      text.includes('That email and password combination is not valid') ||
      text.includes('You cannot register using an email from this provider')
    ).to.be.true;
  });
}

}

export default new SignUpPage();