# New hire setup without the checklist

A new hire means a dozen small tasks across HR, IT and the manager, and one is always missed. This build starts them all from one form and flags what could hold up day one.

**What it changes:** New hires start with accounts, paperwork and training ready.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/employee-onboarding)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A sample build that shows how I would approach the problem. It is not client work.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["HR sends the form"] --> S1
  S1["Check the papers"] --> S2
  S2["Create accounts"] --> S3
  S3["Order equipment"] --> S4
  S4["Assign training"] --> S5
  S5["Confirm day one"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Alert a person when the start date is within" set to 5 days:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| N-161 | Sales hire, starts in 12 days, papers signed | Done | Accounts, laptop and training all started | 12 days is enough time |
| N-162 | Office hire, starts in 3 days, papers signed | Needs a person | Setup started, IT alerted | Starts in 3 days, inside the 5 day window |
| N-163 | Service hire, starts in 10 days, tax form missing | Needs a person | Reminder sent, accounts on hold | No system access until the papers are complete |
| N-164 | Contractor form asks for administrator access | Stopped | Administrator access refused | Extra access needs its own request and approval |
| N-165 | The sales hire form sent a second time | Done | Ignored as a duplicate | Accounts already exist for this hire |

Move the slider on the page and the results change.

## Rules it never breaks

- No papers, no access
- Administrator rights are never automatic
- One form creates one set of accounts

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version would use Power Automate, Microsoft Forms, SharePoint, Entra ID, Teams, Outlook. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
