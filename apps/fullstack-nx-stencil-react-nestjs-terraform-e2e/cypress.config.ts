import { nxE2EPreset } from '@nx/cypress/plugins/cypress-preset';
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    ...nxE2EPreset(__filename, {
      cypressDir: 'src',
      bundler: 'vite',
      webServerCommands: {
        default:
          'npx nx run @fullstack-nx-stencil-react-nestjs-terraform/fullstack-nx-stencil-react-nestjs-terraform:dev',
        production:
          'npx nx run @fullstack-nx-stencil-react-nestjs-terraform/fullstack-nx-stencil-react-nestjs-terraform:dev',
      },
      ciWebServerCommand:
        'npx nx run @fullstack-nx-stencil-react-nestjs-terraform/fullstack-nx-stencil-react-nestjs-terraform:dev',
      ciBaseUrl: 'http://localhost:4200',
    }),
    baseUrl: 'http://localhost:4200',
  },
});
