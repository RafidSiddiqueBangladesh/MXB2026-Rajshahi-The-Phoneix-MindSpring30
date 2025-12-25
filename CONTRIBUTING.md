# Contributing to MindSpring30

Thank you for your interest in contributing to MindSpring30! This document provides guidelines and instructions for contributing.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Git

### Development Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/your-username/mindspring30.git
   cd mindspring30
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a branch for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```

## 📝 Code Style

### TypeScript

- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` type where possible

### React

- Use functional components with hooks
- Keep components small and focused
- Use custom hooks for reusable logic

### CSS/Styling

- Use Tailwind CSS utility classes
- Follow the design system tokens in `index.css`
- Use semantic color variables (e.g., `bg-background`, `text-foreground`)

## 🔧 Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Route page components
├── hooks/          # Custom React hooks
├── contexts/       # React context providers
├── lib/            # Utility functions and API clients
└── data/           # Mock data and constants
```

## 🧪 Testing

Before submitting a PR, ensure:

1. The app builds without errors: `npm run build`
2. No TypeScript errors: `npm run typecheck`
3. Code is properly formatted

## 📋 Pull Request Process

1. Update documentation if needed
2. Add meaningful commit messages
3. Reference related issues in PR description
4. Request review from maintainers

## 🌐 Internationalization

When adding new text:

1. Add translations to `src/lib/i18n.ts`
2. Include both English and Bengali translations
3. Use the `useTranslation` hook in components

## 🐛 Bug Reports

When reporting bugs, include:

- Description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Browser and OS information
- Screenshots if applicable

## 💡 Feature Requests

For new features:

- Describe the feature and its use case
- Explain why it would benefit users
- Include mockups or examples if possible

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to MindSpring30! 🙏
