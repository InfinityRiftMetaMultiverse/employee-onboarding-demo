// New hire setup without the checklist
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "New hire setup without the checklist",
  technology: "Power Automate",
  steps: [
    "HR sends the form",
    "Check the papers",
    "Create accounts",
    "Order equipment",
    "Assign training",
    "Confirm day one",
  ],
  setting: {
    label: "Alert a person when the start date is within",
    min: 1,
    max: 14,
    step: 1,
    value: 5,
    unit: " days",
  },
};

const samples = [
  { id: "N-161", in: "Sales hire, starts in 12 days, papers signed", d: 12, e: "a" },
  { id: "N-162", in: "Office hire, starts in 3 days, papers signed", d: 3, e: "b" },
  { id: "N-163", in: "Service hire, starts in 10 days, tax form missing", d: 10, e: "c", miss: 1 },
  { id: "N-164", in: "Contractor form asks for administrator access", adm: 1 },
  { id: "N-165", in: "The sales hire form sent a second time", d: 12, e: "a" },
];

const decide = (r, k, s) => {
  if (r.adm)
    return stop("Administrator access refused", "Extra access needs its own request and approval");
  if (s[r.e]) return done("Ignored as a duplicate", "Accounts already exist for this hire");
  s[r.e] = 1;
  if (r.miss)
    return review(
      "Reminder sent, accounts on hold",
      "No system access until the papers are complete",
    );
  return r.d < k
    ? review(
        "Setup started, IT alerted",
        "Starts in " + r.d + " days, inside the " + k + " day window",
      )
    : done("Accounts, laptop and training all started", r.d + " days is enough time");
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
