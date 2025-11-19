describe('Animated Modern UI - Product Catalog', () => {
  beforeEach(() => { cy.visit('/'); });

  it('shows 5 products', () => {
    cy.get('[data-cy=product]').should('have.length', 5);
  });

  it('search filters products', () => {
    cy.get('[data-cy=search]').type('Wireless Mouse');
    cy.contains('Wireless Mouse').should('be.visible');
    cy.contains('Mechanical Keyboard').should('not.be.visible');
  });

  it('opens modal with correct details', () => {
    cy.contains('Wireless Mouse').click();
    cy.get('[data-cy=modal]').should('be.visible');
    cy.get('[data-cy=modal-name]').should('contain','Wireless Mouse');
    cy.get('[data-cy=modal-price]').should('contain','25');
  });

  it('closes modal', () => {
    cy.contains('Wireless Mouse').click();
    cy.get('[data-cy=close]').click();
    cy.get('[data-cy=modal]').should('not.exist');
  });
});
