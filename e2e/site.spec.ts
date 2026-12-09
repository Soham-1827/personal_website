import { expect, test, type Page } from "@playwright/test";

const rooms = [
  { path: "/", heading: "Soham Choulwar" },
  { path: "/work", heading: "Work" },
  { path: "/projects", heading: "Projects" },
  { path: "/games", heading: "Games" },
  { path: "/theories", heading: "Theories" },
];

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

for (const room of rooms) {
  test(`${room.path} renders its room without errors`, async ({ page }) => {
    const errors = trackErrors(page);
    const res = await page.goto(room.path);
    expect(res?.status()).toBe(200);
    expect(res?.headers()["content-security-policy"]).toContain("nonce-");
    await expect(page.getByRole("heading", { level: 1, name: room.heading })).toBeVisible();
    if (room.path !== "/") {
      await expect(page.getByRole("navigation", { name: "Rooms" }).getByRole("link", { name: room.heading })).toHaveAttribute("aria-current", "page");
    }
    await expect(page.locator("#bar")).toBeAttached();
    expect(errors).toEqual([]);
  });

  for (const width of [320, 390, 768, 1440]) {
    test(`${room.path} has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(room.path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}

test("lobby seats lead to every room", async ({ page }) => {
  await page.goto("/");
  const seats = page.getByRole("navigation", { name: "Seats at the table" });
  await seats.getByRole("link", { name: /Theories/ }).click();
  await expect(page).toHaveURL(/\/theories$/);
});

test("visitor can turn over the hole cards", async ({ page }) => {
  await page.goto("/");
  const hand = page.getByRole("button", { name: "Turn over my hand" });
  await hand.click();
  await expect(page.getByRole("button", { name: "Turn my cards face down" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("img", { name: "Soham Choulwar" })).toBeVisible();
  await expect(page.getByText("the only card I needed for a royal flush")).toBeVisible();
});

test("work moves update the chessboard", async ({ page }) => {
  await page.goto("/work");
  await page.getByRole("button", { name: /Show move 2, Nf3/ }).click();
  await expect(page.getByRole("img", { name: /after 2\. Nf3, the move for Walnutech/ })).toBeVisible();
});

test("project cards flip to details and back with the keyboard", async ({ page }) => {
  await page.goto("/projects");
  const turn = page.getByRole("button", { name: "Turn over for details" }).first();
  await turn.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("link", { name: "PyPI" })).toBeVisible();
  await page.getByRole("button", { name: "Turn back" }).first().click();
  await expect(page.getByRole("link", { name: "PyPI" })).toBeHidden();
});

test("monty hall plays a full round and tallies it", async ({ page }) => {
  await page.goto("/theories");
  await page.getByRole("button", { name: /Card 1, face down/ }).click();
  await expect(page.getByText(/turned over a dud/)).toBeVisible();
  await page.getByRole("button", { name: "Switch" }).click();
  await expect(page.getByRole("button", { name: "Deal again" })).toBeVisible();
  await page.getByRole("button", { name: /Play 500 of each/ }).click();
  const rate = await page.getByRole("row", { name: /Switch/ }).locator("td").last().innerText();
  expect(parseInt(rate)).toBeGreaterThan(55);
});

test("birthday slider shows 50.7% at 23 people", async ({ page }) => {
  await page.goto("/theories");
  await expect(page.getByText("50.7%")).toBeVisible();
});

test("games room shows real poker hands and chess stats", async ({ page }) => {
  await page.goto("/games");
  await expect(page.getByText("royal flush", { exact: true })).toBeVisible();
  await expect(page.getByText("four of a kind", { exact: true })).toBeVisible();
  await expect(page.getByRole("row", { name: /Rapid/ })).toBeVisible();
});

test("the note form validates before sending", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Send the note" }).click();
  await expect(page.getByText("Add your email and a message")).toBeVisible();
});

test("the dealer opens and closes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /ask the dealer/i }).click();
  await expect(page.getByRole("region", { name: "Ask the dealer" })).toBeVisible();
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await expect(page.getByRole("region", { name: "Ask the dealer" })).toBeHidden();
});

test("unknown pages show the misdeal", async ({ page }) => {
  const res = await page.goto("/nope");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Misdeal." })).toBeVisible();
});
