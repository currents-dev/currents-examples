# Checkout E2E: agent triage with the Currents CLI

A small checkout page and four Playwright tests. CI records the runs to
Currents. When a test fails, a coding agent uses the `currents` CLI to read the
failure, the test history and the Playwright trace, then fixes the code.

```bash
npm ci
npx playwright install chromium
npx playwright test --reporter=list
```

CI adds the Currents reporter, which needs a record key.

The agent instructions are in [`.github/skills/`](./.github/skills).
