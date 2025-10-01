import * as main_page from "../locators/main_page.json";
import * as recovery_password_page from "../locators/recovery_password_page.json"
import * as result_page from "../locators/result_page.json"
import * as data from "../helpers/default_data.json"

describe('Authorisation check', function () {

    beforeEach('Start of test', function () {
         cy.visit('/');
         cy.get(main_page.email).should('be.visible');
         cy.get(main_page.password).should('be.visible');
         cy.get(main_page.login_button).should('be.visible');
         cy.get(main_page.fogot_pass_btn).should('be.visible');
         cy.get(main_page.fogot_pass_btn).should('have.css', 'color', 'rgb(0, 85, 152)');
    });

    afterEach('End of test', function () {
         cy.get(result_page.title).should('be.visible');
         cy.get(result_page.close).should('be.visible');
        });

    it('correct login and correct password', function () {
         cy.get(main_page.email).type(data.login);
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Авторизация прошла успешно');
     })

    it('forgot the password', function () {
         cy.get(main_page.fogot_pass_btn).click();
         cy.get(recovery_password_page.email).should('be.visible');
         cy.get(recovery_password_page.email).type(data.login);
         cy.get(recovery_password_page.send_button).should('be.visible');
         cy.get(recovery_password_page.send_button).click();
         cy.get(result_page.title).contains('Успешно отправили пароль на e-mail');
     })

    it('correct login and wrong password', function () {
         cy.get(main_page.email).type(data.login);
         cy.get(main_page.password).type('qa_one_love');
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Такого логина или пароля нет');
     })

    it('wrong login and correct password', function () {
         cy.get(main_page.email).type('german@dolnikov.com');
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Такого логина или пароля нет');
     })

    it('login without @', function () {
         cy.get(main_page.email).type('germandolnikov.com');
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Нужно исправить проблему валидации');
     })

    it('lowercasing letters in the login', function () {
         cy.get(main_page.email).type('GerMan@Dolnikov.ru');
         cy.get(main_page.password).type(data.password);
         cy.get(main_page.login_button).click();
         cy.get(result_page.title).contains('Авторизация прошла успешно');
     })


 }) 

