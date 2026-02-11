import { test, expect } from "@playwright/test";

test.describe("Task 1: Redux Store Synchronisation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("AC1.1: Dashboard change syncs to navigation immediately", async ({
    page,
  }) => {
    const dashboardCard = page.locator('[data-testid="work-status-card"]');
    const navAvatar = page.locator('[data-testid="user-avatar"]');

    await dashboardCard
      .getByRole("radio", { name: /actively looking/i })
      .click();

    await expect(navAvatar.getByText(/actively looking/i)).toBeVisible({
      timeout: 500,
    });
  });

  test("AC1.2: Navigation change syncs to dashboard immediately", async ({
    page,
  }) => {
    const dashboardCard = page.locator('[data-testid="work-status-card"]');
    const navAvatar = page.locator('[data-testid="user-avatar"]');

    await navAvatar.click();
    await page
      .locator('[data-testid="avatar-dropdown"]')
      .getByRole("radio", { name: /not available/i })
      .click();

    await expect(
      dashboardCard
        .locator('[data-testid="status-badge"]')
        .getByText(/not available/i),
    ).toBeVisible({
      timeout: 500,
    });
  });

  test("AC1.4: Synchronisation works for all three status options", async ({
    page,
  }) => {
    const dashboardCard = page.locator('[data-testid="work-status-card"]');
    const navAvatar = page.locator('[data-testid="user-avatar"]');

    const statuses = ["Actively Looking", "Passively Open", "Not Available"];

    for (const status of statuses) {
      await dashboardCard
        .getByRole("radio", { name: new RegExp(status, "i") })
        .click();
      await expect(navAvatar.getByText(new RegExp(status, "i"))).toBeVisible();
    }
  });
});

test.describe("Task 2: Dashboard Availability Component", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("AC2.1: User can select any of the three availability statuses", async ({
    page,
  }) => {
    const card = page.locator('[data-testid="work-status-card"]');

    await card.getByRole("radio", { name: /actively looking/i }).click();
    await expect(
      card.getByRole("radio", { name: /actively looking/i }),
    ).toHaveAttribute("aria-checked", "true");

    await card.getByRole("radio", { name: /passively open/i }).click();
    await expect(
      card.getByRole("radio", { name: /passively open/i }),
    ).toHaveAttribute("aria-checked", "true");

    await card.getByRole("radio", { name: /not available/i }).click();
    await expect(
      card.getByRole("radio", { name: /not available/i }),
    ).toHaveAttribute("aria-checked", "true");
  });

  test("AC2.2: Currently selected status is visually distinct", async ({
    page,
  }) => {
    const card = page.locator('[data-testid="work-status-card"]');

    await card.getByRole("radio", { name: /actively looking/i }).click();

    const selectedButton = card.getByRole("radio", {
      name: /actively looking/i,
    });
    await expect(selectedButton).toHaveClass(/border-purple-400/);
  });

  test("AC2.3: Component displays current status in header badge", async ({
    page,
  }) => {
    const badge = page.locator('[data-testid="status-badge"]');
    await expect(badge).toBeVisible();
    await expect(badge).toHaveText(
      /passively open|actively looking|not available/i,
    );
  });

  test("AC2.4: Each status option shows icon, label, and description", async ({
    page,
  }) => {
    const card = page.locator('[data-testid="work-status-card"]');

    const options = card.getByRole("radio");
    const count = await options.count();
    expect(count).toBe(3);

    for (let i = 0; i < count; i++) {
      const option = options.nth(i);
      await expect(option.locator('[data-testid="status-icon"]')).toBeVisible();
      await expect(
        option.locator('[data-testid="status-label"]'),
      ).toBeVisible();
      await expect(
        option.locator('[data-testid="status-description"]'),
      ).toBeVisible();
    }
  });

  test("AC2.5: All status options are focusable via keyboard", async ({
    page,
  }) => {
    const card = page.locator('[data-testid="work-status-card"]');

    await card.getByRole("radio", { name: /actively looking/i }).focus();
    await expect(
      card.getByRole("radio", { name: /actively looking/i }),
    ).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(
      card.getByRole("radio", { name: /passively open/i }),
    ).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(
      card.getByRole("radio", { name: /not available/i }),
    ).toBeFocused();
  });

  test("AC2.6: Status options can be activated via Enter or Space key", async ({
    page,
  }) => {
    const card = page.locator('[data-testid="work-status-card"]');

    await card.getByRole("radio", { name: /actively looking/i }).focus();
    await page.keyboard.press("Enter");
    await expect(
      card.getByRole("radio", { name: /actively looking/i }),
    ).toHaveAttribute("aria-checked", "true");

    await card.getByRole("radio", { name: /passively open/i }).focus();
    await page.keyboard.press("Space");
    await expect(
      card.getByRole("radio", { name: /passively open/i }),
    ).toHaveAttribute("aria-checked", "true");
  });

  test("AC2.7: Each option has appropriate ARIA attributes", async ({
    page,
  }) => {
    const card = page.locator('[data-testid="work-status-card"]');
    const radioGroup = card.locator('[role="radiogroup"]');

    await expect(radioGroup).toBeVisible();

    const options = card.getByRole("radio");
    const count = await options.count();
    expect(count).toBe(3);
  });

  test("AC2.8: Component has accessible name for screen readers", async ({
    page,
  }) => {
    const card = page.locator('[data-testid="work-status-card"]');
    const radioGroup = card.locator('[role="radiogroup"]');

    await expect(radioGroup).toHaveAttribute("aria-labelledby");
  });

  test("AC2.9: Focus states are clearly visible", async ({ page }) => {
    const card = page.locator('[data-testid="work-status-card"]');
    const radio = card.getByRole("radio", { name: /actively looking/i });

    await radio.focus();
    await expect(radio).toBeFocused();
  });

  test("AC2.12: Selected state includes checkmark indicator", async ({
    page,
  }) => {
    const card = page.locator('[data-testid="work-status-card"]');

    await card.getByRole("radio", { name: /actively looking/i }).click();

    const checkmark = card
      .getByRole("radio", { name: /actively looking/i })
      .locator('[data-testid="checkmark"]');
    await expect(checkmark).toBeVisible();
  });
});

