import { expect, test, type Page } from '@playwright/test';

async function positions(page: Page) {
  return page.locator('#recommendedTaskName, #start').evaluateAll(nodes => nodes.map(node => {
    const { x, y, width, height } = node.getBoundingClientRect();
    return { x, y, width, height };
  }));
}

for (const [width, height, language, theme] of [
  [594, 726, 'zh-CN', 'light'], [390, 844, 'en', 'dark'], [320, 568, 'ja', 'light'],
] as const) {
  test(`compact recommendation stays anchored at ${width}px in ${language}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width, height }, hasTouch: true, isMobile: true });
    const page = await context.newPage();
    await page.addInitScript(({language, theme}) => localStorage.setItem('whatToDoData', JSON.stringify({
      version: 2, goals: [], completed: [], theme,
      preferences: { language, time: 15, conditions: { audio: true, computer: true, speech: true, interrupted: false } },
      tasks: [
        { id: 'read', name: 'Read', requirements: {} },
        { id: 'listen', name: 'Listen', description: 'Chapter 3', nextStep: 'Play track 2', requirements: { audio: true } },
      ],
    })), {language, theme});
    await page.goto('./');
    await expect(page.locator('#random')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    const anchor = await positions(page);
    expect(anchor).toHaveLength(2);
    const first = await page.locator('#recommendedTaskName').textContent();
    await page.locator('#random').tap();
    await expect(page.locator('#recommendedTaskName')).not.toHaveText(first!);
    expect(await positions(page)).toEqual(anchor);

    await page.locator('#focusConditionsTrigger').tap();
    const options = page.locator('.inline-control-frame .focus-restriction');
    await expect(options).toHaveCount(4);
    for (const option of await options.all()) {
      const label = option.locator('.focus-restriction-tip');
      await expect(label).toBeVisible();
      await expect(label).toHaveText((await option.getAttribute('aria-label'))!);
      const rect = await label.boundingBox();
      expect(rect!.x).toBeGreaterThanOrEqual(0);
      expect(rect!.x + rect!.width).toBeLessThanOrEqual(width);
    }
    await options.nth(1).tap();
    await expect(options.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#focusConditionsTrigger').tap();
    await expect(page.locator('#recommendedTaskName')).toHaveText('Read');
    await expect(page.locator('#random')).toBeHidden();
    await expect(page.locator('.desktop-note-slip')).toBeHidden();
    expect(await positions(page)).toEqual(anchor);

    await page.locator('[data-page=tasks]').tap();
    await page.locator('.task-edit').first().tap();
    const buttons = page.locator('.activity-dialog-footer button:visible');
    await expect(buttons).toHaveCount(3);
    const styles = await buttons.evaluateAll(nodes => nodes.map(node => {
      const s = getComputedStyle(node);
      return [s.background, s.color, s.borderRadius, s.border, s.boxShadow, s.height, Math.round(node.getBoundingClientRect().width)];
    }));
    expect(styles[1]).toEqual(styles[0]);
    expect(styles[1]).toEqual(styles[2]);
    await page.locator('#cancelActivity').tap();
    await expect(page.locator('#modal')).toBeHidden();
    await context.close();
  });
}
