const examples = {
  Build: [
    "Inżynier AI",
    "Zbuduje wyszukiwarkę, która pomoże zespołowi znaleźć odpowiedzi w dokumentach firmy.",
  ],
  Apply: [
    "Specjalistka operacji",
    "Wdroży w dziale obsługi sposób kategoryzowania zgłoszeń z pomocą AI i sprawdzi, jak działa w praktyce.",
  ],
  Lead: [
    "Lider wdrożeń AI",
    "Wybierze proces do pilotażu, uzgodni budżet i zdecyduje, kiedy rozszerzyć wdrożenie na inne zespoły.",
  ],
};
for (const button of document.querySelectorAll("[data-role]")) {
  button.addEventListener("click", () => {
    const [name, description] = examples[button.dataset.role];
    for (const item of document.querySelectorAll("[data-role]"))
      item.setAttribute("aria-pressed", String(item === button));
    document.querySelector("#card-title").textContent = name;
    const title = document.createElement("strong");
    title.textContent = name + ". ";
    document.querySelector("#example").replaceChildren(title, document.createTextNode(description));
  });
}
document.querySelector(".switch").hidden = false;

const why = {
  jedno: "Jedna publikacja na 30 dni. To najniższy wydatek przy jednej otwartej roli.",
  dwa: "2 × 1 620 zł za 30 dni każdej publikacji. Zapłacisz o 390 zł mniej niż za pakiet trzech.",
  pakiet:
    "1 210 zł za ogłoszenie przy wykorzystaniu całego pakietu. Oszczędzasz 1 230 zł względem trzech pojedynczych publikacji.",
};
const volumes = [...document.querySelectorAll('input[name="volume"]')];
const marker = document.querySelector(".volume-marker");
const compareActions = document.querySelectorAll("[data-compare]");
function quote(input) {
  const [name, price] = window.publicationPlans[input.value];
  document.getElementById("quote-name").textContent = name;
  document.getElementById("quote-cost").textContent = price;
  document.getElementById("quote-why").textContent = why[input.value];
  document.getElementById("quote-action").href = "ogloszenie.html?plan=" + input.value;
  for (const link of compareActions)
    link.href = "ogloszenie.html?plan=" + input.value + "&porownaj=1#bilans-tytul";
  marker.style.setProperty("--choice", volumes.indexOf(input));
}
for (const input of volumes) input.addEventListener("change", () => quote(input));
quote(volumes.find((input) => input.checked));

// Animated List (Magic UI / Dillion Verma), adapted for an offline HTML page.
const resultList = document.querySelector(".result-list");
const replay = document.getElementById("results-replay");
const allowMotion = matchMedia("(prefers-reduced-motion: no-preference) and (forced-colors: none)");
if ("animate" in Element.prototype && "IntersectionObserver" in window) {
  const stop = () =>
    resultList.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  function play() {
    stop();
    if (!allowMotion.matches) return;
    Array.from(resultList.children).forEach((row, index) => {
      row.animate(
        [
          { opacity: 0, transform: "translateY(32px) scale(.94)" },
          { opacity: 1, transform: "translateY(-3px) scale(1.008)", offset: 0.8 },
          { opacity: 1, transform: "none" },
        ],
        { delay: index * 620, duration: 540, easing: "ease-out", fill: "backwards" },
      );
    });
  }
  replay.hidden = !allowMotion.matches;
  replay.addEventListener("click", play);
  allowMotion.addEventListener("change", () => {
    stop();
    replay.hidden = !allowMotion.matches;
  });
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        play();
        observer.disconnect();
      }
    },
    { threshold: 0.35 },
  );
  observer.observe(resultList);
}
document.getElementById("static-plans").hidden = true;
document.getElementById("plan-builder").hidden = false;
for (const question of document.querySelectorAll(".fallback-question")) question.hidden = true;
