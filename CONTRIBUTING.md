# Contributing to Solar System Visualization

We love your input! We want to make contributing to this project as easy and transparent as possible.

## Development Process

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test your changes locally
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## How to Contribute

### 🐛 Report Bugs
- Use the GitHub issue tracker
- Describe the bug clearly
- Include steps to reproduce
- Mention your environment (browser, OS, etc.)

### 💡 Suggest Features  
- Open an issue with the "enhancement" label
- Describe the feature and why it would be useful
- Consider implementation approaches

### 🔧 Code Contributions

#### Adding New Celestial Bodies
- Add data to `planetData` or `asteroidData` in `script.js`
- Include realistic astronomical properties
- Add educational descriptions
- Test the visualization

#### Improving the Streamlit App
- Enhance UI components in `streamlit_app.py`
- Add new educational content
- Improve responsive design
- Add interactive features

#### Performance Optimizations
- Optimize Three.js rendering
- Improve loading times
- Reduce memory usage
- Enhance mobile performance

## Code Style

### JavaScript
- Use ES6+ features
- Meaningful variable names (astronomy-related)
- Comment complex calculations
- Follow Three.js best practices

### Python (Streamlit)
- Follow PEP 8 style guide
- Use type hints where appropriate
- Add docstrings for functions
- Keep functions focused and small

### CSS
- Use modern CSS features
- Maintain responsive design
- Follow BEM methodology where applicable
- Use CSS custom properties for theming

## Testing

### Local Testing
```bash
# Test Streamlit app
streamlit run streamlit_app.py

# Test standalone version
python3 -m http.server 8000
```

### Cross-browser Testing
- Chrome/Chromium (primary)
- Firefox
- Safari
- Edge

### Mobile Testing
- iOS Safari
- Chrome Mobile
- Firefox Mobile

## Educational Content Guidelines

- Use accurate astronomical data
- Cite sources (NASA, ESA, IAU, etc.)
- Keep descriptions accessible to general audiences
- Include fun facts and recent discoveries
- Update information based on latest findings

## Pull Request Process

1. **Update documentation** if you change functionality
2. **Add tests** for new features where possible
3. **Ensure responsive design** works on mobile
4. **Test performance** with large datasets
5. **Update README** if adding major features

## Community

- Be respectful and inclusive
- Help others learn about astronomy
- Share interesting discoveries
- Encourage educational use

## Questions?

Feel free to open an issue for any questions about contributing!

---

**Happy coding and exploring the cosmos! 🌌✨**
