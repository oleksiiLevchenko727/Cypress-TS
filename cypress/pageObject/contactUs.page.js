import { faker } from '@faker-js/faker'

class ContactUsPage{
  
  contactUsBtn = 'a[href="https://telnyx.com/contact-us"]';
  helpBtn = '#Reason_for_Contact__c';
  firstName = '#FirstName';
  lastName = '#LastName';
  emailField = '#Email';
  countryCode = '#Phone_Number_Extension__c';
  phoneNumber = '#Phone_Number_Base__c';
  companyWebsite = '#Website';
  describeRequest = '#Form_Additional_Information__c';
  howDidYouHear = '#How_did_you_hear_about_Telnyx_Open__c';
  buttonSubmit = 'button[type="submit"]';
  successMsg = '[class="c-PJLV"]';
 
  
  contactUsClick() {
    cy.get(this.contactUsBtn)
    // .should('be.visible')
    .first()
    .click()
    
  }
  kindOfHelpClick() {
    cy.get(this.helpBtn)
    .select('Support');
  }

  
  fillFirstName() {
    cy.get(this.firstName)
    .type(faker.person.firstName());
  }

  fillLastName() {
    cy.get(this.lastName)
    .type(faker.person.lastName());
  }

  fillEmail() {
    cy.get(this.emailField)
    .type(faker.internet.email());
  }

  fillCountryCode() {
    cy.get(this.countryCode)
    .select('Ukraine (+380)');
    }
    
  fillPhoneNumber() {
    cy.get(this.phoneNumber)
    .should('be.visible')
    .type(faker.number.int({ min: 960000000, max: 969999999 }));
    }

  fillCompanyWebsite() {
    cy.get(this.companyWebsite)
    .should('be.visible')
    .type(faker.internet.url());
  }

  fillDescribeRequest() {
    cy.get(this.describeRequest)
    .should('be.visible')
    .type(faker.lorem.sentence());
  }

  fillHowDidYouHear() {
    cy.get(this.howDidYouHear)
    .should('be.visible')
    .type(faker.lorem.sentence());
  }
  buttonSubmitClick() {
    cy.get(this.buttonSubmit)
    .should('be.visible')
    .click();
  }
    

  successMessageCheck() {
    cy.get(this.successMsg)
    .should('be.visible')
    .and('contain', 'Thank you');
  }

}

export default new ContactUsPage();