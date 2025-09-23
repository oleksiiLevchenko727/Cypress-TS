import LoginPage from '../pageObject/login.page'
import ShopPage from '../pageObject/shop.page'
import SignUpPage from '../pageObject/signUp.page'
import ContactUsPage from '../pageObject/contactUs.page'
import NavigationPage from '../pageObject/navigation.page'
import SupportSearchPage from '../pageObject/supportSearch.page'

beforeEach(() => {
  cy.viewport(1920, 1080)
})

describe('Test cases for telnyx.com', () => {
  it('[TC-001] Fill credentials for Log In',  () => {
    
    cy.visit(Cypress.env('portalUrl'))
     cy.fixture('credentials').then((cred) => {
      LoginPage.fillEmail(cred.user.email)
      LoginPage.fillPassword(cred.user.password)
    })
  })

  it('[TC-002]Fill invalid email for Log In',  () => {
    
    cy.visit(Cypress.env('portalUrl'))
     cy.fixture('credentials').then((cred) => {
      LoginPage.fillInvalidEmail()
      LoginPage.fillPassword(cred.user.password)
      LoginPage.assertErrorMessage()
    })
  })

  it.only('[TC-003]Fill invalid password for Log In',  () => {
    
    cy.visit(Cypress.env('portalUrl'))
     cy.fixture('credentials').then((cred) => {
      LoginPage.fillEmail(cred.user.email)
      LoginPage.fillInvalidPassword()
      // LoginPage.loginBtnClick()
      // LoginPage.assertErrorPassword()
    })
  })

  it('[TC-004] Should reset password by using email',  () => {

     cy.visit(Cypress.env('portalUrl'))
     LoginPage.forgotPasswordClick()
     cy.fixture('credentials').then((cred) => {
      LoginPage.fillEmail(cred.user.email)
      })
      LoginPage.resetPasswordClick()
      LoginPage.assertResetSuccess()
  })

  it('[TC-005] Should buy Telnyx Classic',  () => {

     cy.visit(Cypress.env('shopUrl'))
     ShopPage.shopClick()
     ShopPage.countryBtnClick()
     ShopPage.ukraineBtnClick()
     ShopPage.hatClick()
     ShopPage.addToCartBtnClick()
     ShopPage.checkOutBtnClick()
     ShopPage.fillRandomEmail()
     ShopPage.countryRegionCheck()
     ShopPage.fillFirstName()
     ShopPage.fillLastName()
     ShopPage.fillAddress()
     ShopPage.fillApartment()
     ShopPage.fillCity()
     ShopPage.fillPostalCode()
     ShopPage.fillPhoneNumber()
     ShopPage.showPaybtnClick()
     ShopPage.submitBtnClick()    
  })

  it('[TC-006] Should create a personal account', { retries: 5 },  () => {
    cy.visit('/')
     SignUpPage.signUpBtnClick()
     SignUpPage.createAccountTitleCheck()
     SignUpPage.fillEmail()
     SignUpPage.fillFirstName()
     SignUpPage.fillLastName()
     SignUpPage.fillPassword()
     SignUpPage.agreeCheckBoxClick()
     SignUpPage.signUpClick()
     SignUpPage.successMessageCheck()   
  })

  it('[TC-007] Should create a personal account with invalid email',  () => {
    cy.visit('/')
     SignUpPage.signUpBtnClick()
     SignUpPage.createAccountTitleCheck()
     SignUpPage.fillInvalidEmail()
     SignUpPage.fillFirstName()
     SignUpPage.fillLastName()
     SignUpPage.fillPassword()
     SignUpPage.agreeCheckBoxClick()
     SignUpPage.signUpClick()
     SignUpPage.assertInvalidEmail()   
  })

it('[TC-008] Should check the contact us functionality',  () => {
    cy.visit('/')
     ContactUsPage.contactUsClick()
     ContactUsPage.kindOfHelpClick()
     ContactUsPage.fillFirstName()  
     ContactUsPage.fillLastName() 
     ContactUsPage.fillEmail()   
     ContactUsPage.fillCountryCode()
     ContactUsPage.fillPhoneNumber()
     ContactUsPage.fillCompanyWebsite()  
     ContactUsPage.fillDescribeRequest()  
     ContactUsPage.fillHowDidYouHear()  
     ContactUsPage.buttonSubmitClick()
     ContactUsPage.successMessageCheck()
  })

  it('[TC-009] Should check the navigation header',  () => {
    cy.visit('/')
     NavigationPage.logoCheck()
     NavigationPage.productsClick()
     NavigationPage.checkProductsTitles()
     NavigationPage.solutionsClick()
     NavigationPage.checkSolutionsTitle()
     NavigationPage.checkFinanseLink()
     NavigationPage.assertFinanceText()
     NavigationPage.pricingClick()
     NavigationPage.whyTenlyxClick()
     NavigationPage.ourNetworkClick()
     NavigationPage.ourNetworkAssertion()
     NavigationPage.resourcesClick()
     NavigationPage.resourceCenterClick()
     NavigationPage.resourceCenterAssertion()
     NavigationPage.developersClick()
     NavigationPage.devDocsAssert()
     NavigationPage.integrationsAssert()
  })

  it('[TC-010] Should check how works search engine',  () => {
    cy.visit(Cypress.env('supportUrl'))
     SupportSearchPage.searchType()
     SupportSearchPage.firsResultClick()
     SupportSearchPage.titleAssert()
  })
})