test.describe("Task 3: Navigation Dropdown", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("AC3.1: Clicking user avatar opens dropdown menu", async ({ page }) => {
    const avatar = page.locator('[data-testid="user-avatar"]');
    const dropdown = page.locator('[data-testid="avatar-dropdown"]');

    await expect(dropdown).not.toBeVisible();
    await avatar.click();
    await expect(dropdown).toBeVisible();
  });

  test("AC3.2: Dropdown opens upward without causing page scroll", async ({
    page,
  }) => {
    const avatar = page.locator('[data-testid="user-avatar"]');
    const dropdown = page.locator('[data-testid="avatar-dropdown"]');

    const initialScrollY = await page.evaluate(() => window.scrollY);

    await avatar.click();
    await expect(dropdown).toBeVisible();

    const finalScrollY = await page.evaluate(() => window.scrollY);
    expect(finalScrollY).toBe(initialScrollY);

    const dropdownBox = await dropdown.boundingBox();
    const avatarBox = await avatar.boundingBox();

    expect(dropdownBox!.y + dropdownBox!.height).toBeLessThanOrEqual(
      avatarBox!.y,
    );
  });

  test("AC3.3: Clicking outside dropdown closes it", async ({ page }) => {
    const avatar = page.locator('[data-testid="user-avatar"]');
    const dropdown = page.locator('[data-testid="avatar-dropdown"]');

    await avatar.click();
    await expect(dropdown).toBeVisible();

    await page.locator("body").click({ position: { x: 500, y: 100 } });
    await expect(dropdown).not.toBeVisible();
  });

  test("AC3.4: Selecting status option closes dropdown and updates status", async ({
    page,
  }) => {
    const avatar = page.locator('[data-testid="user-avatar"]');
    const dropdown = page.locator('[data-testid="avatar-dropdown"]');

    await avatar.click();
    await dropdown.getByRole("radio", { name: /actively looking/i }).click();

    await expect(dropdown).not.toBeVisible();
    await expect(avatar.getByText(/actively looking/i)).toBeVisible();
  });

  test("AC3.5: Dropdown is fully visible within viewport", async ({ page }) => {
    const avatar = page.locator('[data-testid="user-avatar"]');
    const dropdown = page.locator('[data-testid="avatar-dropdown"]');

    await avatar.click();

    const dropdownBox = await dropdown.boundingBox();
    const viewportSize = page.viewportSize();

    expect(dropdownBox!.x).toBeGreaterThanOrEqual(0);
    expect(dropdownBox!.y).toBeGreaterThanOrEqual(0);
    expect(dropdownBox!.x + dropdownBox!.width).toBeLessThanOrEqual(
      viewportSize!.width,
    );
    expect(dropdownBox!.y + dropdownBox!.height).toBeLessThanOrEqual(
      viewportSize!.height,
    );
  });

  test("AC3.6: Dropdown trigger is focusable via keyboard", async ({
    page,
  }) => {
    const trigger = page.locator('[data-testid="avatar-trigger"]');

    await trigger.focus();
    await expect(trigger).toBeFocused();
  });

  test("AC3.7: Dropdown can be opened with Enter or Space key", async ({
    page,
  }) => {
    const trigger = page.locator('[data-testid="avatar-trigger"]');
    const dropdown = page.locator('[data-testid="avatar-dropdown"]');

    await trigger.focus();
    await page.keyboard.press("Enter");
    await expect(dropdown).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dropdown).not.toBeVisible();

    await trigger.focus();
    await page.keyboard.press("Space");
    await expect(dropdown).toBeVisible();
  });

  test("AC3.8: Dropdown can be closed with Escape key", async ({ page }) => {
    const trigger = page.locator('[data-testid="avatar-trigger"]');
    const dropdown = page.locator('[data-testid="avatar-dropdown"]');

    await trigger.click();
    await expect(dropdown).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dropdown).not.toBeVisible();
  });

  test("AC3.10: Arrow keys navigate between options", async ({ page }) => {
    const trigger = page.locator('[data-testid="avatar-trigger"]');
    const dropdown = page.locator('[data-testid="avatar-dropdown"]');

    await trigger.click();
    await expect(dropdown).toBeVisible();

    await page.keyboard.press("ArrowDown");
    await expect(dropdown.getByRole("radio").first()).toBeFocused();

    await page.keyboard.press("ArrowDown");
    await expect(dropdown.getByRole("radio").nth(1)).toBeFocused();
  });

  test("AC3.11: Dropdown has appropriate ARIA attributes", async ({ page }) => {
    const trigger = page.locator('[data-testid="avatar-trigger"]');

    await expect(trigger).toHaveAttribute("aria-haspopup", "true");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  test("AC3.13: Chevron indicator shows dropdown state", async ({ page }) => {
    const trigger = page.locator('[data-testid="avatar-trigger"]');
    const chevron = trigger.locator('[data-testid="chevron"]');

    await expect(chevron).toHaveClass(/rotate-180/);

    await trigger.click();
    await expect(chevron).not.toHaveClass(/rotate-180/);
  });

  test("AC3.14: Current status is shown below user name", async ({ page }) => {
    const avatar = page.locator('[data-testid="user-avatar"]');

    await expect(
      avatar.locator('[data-testid="current-status"]'),
    ).toBeVisible();
    await expect(avatar.locator('[data-testid="current-status"]')).toHaveText(
      /passively open|actively looking|not available/i,
    );
  });

  test("AC3.15: Selected option is visually highlighted in dropdown", async ({
    page,
  }) => {
    const trigger = page.locator('[data-testid="avatar-trigger"]');
    const dropdown = page.locator('[data-testid="avatar-dropdown"]');

    await trigger.click();

    const selectedOption = dropdown.locator('[aria-checked="true"]');
    await expect(selectedOption).toHaveClass(
      /bg-blue-50|bg-purple-50|bg-purple-100/,
    );
  });
});

