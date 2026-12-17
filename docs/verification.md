# New hire setup verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 1 days | 5 days | 14 days |
|---|---|---|---|---|
| N-161 | Sales hire, starts in 12 days, papers signed | done | done | review |
| N-162 | Office hire, starts in 3 days, papers signed | done | review | review |
| N-163 | Service hire, starts in 10 days, tax form missing | review | review | review |
| N-164 | Contractor form asks for administrator access | stop | stop | stop |
| N-165 | The sales hire form sent a second time | done | done | done |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **days until start** panel fits.
2. Set **Alert a person when the start date is within** to **14 days**. Confirm **N-161** shows “Setup started, IT alerted”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **5 days**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Give IT an extra day to catch an approaching start date. Apply each setting, then compare the highlighted N-162 record with its corresponding card. Reset the batch before performing the next check.
