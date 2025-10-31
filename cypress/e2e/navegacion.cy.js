describe('Navegación y validación de contenido', () => {
  it('Debe navegar y validar productos', () => {
    cy.visit('https://www.saucedemo.com/')
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    cy.get('.inventory_item').should('have.length.at.least', 1)
    cy.get('.inventory_item_name').first().click()

    cy.get('.inventory_details_name').should('be.visible')
  })
})
