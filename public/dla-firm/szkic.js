const byId = (id) => document.getElementById(id);
const plans = window.publicationPlans;
const fields = [
  "company",
  "job",
  "kind",
  "project",
  "plan",
  "priorCost",
  "priorCount",
  "priorTalks",
];
const required = ["company", "job", "project"];
const key = "doroboty.employer.publication.v1";
const params = new URLSearchParams(location.search);
const statusLine = byId("saved-state");
const form = byId("draft");
const review = byId("review");
const record = () => Object.fromEntries(fields.map((id) => [id, byId(id).value.trim()]));
let previous;
try {
  previous = JSON.parse(localStorage.getItem(key));
} catch {
  /* Brak dostępu do pamięci jest dopuszczalny. */
}
if (previous && typeof previous === "object" && fields.some((id) => previous[id])) {
  for (const id of fields) {
    const input = byId(id),
      value = previous[id];
    if (typeof value !== "string") continue;
    if (input.options && !Array.from(input.options).some((option) => option.value === value))
      continue;
    input.value = value;
  }
  statusLine.textContent = "Wczytano szkic zapisany w tej przeglądarce.";
} else if (params.has("resume")) {
  statusLine.textContent =
    "Na tym urządzeniu nie znaleziono zapisanego szkicu. Możesz rozpocząć nowy poniżej.";
}
if (Object.hasOwn(plans, params.get("plan"))) byId("plan").value = params.get("plan");
function showPlan() {
  const [, price, terms] = plans[byId("plan").value];
  byId("cost").textContent = price;
  byId("terms").textContent = terms;
  byId("new-budget").textContent =
    "Wybrany wariant: " + plans[byId("plan").value][0] + " · " + price + ".";
}
showPlan();
byId("plan").addEventListener("change", showPlan);
function saveDraft() {
  try {
    localStorage.setItem(key, JSON.stringify(record()));
    statusLine.textContent =
      "Zapisano szkic w tej przeglądarce. Otworzysz go przez „Wróć do szkicu”.";
  } catch {
    statusLine.textContent =
      "Ta przeglądarka blokuje zapis szkicu. Możesz pobrać kopię w podsumowaniu.";
  }
}
byId("save").addEventListener("click", saveDraft);
const errorMessages = {
  company: "Wpisz nazwę firmy.",
  job: "Wpisz nazwę stanowiska.",
  project: "Opisz pierwsze zadanie na tym stanowisku.",
};
for (const id of required) {
  const input = byId(id);
  const validate = () => input.setCustomValidity(input.value.trim() ? "" : errorMessages[id]);
  validate();
  input.addEventListener("input", () => {
    validate();
    if (input.validity.valid) {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      if (byId("form-error").textContent === errorMessages[id]) byId("form-error").textContent = "";
    }
  });
  input.addEventListener("invalid", () => {
    if (required.find((field) => !byId(field).validity.valid) !== id) return;
    byId("form-error").textContent = errorMessages[id];
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", "form-error");
  });
}
const money = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" });
function priorOutcome() {
  const cost = byId("priorCost"),
    count = byId("priorCount");
  if (!cost.validity.valid || !count.validity.valid || (!cost.value && !count.value)) return "";
  if (!count.value)
    return (
      "Koszt poprzedniej publikacji: " +
      money.format(cost.valueAsNumber) +
      " netto. Do ustalenia pozostaje liczba kontynuacji."
    );
  if (!cost.value)
    return (
      "Liczba kontynuacji: " +
      count.value +
      ". Do ustalenia pozostaje koszt poprzedniej publikacji."
    );
  const spend = money.format(cost.valueAsNumber);
  if (count.valueAsNumber === 0)
    return (
      "Koszt poprzedniej publikacji: " + spend + " netto. Brak kontynuacji po pierwszej rozmowie."
    );
  return (
    "Koszt poprzedniej publikacji: " +
    spend +
    " netto. Liczba kontynuacji: " +
    count.value +
    ". Koszt jednej kontynuacji: " +
    money.format(cost.valueAsNumber / count.valueAsNumber) +
    " netto."
  );
}
function updatePrior() {
  const talks = byId("priorTalks");
  const count = byId("priorCount");
  const inconsistent =
    talks.value !== "" && count.value !== "" && count.valueAsNumber > talks.valueAsNumber;
  count.setCustomValidity(
    inconsistent ? "Liczba kontynuacji nie może przekraczać liczby odbytych rozmów." : "",
  );
  byId("priorResult").textContent = inconsistent ? count.validationMessage : priorOutcome();
}
for (const id of ["priorCost", "priorCount", "priorTalks"]) {
  const input = byId(id);
  input.addEventListener("input", updatePrior);
  input.addEventListener("invalid", () => {
    input.closest("details").open = true;
  });
}
updatePrior();
if (params.has("porownaj") || (params.has("resume") && previous)) byId("bilans").open = true;
function rows() {
  const data = record(),
    [name, price, terms] = plans[data.plan];
  return [
    ["Firma", data.company],
    ["Stanowisko", data.job],
    ["Rodzaj pracy", data.kind],
    ["Pierwsze zadanie", data.project],
    ["Format", name],
    ["Koszt", price],
    ["Warunki", terms],
    ...(data.priorTalks ? [["Odbyte pierwsze rozmowy", data.priorTalks]] : []),
    ...(priorOutcome() ? [["Wynik poprzedniej publikacji", priorOutcome()]] : []),
  ];
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  saveDraft();
  byId("job-summary").textContent = byId("job").value.trim();
  byId("company-summary").textContent = byId("company").value.trim();
  const list = byId("summary");
  list.replaceChildren();
  for (const [label, value] of rows().slice(2)) {
    const term = document.createElement("dt"),
      description = document.createElement("dd");
    term.textContent = label;
    description.textContent = value;
    list.append(term, description);
  }
  byId("download-status").textContent = "";
  form.hidden = true;
  review.hidden = false;
  byId("job-summary").focus();
});
byId("edit").addEventListener("click", () => {
  review.hidden = true;
  form.hidden = false;
  byId("job").focus();
});
byId("download").addEventListener("click", () => {
  const lines = [
    "DoRoboty.ai · szkic publikacji",
    "",
    ...rows().map(([k, v]) => k + " — " + v),
    "",
    "Wersja demonstracyjna. Podsumowanie wyboru do akceptacji w firmie.",
  ];
  const url = URL.createObjectURL(
    new Blob(["\uFEFF", lines.join("\r\n")], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "DoRoboty-szkic-publikacji.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  byId("download-status").textContent = "Przygotowano plik z opisem i warunkami publikacji.";
});
byId("work").hidden = false;
if (params.has("porownaj")) byId("bilans").querySelector("summary").focus();
