# New hire setup architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

A new hire means a dozen small tasks across HR, IT and the manager, and one is always missed. This build starts them all from one form and flags what could hold up day one.

```mermaid
flowchart LR
  S0["HR sends the form"] --> S1
  S1["Check the papers"] --> S2
  S2["Create accounts"] --> S3
  S3["Order equipment"] --> S4
  S4["Assign training"] --> S5
  S5["Confirm day one"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **days until start** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- No papers, no access
- Administrator rights are never automatic
- One form creates one set of accounts

## Integration boundary

The broader architecture involves Power Automate, Microsoft Forms, SharePoint, Entra ID, Teams, Outlook. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
