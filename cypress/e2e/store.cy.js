describe('Task 2: Demo OpenCart Store E2E', function () {
  const baseUrl = 'https://demo.opencart.cn/index.php';

  it('should navigate across main store pages and categories', function () {
    cy.visit(`${baseUrl}?route=common/home&language=en-gb`);
    cy.get('#logo').should('be.visible');

    const categories = [
      { route: 'product/category&language=en-gb&path=20', title: 'Desktops' },
      { route: 'product/category&language=en-gb&path=18', title: 'Laptops & Notebooks' },
      { route: 'product/category&language=en-gb&path=57', title: 'Tablets' },
      { route: 'product/category&language=en-gb&path=24', title: 'Phones & PDAs' },
      { route: 'product/category&language=en-gb&path=33', title: 'Cameras' }
    ];

    categories.forEach((cat) => {
      cy.visit(`${baseUrl}?route=${cat.route}`);
      cy.get('h2').should('contain', cat.title);
    });
  });

  it('should register a new user account', function () {
    const uniqueEmail = `mark.test.${Date.now()}@example.com`;

    cy.visit(`${baseUrl}?route=account/register&language=en-gb`);

    cy.get('#input-firstname').type('Mark');
    cy.get('#input-lastname').type('Pereverzov');
    cy.get('#input-email').type(uniqueEmail);
    cy.get('#input-password').type('TestPass123!');

    cy.get('input[name="agree"]').check();
    cy.get('#form-register button[type="submit"]').click();

    cy.url().should('include', 'route=account/success');
    cy.contains('Your Account Has Been Created!').should('be.visible');
  });

  it('should search store and switch currency via header dropdown', function () {
    cy.visit(`${baseUrl}?route=common/home&language=en-gb`);

    // Check search functionality
    cy.get('#search input[name="search"]').type('MacBook');
    cy.get('#search button').click();
    cy.url().should('include', 'route=product/search');
    cy.get('#input-search').should('have.value', 'MacBook');

    // Switch currency to Euro
    cy.get('#form-currency .dropdown-toggle').click();
    cy.contains('#form-currency .dropdown-item', 'Euro').click();
    cy.get('#header-cart').should('contain', '€');
  });
});
