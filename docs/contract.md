# New hire setup contract

[Overview](../README.md) · [Rules](../rules.js)

## Alert a person when the start date is within

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 1 days | 5 days | 14 days | 1 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "N-161",
  "in": "Sales hire, starts in 12 days, papers signed",
  "d": 12,
  "e": "a"
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "N-161",
  "result": "done",
  "out": "Accounts, laptop and training all started",
  "why": "12 days is enough time"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
