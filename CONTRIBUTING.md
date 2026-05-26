# Contributing to Loci

Thank you for your interest in contributing to Loci! We're excited to have you join our community and help make Loci an amazing tool for capturing and organizing ideas.

This guide will help you get started with contributing, whether you're fixing a bug, adding a feature, or improving documentation.

## Before You Start

- Read the [README](./README.md) for development setup and project structure
- Review our [product vision, features, and strategy](https://github.com/emiliosheinz/loci/wiki/Product-vision,-features,-and-strategy)
- Check the [Architecture Decision Records](./docs/architecture/decisions/) for technical context
- Read the [Development Process](./docs/process/development-process.md) — mandatory for every task
- Install git hooks: `./scripts/install-hooks.sh`

## How to Contribute

### Reporting Issues
- Search for existing issues before opening a new one
- Follow the available [Bug Report](./.github/ISSUE_TEMPLATE/bug_report.md), [Feature Request](./.github/ISSUE_TEMPLATE/feature_request.md), or [Open Discussion](./.github/ISSUE_TEMPLATE/open-discussion.md) templates

### Making Changes
1. Fork the repository and create a new branch from `main`
2. Follow the development setup in the [README](./README.md)
3. Follow the [Development Process](./docs/process/development-process.md) for every task:
   - Use the [task checklist](./docs/process/templates/task-checklist.md) as your per-task guide
   - Consult Figma before implementing any UI element (see [design-tokens.md](./docs/process/design-tokens.md))
   - Run all three quality gates before committing
4. Submit a pull request following the instructions below

> 💡 For significant changes, open an issue or write an ADR first to discuss the approach.
> For bug fixes, complete a [Debug Journal entry](./docs/process/templates/debug-journal-entry.md) before writing the fix.

## Standards

### Commit Messages
- We use [Conventional Commits](https://www.conventionalcommits.org/) format
- All commits are validated automatically when a PR is opened

### Code Quality
- Follow Biome linting and formatting rules
- Cover your changes with unit, integration, or e2e tests as appropriate
- Pass all three quality gates before committing: `bin/loci pnpm turbo check && bin/loci pnpm turbo test && bin/loci pnpm turbo build`
- Update documentation for user-facing changes

### Pull Requests
- **Keep it Small & Focused:** Create PRs for single tasks or bug fixes to make them easier to understand and review
- **Review Your Own Code:** Read through your changes to catch errors, typos, and potential issues before anyone else does
- **Follow the Template:** Use the [PR template](./.github/pull_request_template.md) provided to ensure all necessary information is included

## Code of Conduct

We're committed to providing a welcoming and inclusive environment for all contributors. Please be respectful and professional in all interactions.

## License

By contributing to Loci, you agree that your contributions will be licensed under the [MIT License](./LICENSE).

---

Thank you for contributing to Loci! Your efforts, big or small, help make this project better for everyone.
