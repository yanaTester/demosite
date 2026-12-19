# DemoQA UI Automation

UI automation project for the [DemoQA Book Store](https://demoqa.com/) application using JavaScript and Playwright.

## Tech Stack

- JavaScript
- Playwright Test
- Page Object Model (POM)
- dotenv
- GitHub Actions

## Test Coverage

**Authentication**
- Successful login
- Unsuccessful login

**Book Store**
- Search for books
- View book details
- Navigate between pages

**User Collection**
- Add a book to collection
- Verify added books
- Delete a book
- Handle browser dialogs and confirmation modals

## Project Structure

```text
├── pages/
├── tests/
├── .github/workflows/
├── playwright.config.js
├── package.json
└── README.md
```

## Setup

Install dependencies:

```bash
npm ci
npx playwright install
```

Create a `.env` file in the project root:

```env
USER_NAME=your_username
USER_PASSWORD=your_password
```

## Run Tests

```bash
# All tests
npx playwright test

# Chromium
npx playwright test --project=chromium

# Specific test file
npx playwright test tests/books.spec.js

# HTML report
npx playwright show-report
```

## CI/CD

GitHub Actions workflow is configured to run tests on pushes and pull requests to `main` and `master`.

## Notes

Test execution depends on the availability of the public DemoQA service. Some scenarios require an existing test account.

**Author:** [yanaTester](https://github.com/yanaTester)
