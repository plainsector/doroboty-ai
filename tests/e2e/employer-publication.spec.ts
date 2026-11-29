import { expect, test } from "@playwright/test";

test("the employer can review the previous campaign and carry a draft into the editor", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/dla-firm\/index\.html$/);
  await page.getByRole("link", { name: "Sprawdź wynik swojej publikacji" }).click();
  await page.getByRole("button", { name: /Wejdź jako Karolina/ }).click();
  await page.getByRole("radio", { name: "Inny portal" }).check();
  await page.getByRole("button", { name: "Pokaż wynik rekrutacji" }).click();
  await expect(page.getByRole("region", { name: "Wynik poprzedniej rekrutacji" })).toBeVisible();
  await page.getByRole("radio", { name: "DoRoboty.ai" }).check();
  await page.getByLabel("Co zdecydowało o Twoim wyborze?").fill("Wynik poprzedniego ćwiczenia.");
  await page.getByRole("button", { name: "Podsumuj wybór" }).click();
  await page.getByRole("link", { name: "Przygotuj kolejne ogłoszenie" }).click();
  await page.locator("#company").fill("Firma przykładowa");
  await page.locator("#job").fill("Projektant demonstracji");
  await page.locator("#project").fill("Opracowanie fikcyjnego procesu na potrzeby kursu.");
  await page.locator("#draft button[type=submit]").click();
  await expect(page.locator("#job-summary")).toHaveText("Projektant demonstracji");
  await page.locator("#review a[href*='szkic']").click();
  await page.getByRole("button", { name: /Wejdź jako Karolina/ }).click();
  await expect(page.getByLabel("Nazwa stanowiska")).toHaveValue("Projektant demonstracji");
  await expect(page.getByLabel(/Brief —/)).toHaveValue(
    "Opracowanie fikcyjnego procesu na potrzeby kursu.",
  );
});
