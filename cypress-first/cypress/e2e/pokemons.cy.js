describe('Buing an avatar for trainer from authorisation', function () {

    it('Buy an avatar', function () {
         //open the website
         cy.intercept('GET', '/**').as('http-request');
         cy.visit('https://pokemonbattle.ru/');
         cy.wait('@http-request');

         //authorisation
         cy.get('#k_email').should('be.visible');
         cy.get('#k_password').should('be.visible');
         cy.get('.MuiButton-root').should('be.visible');
         cy.get('#k_email').click().type('USER_LOGIN');
         cy.get('#k_password').click().type('USER_PASSWORD');

         //to login
         cy.intercept('GET', '/**').as('http-request');
         cy.get('.MuiButton-root').click();
         cy.wait('@http-request');

         //open trainer's page
         cy.intercept('GET', '/**').as('http-request');
         cy.get('.header_card_trainer').should('be.visible').click();
         cy.wait('@http-request');

         //open shopping page
         cy.get('[data-qa="shop"]').should('be.visible').click();

         //get an available card
         cy.get('.shop__list > li.shop__item.available').find('button:not([disabled])').first().click();

         //payment
         cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').click()
           .type('4111111111111111');
         cy.get(':nth-child(1) > .style_1_base_input').click().type('10/25');
         cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').click()
           .type('125');
         cy.get('.payment_form_card_form_input_last > .style_1_base_input').click()
           .type('german dolnikov');
         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();

         //write the code from SMS
         cy.get('.style_1_base_input').click().type('56456');

         cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();

         cy.get('.payment_status_top_title').contains('Покупка прошла успешно');

     })
 }) 