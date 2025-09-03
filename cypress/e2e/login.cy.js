describe("Tela de login", () => {
    beforeEach(() => {
        cy.visit("https://www.hipertrofia.org/forum")
    })

    it("Login com sucesso", () => {
        cy.get("#elUserSignIn").click()
        cy.get("#login_popup_email").type("marcelabarreira@tuamaeaquelaursa.com")
        cy.get("#login_popup_password").type("~9E;E9=+U;$g_r3")
        
       cy.get("button.ipsButton.ipsButton--primary.i-width_100p").click()

        cy.url().should("include", "/forum")
    })
it("Login sem sucesso", () => {
        cy.get("#username").type("admint")
        cy.get("#password").type("123a4")
        cy.get("button").click()
        
        cy.contains("Usuário ou senha incorretos!").should("be.visible")
    })




})