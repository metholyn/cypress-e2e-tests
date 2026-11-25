describe('Task 1: Math captcha automation', function () {
  function calc(x) {
    return Math.log(Math.abs(12 * Math.sin(Number(x)))).toString();
  }

  it('should solve math function, select robot options and submit', function () {
    cy.visit('https://suninjuly.github.io/math.html');

    cy.get('#input_value')
      .invoke('text')
      .then((text) => {
        const x = text.trim();
        const answer = calc(x);
        cy.get('#answer').type(answer);
      });

    cy.get('#robotCheckbox').check();
    cy.get('#robotsRule').check();

    cy.on('window:alert', (alertText) => {
      expect(alertText).to.include('Congrats, you\'ve passed the task!');
    });

    cy.get('button[type="submit"]').click();
  });
});