test.describe("Task 4: Glassmorphism UI", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("AC4.1: Navigation has glassmorphism styling", async ({ page }) => {
    const navigation = page.locator("#navigation-root");
    await expect(navigation).toHaveClass(/backdrop-blur/);
    await expect(navigation).toHaveClass(/bg-white\/20/);
    await expect(navigation).toHaveClass(/rounded-2xl/);
  });

  test("AC4.2: Dashboard container has glassmorphism styling", async ({
    page,
  }) => {
    const dashboard = page.locator("#dashboard-root");
    await expect(dashboard).toHaveClass(/backdrop-blur/);
    await expect(dashboard).toHaveClass(/bg-white\/20/);
    await expect(dashboard).toHaveClass(/rounded-2xl/);
  });

  test("AC4.3: WorkStatusCard has glass effect", async ({ page }) => {
    const card = page.locator('[data-testid="work-status-card"]');
    await expect(card).toHaveClass(/backdrop-blur/);
    await expect(card).toHaveClass(/bg-white\/80/);
    await expect(card).toHaveClass(/rounded-2xl/);
    await expect(card).toHaveClass(/shadow-2xl/);
  });

  test("AC4.4: Stats cards have glass effect", async ({ page }) => {
    const statsCards = page.locator(".grid-cols-4 > div").first();
    await expect(statsCards).toHaveClass(/backdrop-blur/);
    await expect(statsCards).toHaveClass(/bg-white\/30/);
    await expect(statsCards).toHaveClass(/rounded-2xl/);
  });

  test("AC4.5: Navigation links have icons", async ({ page }) => {
    const dashboardLink = page.getByRole("link", { name: /dashboard/i });
    await expect(dashboardLink).toContainText("📊");
  });

  test("AC4.10: Purple accent colour is used consistently", async ({
    page,
  }) => {
    const card = page.locator('[data-testid="work-status-card"]');
    await card.getByRole("radio", { name: /actively looking/i }).click();

    const selectedButton = card.getByRole("radio", {
      name: /actively looking/i,
    });
    await expect(selectedButton).toHaveClass(/border-purple-400/);
    await expect(selectedButton).toHaveClass(/bg-purple-50/);
  });
});
