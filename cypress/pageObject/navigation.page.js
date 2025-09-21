class NavigationPage{

  logo = '[src="/dotcom-web/_next/static/media/telnyx-logo-with-text-black.9c4dcbf2.svg"]';
  products = '#radix-_R_2n9divb_';
  productsTitles = '[class="p-md header-md:p-xl"]';
  solutions = '#radix-_R_4n9divb_';
  solutionsTitle = '.col-span-2 .typography-heading2-category';
  financeLink = '[role="menuitem"] a[href="/solutions/finance"]';
  financeAssert = '.c-iOVFXp .c-PJLV';
  pricing = '#main-menu-content a[href="/pricing"]';
  pricingAssert = '[class="c-PJLV c-PJLV-kmbBBS-dark-true c-PJLV-ghYBfS-lead-true"]';
  whyTenlyx = '[id="radix-:R256jm:"]';
  ourNetwork = '[role="menuitem"] a[href="/our-network"]';
  ourNetworkAssert = '[class="c-PJLV c-fGbiyG c-PJLV-kmbBBS-dark-true c-eVOnXD"]';
  resources = '[id="radix-:R2l6jm:"]';
  resourceCenter = '[role="menuitem"] a[href="/resources"]';
  resourceCenterAssert = '[class="c-buvHyO c-buvHyO-igqImUW-css"] [class="c-PJLV c-fKwEGa c-PJLV-kmbBBS-dark-true"]';
  developers = 'button[id="radix-:R356jm:"]';
  devDocs = '[role="menuitem"] a[href="https://developers.telnyx.com"]';
  integrations = '[role="menuitem"] a[href="https://marketplace.telnyx.com"]';
  
  logoCheck() {
    cy.get(this.logo)
    .should('be.visible');
  }

  productsClick() {
    cy.get(this.products)
    cy.contains('Products')
    .should('be.visible')
    .click();
  }

  checkProductsTitles() {
    cy.get(this.productsTitles)
    .should('be.visible')
    .and('contain', 'Communication')
    .and('contain', 'Compute')
    .and('contain', 'Networking');
  }

  solutionsClick() {
    cy.get(this.solutions)
    cy.contains('Solutions')
    .should('be.visible')
    .click();
  }
  checkSolutionsTitle() {
    cy.get(this.solutionsTitle)
    .should('be.visible')
    .and('contain', 'For Industries');
  }

  checkFinanseLink() {
    cy.get(this.financeLink)
    .should('be.visible')
    .and('contain', 'Finance')
    .click();
  }
    assertFinanceText() {
    cy.get(this.financeAssert)
    .should('be.visible')
    .and('contain', 'Automate financial conversations with AI');
   
  }
    pricingClick() {
    cy.get(this.pricing)
    .click()
    .should('be.visible')
  }

  pricingAssert() {
    cy.get(this.pricingAssert)
    .should('be.visible')
    .and('contain', 'Flexible, transparent pricing with discounts as you scale.');
  }

    whyTenlyxClick() {
    cy.get(this.whyTenlyx)
    cy.contains('Why Telnyx')
    .should('be.visible')
    .click();
  }
    ourNetworkClick() {
    cy.get(this.ourNetwork)
    .should('be.visible')   
    .click();
  }

  ourNetworkAssertion() {
    cy.get(this.ourNetworkAssert)
    .should('be.visible')
    .and('contain', 'Our private, global network');
  }
  
    resourcesClick() {
    cy.get(this.resources)
    cy.contains('Resources')
    .should('be.visible')
    .click();
  }

  resourceCenterClick() {
    cy.get(this.resourceCenter)
    .should('be.visible')
    .click();
  }

    resourceCenterAssertion() {
    cy.get(this.resourceCenterAssert)
    .should('be.visible')
    .and('contain', 'Browse all articles, guides, and news');
  }
    
    developersClick() {
    cy.get(this.developers)
    cy.contains('Developers')
    .should('be.visible')
    .click();
  }
    devDocsAssert() {
    cy.get(this.devDocs)
    .should('be.visible')  
    .and('contain', 'Dev Docs');
  }
    integrationsAssert() {    
    cy.get(this.integrations)
    .should('be.visible')
    .and('contain', 'Integrations');
  }
 
  


  

}

export default new NavigationPage();