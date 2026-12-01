// Synthetic records keyed to one order and shift.
const production = { order: "Oak", shift: "day", units: 90 };
const schedules = [
  { order: "Oak", shift: "day", version: "frozen", units: 100 },
  { order: "Oak", shift: "day", version: "revision", units: 90 }
];
const scenario = document.querySelector("#scenario");
function render() {
  const files = scenario.value === "missing" ? [] :
    schedules.slice(0, scenario.value === "original" ? 1 : 2);
  const matching = files.filter(row => row.order === production.order && row.shift === production.shift);
  const frozen = matching.find(row => row.version === "frozen");
  const revision = matching.find(row => row.version === "revision");
  const attainment = plan => Math.round(100 * production.units / plan.units) + "%";
  document.querySelector("#actual").textContent = production.units + " units";
  document.querySelector("#plan").textContent = frozen ? frozen.units + " units" : "Unavailable";
  document.querySelector("#result").textContent = frozen ? attainment(frozen) : "Unavailable";
  let decision = "Compare 90 completed units with the 100 originally scheduled.";
  if (!frozen) decision = "Keep the production count visible. Investigate the missing planning file before reporting attainment.";
  if (revision) decision = "The recovered original gives " + attainment(frozen) +
    ". Using the revised plan would give " + attainment(revision) + " for the same output.";
  document.querySelector("#decision").textContent = decision;
}
scenario.addEventListener("change", render);
render();
