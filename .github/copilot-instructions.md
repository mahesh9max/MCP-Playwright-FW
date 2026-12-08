# Copilot coding instructions

- Use strict TypeScript and avoid `any`.
- Follow SOLID principles and keep concerns separated.
- Keep page objects independent of locator definitions.
- Store every UI selector in a locator class.
- Keep API transport logic in `ApiClient` and business operations in service classes.
- Use Playwright `test.extend()` fixtures for dependency injection.
- Reuse Playwright auto-waiting assertions; do not add fixed sleeps.
- Use async/await consistently and provide explicit types for public APIs.
- Keep tests independent and order-independent.
- Follow Arrange, Act, Assert structure.
- Use `try/finally` or fixtures for cleanup of test-created data.
- Never commit credentials or log passwords, tokens, cookies, or authorization headers.
- Use meaningful names and consistent code formatting.
- Add comments only for non-obvious architectural or security context.
