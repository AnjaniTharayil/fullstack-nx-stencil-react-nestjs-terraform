# Full-Stack Monorepo: NX + Stencil + React + NestJS + GraphQL + Terraform

This project demonstrates a modern full-stack application using a monorepo architecture with NX, combining Stencil web components, React frontend, NestJS backend with GraphQL, and Terraform for infrastructure management.

## 🏗️ Architecture Overview

```
├── apps/
│   ├── frontend (React)
│   ├── backend (NestJS + GraphQL)
│   └── e2e-tests (Cypress)
├── libs/
│   ├── shared-ui (Stencil Components)
│   └── common (Shared Types/Utils)
└── infrastructure/
    └── terraform/
```

## 🚀 Technologies Used

### Monorepo Management (NX)
- [NX Documentation](https://nx.dev/getting-started/intro)
- [NX React Tutorial](https://nx.dev/react-tutorial/1-code-generation)
- [NX Workspace Structure](https://nx.dev/concepts/more-concepts/folder-structure)
- [NX Module Boundaries](https://nx.dev/concepts/semantic-versioning)

### Frontend
#### React
- [React Documentation](https://react.dev/)
- [React with TypeScript](https://react.dev/learn/typescript)
- Project Setup: `apps/frontend/`

#### Stencil Components
- [Stencil Documentation](https://stenciljs.com/docs/introduction)
- [Stencil Components in React](https://stenciljs.com/docs/react)
- [Component Lifecycle](https://stenciljs.com/docs/component-lifecycle)
- Location: `libs/shared-ui/`

### Backend
#### NestJS with GraphQL
- [NestJS Documentation](https://docs.nestjs.com/)
- [NestJS GraphQL Guide](https://docs.nestjs.com/graphql/quick-start)
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/)
- Code-First Approach Implementation
- Location: `apps/backend/`

### Infrastructure
#### Terraform
- [Terraform Documentation](https://developer.hashicorp.com/terraform/docs)
- [AWS Provider Guide](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [Terraform Best Practices](https://developer.hashicorp.com/terraform/cloud-docs/recommended-practices)
- Location: `infrastructure/terraform/`

## 🛠️ Development Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/AnjaniTharayil/fullstack-nx-stencil-react-nestjs-terraform.git
   cd fullstack-nx-stencil-react-nestjs-terraform
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Servers**
   ```bash
   # Start React frontend
   nx serve frontend

   # Start NestJS backend
   nx serve backend

   # Run Stencil build in watch mode
   nx build shared-ui --watch
   ```

## 📝 Project Implementation Steps

### 1. NestJS + GraphQL Setup
- [x] Install dependencies (@nx/nest, @nestjs/graphql, @nestjs/apollo)
- [ ] Create NestJS application
- [ ] Configure GraphQL module
- [ ] Create basic schema and resolver

### 2. Core API Development
- [ ] Define data models/entities
- [ ] Implement CRUD resolvers
- [ ] Add input validation
- [ ] Set up database connection
- [ ] Write unit tests

### 3. Stencil Components
- [ ] Create Stencil library
- [ ] Build base components
- [ ] Implement testing
- [ ] Add Storybook documentation

### 4. React Integration
- [ ] Import Stencil components
- [ ] Set up Apollo Client
- [ ] Implement state management
- [ ] Create data fetching hooks

### 5. Infrastructure Setup
- [ ] Create Terraform configurations
- [ ] Set up AWS resources
- [ ] Configure CI/CD pipeline
- [ ] Create deployment scripts

## 🧪 Testing

```bash
# Unit Tests
nx test frontend
nx test backend
nx test shared-ui

# E2E Tests
nx e2e frontend-e2e
```

## 📚 Learning Documentation

This project includes detailed learning documentation for each technology. You can find them in the `docs` directory:

- [NX Monorepo Setup and Management](docs/1-nx-monorepo.md)
- [Stencil Component Development](docs/2-stencil-components.md)
- [NestJS and GraphQL Implementation](docs/3-nestjs-graphql.md)
- [Terraform and AWS Infrastructure](docs/4-terraform-aws.md)

Each documentation file contains:
- Key concepts and explanations
- Code examples and best practices
- Personal learning notes template
- Useful resources and links
- Daily progress tracking


## 👤 Author

Anjani Tharayil

