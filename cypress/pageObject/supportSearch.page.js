

class supportSearchPage{

  searchInput = '#search-input';
  results = '[class="w-full"]';
  firstTitle = '.mb-1';
  twitterBtn = 'a[href="https://x.com/telnyx"]';
  twitterTitle = 'title="Telnyx"';
  facebookBtn = 'a[href="https://www.facebook.com/Telnyx/"]';
  facebookTitle = '.html-h1';
  
 
  
  searchType() {
    cy.get(this.searchInput)
    .should('be.visible')
    .and('have.attr', 'placeholder', 'Search for articles...')
    .type('Telnyx{enter}')
  }

  firsResultClick() {
    cy.contains(this.results, 'Telnyx')
   .click()
  }

    titleAssert() {     
    cy.get(this.firstTitle)
    .should('be.visible')
    .and('contain', 'What is Telnyx?')
  }

  twitterLinkAssert() {
    cy.get(this.twitterTitle)
    .should('be.visible')
    .and('contain', 'Telnyx')
    cy.go('back')
  }
    facebookBtnClick() {     
    cy.get(this.facebookBtn)
    .should('have.attr', 'href', 'https://www.facebook.com/Telnyx/')
    .invoke('removeAttr', 'target')
    .click()
    cy.url().should('include', 'facebook.com')
  }
    facebookLinkAssert() {
    cy.get(this.facebookTitle)
    .should('be.visible')
    .and('contain', 'Telnyx')
    cy.go('back')
  }

  

}

export default new supportSearchPage();