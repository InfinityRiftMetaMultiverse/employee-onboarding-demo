const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "N-161": ["done", "Accounts, laptop and training all started"],
  "N-162": ["review", "Setup started, IT alerted"],
  "N-163": ["review", "Reminder sent, accounts on hold"],
  "N-164": ["stop", "Administrator access refused"],
  "N-165": ["done", "Ignored as a duplicate"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 14 changes N-161", () => {
  const row = run(14).find((r) => r.id === "N-161");
  assert.deepEqual([row.result, row.out], ["review", "Setup started, IT alerted"]);
});
