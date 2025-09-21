import { faker } from '@faker-js/faker'
class ShopPage {

  pageShop = '#HeaderMenu-shop';
  countryBtn = '.disclosure [type="button"]';
  ukraineBtn = '[data-value="UA"]';
  tenlyxClassicHat = '.card__heading.h5 a[href="/products/telnyx-classic-hat"]';
  addToCartBtn = 'button[type="submit"][name="add"]';
  checkOutBtn = 'button[name="checkout"]';
  emailField = '[placeholder="Email"]';
  countryRegion = '[name="countryCode"]';
  firstName = '[placeholder="First name"]';
  lastName = '[placeholder="Last name"]';
  address = '[placeholder="Address"]';
  apartment = '[placeholder="Apartment, suite, etc. (optional)"]';
  city = '[placeholder="City"]';
  postalCode = '[placeholder="Postal code"]';   
  phoneNumber = '[placeholder="Phone"]';
  shopPayBtn = '[type="radio"][aria-label="Shop Pay"]';
  submitBtn = 'button[type="submit"]';

  shopClick() {
    cy.get(this.pageShop)
    .should('be.visible')
    .and('contain', 'Shop')
    .click();
  }
  countryBtnClick() {
    cy.get(this.countryBtn)
    .should('be.visible')
    .and('contain', 'United States')
    .click();
  }
  ukraineBtnClick() {
    cy.get(this.ukraineBtn)
    .and('contain', 'Ukraine')
    .click({force: true});
  }

  hatClick() {
    cy.get(this.tenlyxClassicHat)
    .should('be.visible')
    .and('contain', 'Telnyx Classic Hat')
    .click();
  }

  addToCartBtnClick() {
    cy.get(this.addToCartBtn)
    .should('be.visible')
    .and('contain', 'Add to cart')
    .click();
  }

  checkOutBtnClick() {
    cy.get(this.checkOutBtn)
    .should('be.visible')
    .and('contain', 'Check out')
    .click();
  }

  fillRandomEmail() {
    cy.get(this.emailField)
    .type(faker.internet.email());
  }

  countryRegionCheck() {
    cy.get(this.countryRegion)
    .should('be.visible')
    .and('contain', 'Ukraine')
  }

  fillFirstName() {
    cy.get(this.firstName)
    .should('be.visible')
    .type(faker.person.firstName());
    
  }

  fillLastName() {
    cy.get(this.lastName)
    .should('be.visible')
    .type(faker.person.lastName());
  }

  fillAddress() {
    cy.get(this.address)
    .should('be.visible')
    .type(faker.location.streetAddress());
  }

  fillApartment() {
    cy.get(this.apartment)
    .should('be.visible')
    .type(faker.location.streetAddress());
  }

  fillCity() {
    cy.get(this.city)
    .should('be.visible')
    .type(faker.location.city());
  }

  fillPostalCode() {
    cy.get(this.postalCode)
    .should('be.visible')
    .type(faker.location.zipCode('#####'));
  }

  fillPhoneNumber() {
    cy.get(this.phoneNumber)
    .should('be.visible')
    .type(faker.number.int({ min: 380960000000, max: 380969999999 }));
  }

  showPaybtnClick() {
    cy.get(this.shopPayBtn)
    .should('be.visible')
    .click({force: true})
    .wait(2000);
  }

  submitBtnClick() {
    return cy.get(this.submitBtn)
    .first()
    .click();
  }

}

export default new ShopPage();