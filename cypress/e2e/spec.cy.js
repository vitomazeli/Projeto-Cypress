describe('Teste de Login', () => {
  it('Login com Sucesso', () => {
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="email"]').type('cecille238@uorak.com')
    cy.get('[data-testid="senha"]').type('12345678')
    cy.get('[data-testid="entrar"]').click()
    cy.get(':nth-child(1) > .card-body > div > [href="/minhaListaDeProdutos"] > [data-testid="adicionarNaLista"]').click()
  })
})