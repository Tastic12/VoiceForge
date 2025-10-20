# Contributing to VoiceForge

Thank you for your interest in contributing to VoiceForge! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Follow the project's coding standards

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/voiceforge.git
   cd voiceforge
   ```
3. **Install dependencies**:
   ```bash
   pnpm install
   ```
4. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Running the App

```bash
pnpm dev
```

Visit `http://localhost:3000` to see your changes.

### Making Changes

1. Make your changes in a feature branch
2. Follow the existing code style
3. Add tests for new functionality
4. Update documentation as needed
5. Ensure all tests pass

### Code Style

- Use TypeScript strict mode
- Follow ESLint rules (`pnpm lint`)
- Use Prettier for formatting
- Write meaningful commit messages
- Add JSDoc comments for complex functions

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
feat: add voice comparison feature
fix: resolve audio player crash on iOS
docs: update README with new examples
style: format code with prettier
refactor: simplify voice filtering logic
test: add tests for sanitize utility
chore: update dependencies
```

## Types of Contributions

### Bug Reports

Found a bug? Please open an issue with:

- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Environment details (browser, OS, Node version)

### Feature Requests

Have an idea? Open an issue with:

- Clear description of the feature
- Use case and benefits
- Possible implementation approach
- Mockups or examples (if applicable)

### Pull Requests

Ready to contribute code? Follow these steps:

1. **Ensure your fork is up to date**:
   ```bash
   git remote add upstream https://github.com/original-owner/voiceforge.git
   git fetch upstream
   git merge upstream/main
   ```

2. **Run tests**:
   ```bash
   pnpm test
   pnpm lint
   ```

3. **Push your changes**:
   ```bash
   git push origin feature/your-feature-name
   ```

4. **Open a Pull Request** with:
   - Clear title and description
   - Link to related issues
   - Screenshots or demos (if applicable)
   - Test results

### Documentation

- Fix typos or clarify existing docs
- Add examples and use cases
- Translate documentation
- Create tutorials or guides

## Project Structure

Please familiarize yourself with the project structure:

```
app/              # Next.js App Router pages and API routes
components/       # React components
lib/              # Utilities, types, and helpers
public/           # Static assets
```

## Testing Guidelines

### Unit Tests

Add unit tests for:
- Utility functions
- Helper methods
- Data transformations

Example:
```typescript
describe('toSafeFilename', () => {
  it('should convert string to safe filename', () => {
    expect(toSafeFilename('Hello World')).toBe('hello-world.mp3');
  });
});
```

### Integration Tests

Test:
- API route behavior
- Component interactions
- User flows

### Manual Testing

Before submitting a PR, manually test:
- Key user flows
- Edge cases
- Different browsers
- Mobile responsiveness

## API Integration Guidelines

When working with the ElevenLabs API:

- **Never log API keys**
- **Always use the proxy pattern** (client → our API → ElevenLabs)
- **Handle all error cases** with user-friendly messages
- **Test with rate limits** in mind
- **Respect API quotas** and usage limits

## Security Guidelines

- Never commit API keys or secrets
- Use environment variables for sensitive data
- Validate all user inputs
- Sanitize filenames and paths
- Keep dependencies updated

## Areas for Contribution

Looking for ideas? Here are some areas that need help:

### High Priority
- [ ] Mobile responsiveness improvements
- [ ] Accessibility enhancements (ARIA labels, keyboard nav)
- [ ] Error handling edge cases
- [ ] Browser compatibility testing

### Medium Priority
- [ ] Voice favorites/bookmarking
- [ ] Batch text processing
- [ ] More preset templates
- [ ] Dark mode support
- [ ] Internationalization (i18n)

### Nice to Have
- [ ] Voice comparison mode
- [ ] SSML support
- [ ] Audio waveform visualization
- [ ] Export history as CSV
- [ ] Keyboard shortcuts

## Questions?

- Open an issue with the `question` label
- Join our discussions on GitHub
- Check existing issues and PRs first

## Recognition

Contributors will be:
- Listed in the README
- Thanked in release notes
- Invited to become maintainers (for consistent contributors)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for making VoiceForge better! 🎙️✨

