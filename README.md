# New hire setup

**Infinity Rift**  ·  New hire setup without the checklist

[Interactive demo](https://portfolio.infinityrift.com/projects/employee-onboarding) &nbsp; · &nbsp; [Walkthrough](https://portfolio.infinityrift.com/projects/employee-onboarding#v) &nbsp; · &nbsp; [Portfolio](https://portfolio.infinityrift.com)

![Days until start at the default setting](docs/preview.png)

Find the hires who need attention before their first day.

## Try a decision

Set **Alert a person when the start date is within** to **1 days**, then **14 days**. Follow **N-161** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 1 days | Accounts, laptop and training all started | 12 days is enough time |
| 14 days | Setup started, IT alerted | Starts in 12 days, inside the 14 day window |

## Publication history

Published during the week of December 14, 2026 as a standalone demonstration. The scenario, sample records and decision rules illustrate a workflow pattern. The code and tests in this repository describe the public edition.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://portfolio.infinityrift.com)
