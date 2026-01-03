# Contributing to Walk Tracker

Thank you for your interest in contributing to Walk Tracker! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive feedback
- Respect differing viewpoints and experiences

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected behavior**
- **Actual behavior**
- **Screenshots** if applicable
- **Environment details** (browser, OS, device)
- **Console errors** if any

Example bug report:
```
Title: Map not loading on iOS Safari

Description:
When opening the app on iOS Safari 14, the map container appears but tiles don't load.

Steps to reproduce:
1. Open app on iPhone 12 with iOS 14
2. Click "Start Walk"
3. Grant location permissions
4. Observe map area

Expected: Map tiles should load
Actual: Gray/blank map container

Console errors: [paste errors here]
```

### Suggesting Features

Feature suggestions are welcome! Please include:

- **Clear description** of the feature
- **Use case** - why is it needed?
- **Proposed implementation** if you have ideas
- **Alternatives considered**
- **Mockups or examples** if applicable

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes** following the code style
4. **Add tests** if applicable
5. **Update documentation** if needed
6. **Commit with clear messages**
7. **Push to your fork**
8. **Open a Pull Request**

## Development Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/devrimes/walk-tracker.git
   cd walk-tracker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm start
   ```

4. Run tests:
   ```bash
   npm test
   ```

## Code Style Guidelines

### JavaScript/React

- Use **functional components** with hooks
- Use **arrow functions** for component definitions
- Use **destructuring** where appropriate
- Use **meaningful variable names**
- Follow **existing code patterns**

Good example:
```javascript
const WalkTracker = ({ onWalkSaved }) => {
  const [isWalking, setIsWalking] = useState(false);
  
  const handleStart = useCallback(() => {
    setIsWalking(true);
  }, []);
  
  return <div>...</div>;
};
```

### CSS

- Use **class names** not inline styles (except for dynamic values)
- Follow **BEM-like naming** convention
- Use **CSS custom properties** for theme values
- Keep styles **scoped to components**

Good example:
```css
.walk-tracker {
  padding: 20px;
}

.walk-tracker__button {
  background-color: #667eea;
}

.walk-tracker__button--primary {
  font-weight: bold;
}
```

### File Organization

- **Components** go in `src/components/`
- **Hooks** go in `src/hooks/`
- **Utilities** go in `src/utils/`
- Each component gets its own `.js` and `.css` file
- Keep files focused and single-purpose

## Testing

- Write tests for utility functions
- Test edge cases and error handling
- Run `npm test` before committing
- Maintain test coverage

Example test:
```javascript
describe('calculateDistance', () => {
  test('returns positive number', () => {
    const dist = calculateDistance(0, 0, 1, 1);
    expect(dist).toBeGreaterThan(0);
  });
});
```

## Commit Messages

Follow conventional commits format:

- `feat: add export to GPX feature`
- `fix: resolve map loading issue on iOS`
- `docs: update README with new features`
- `style: improve button hover effects`
- `refactor: simplify distance calculation`
- `test: add tests for storage utilities`
- `chore: update dependencies`

## Documentation

When adding features, update:

- **README.md** - main documentation
- **QUICKSTART.md** - if affecting getting started
- **DEPLOYMENT.md** - if affecting deployment
- **CHANGELOG.md** - for all changes
- **Code comments** - for complex logic

## Areas for Contribution

Good first issues:

- [ ] Add more map tile providers
- [ ] Improve mobile UI/UX
- [ ] Add dark mode
- [ ] Improve accessibility (ARIA labels, keyboard navigation)
- [ ] Add more unit tests
- [ ] Improve error messages
- [ ] Add loading states
- [ ] Optimize performance

Advanced features:

- [ ] GPX import/export
- [ ] Offline map support
- [ ] Elevation tracking
- [ ] Advanced statistics
- [ ] Goals and challenges
- [ ] Social sharing
- [ ] PWA support
- [ ] Multi-language support

## Questions?

- Open an issue with the `question` label
- Check existing documentation
- Review closed issues for answers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Recognition

Contributors will be recognized in:
- README.md contributors section
- CHANGELOG.md for significant contributions
- GitHub contributors page

Thank you for contributing! 🎉
