import { getGreeting } from '../support/app.po';

describe('@fullstack-nx-stencil-react-nestjs-terraform/fullstack-nx-stencil-react-nestjs-terraform-e2e', () => {
  beforeEach(() => cy.visit('/'));

  it('should display welcome message', () => {
    // Custom command example, see `../support/commands.ts` file
    cy.login('my-email@something.com', 'myPassword');

    // Function helper example, see `../support/app.po.ts` file
    getGreeting().contains(/Welcome/);
  });
});
