import { expect, test } from '@playwright/test';

const clearConditions = { computer: true, audio: true, speech: true, interrupted: false };

for (const scenario of [
  { name: 'expired round recommends the newly eligible task', alternative: true, touch: false, minutes: 15 },
  { name: 'paused round keeps the sole task on a touch screen', alternative: false, touch: true, minutes: 23 },
]) {
  test.describe(scenario.name, () => {
    if (scenario.touch) {
      test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    }

    test('clears all restrictions and waits for Start', async ({ page }) => {
      await page.addInitScript(({ alternative, clearConditions }) => {
        if (localStorage.getItem('whatToDoData')) return;
        const tasks = [{ id: 'paper', name: 'Paper task', requirements: {} }];
        if (alternative) tasks.push({ id: 'computer', name: 'Computer task', requirements: { computer: true } });
        localStorage.setItem('whatToDoData', JSON.stringify({
          version: 2, goals: [], tasks, completed: [],
          preferences: { time: 15, language: 'en', conditions: clearConditions }, theme: 'light',
        }));
      }, { alternative: scenario.alternative, clearConditions });

      await page.goto('/');
      const activate = (selector: string) => scenario.touch ? page.locator(selector).tap() : page.locator(selector).click();
      const trigger = '#focusConditionsTrigger';
      const minutes = page.locator('.inline-control-time input');
      await minutes.fill(String(scenario.minutes));
      await expect(minutes).toHaveValue(String(scenario.minutes));
      await activate(trigger);
      const options = page.locator('.inline-control-frame .focus-restriction');
      await expect(options).toHaveCount(4);
      for (const option of await options.all()) {
        if (scenario.touch) await option.tap();
        else await option.click();
        await expect(option).toHaveAttribute('aria-pressed', 'true');
      }
      await activate(trigger);
      await expect(page.locator('#recommendedTaskName')).toHaveText('Paper task');
      await page.clock.install();
      await activate('#start');

      if (scenario.touch) {
        await activate('#pauseTimer');
        await activate('#earlyTimer');
      } else {
        await page.clock.fastForward(scenario.minutes * 60_000);
        await activate('#finishTimer');
      }

      const next = scenario.alternative ? 'Computer task' : 'Paper task';
      await expect(page.locator('#recommendedTaskName')).toHaveText(next);
      await expect(minutes).toHaveValue(String(scenario.minutes));
      await activate(trigger);
      for (const option of await options.all()) await expect(option).toHaveAttribute('aria-pressed', 'false');
      await page.clock.fastForward(60_000);
      const stored = await page.evaluate(() => ({
        data: JSON.parse(localStorage.getItem('whatToDoData')!),
        timer: localStorage.getItem('activeTimer'),
      }));
      expect(stored.data.preferences.conditions).toEqual(clearConditions);
      expect(stored.data.preferences.time).toBe(15);
      expect(stored.data.completed).toHaveLength(1);
      expect(stored.data.completed[0]).toMatchObject({ taskId: 'paper', plannedDuration: scenario.minutes });
      expect(stored.timer).toBeNull();
      await activate('#start');
      expect(await page.evaluate(() => JSON.parse(localStorage.getItem('activeTimer')!))).toMatchObject({
        taskName: next, durationMs: scenario.minutes * 60_000,
      });
    });
  });
}
