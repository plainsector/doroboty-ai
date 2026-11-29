const form = document.querySelector("#note-form");
const downloadButton = form.querySelector("button");
downloadButton.hidden = false;
form.hidden = false;
document.querySelector("#fallback").hidden = true;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const choice = new FormData(form).get("wybor") || "Do uzgodnienia z zespołem";
  const question =
    document.querySelector("#argument").value.trim() || "Do uzupełnienia podczas rozmowy.";
  const metrics = Array.from(
    document.querySelectorAll(".ledger > div"),
    (row) => row.querySelector("dt").textContent + " — " + row.querySelector("dd").textContent,
  );
  const note = [
    "DO DECYZJI · SPLOT OPERACJE",
    "Przykład kursowy DoRoboty.ai",
    "",
    document.querySelector("#report").textContent,
    document.querySelector(".meta").textContent,
    ...metrics,
    document.querySelector(".footnote").textContent,
    "",
    "Nowa rola: Apply. Poprzedni pakiet wykorzystany. Zespół rozważa również polecenia.",
    document.querySelector(".caveat").textContent,
    "",
    "Propozycja dla zespołu: " + choice,
    "Do ustalenia: " + question,
  ].join("\r\n");
  const fileUrl = URL.createObjectURL(
    new Blob(["\uFEFF", note], { type: "text/plain;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = fileUrl;
  link.download = "DoRoboty-notatka-do-decyzji.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(fileUrl), 30000);
  document.querySelector("#status").textContent = "Przygotowano plik z notatką.";
});
