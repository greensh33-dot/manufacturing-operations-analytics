// An illustrative operator sequence with fictional records.
const version = document.querySelector("#version");
const advance = document.querySelector("#advance");
const trace = document.querySelector("#trace");
const verdict = document.querySelector("#verdict");
let screen;

function record(text) {
  const row = document.createElement("li");
  row.textContent = text;
  trace.append(row);
}

function restart() {
  screen = "order";
  trace.replaceChildren();
  record("Run A17: add an unplanned batch. The order prompt opens.");
  advance.disabled = false;
  advance.textContent = "Select order 204";
  verdict.textContent = "Expected next screen after order selection: item prompt for run A17, order 204.";
}

advance.addEventListener("click", () => {
  if (screen === "order") {
    record("Operator selects order 204.");
    if (version.value === "before") {
      record("Production details open immediately.");
      verdict.textContent = "Failed: the operator never reached item selection.";
      advance.disabled = true;
      return;
    }
    screen = "item";
    record("Item prompt opens for run A17, order 204.");
    verdict.textContent = "Passed: the next screen and its run and order match the acceptance criterion.";
    advance.textContent = "Select item Amber";
    return;
  }
  record("Item Amber joins run A17 and order 204 in the batch draft.");
  verdict.textContent = "Batch entry can continue with the selected item.";
  advance.disabled = true;
});
version.addEventListener("change", restart);
document.querySelector("#reset").addEventListener("click", restart);
restart();
