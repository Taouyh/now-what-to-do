import { test, expect } from '@playwright/test';

for (const [language, conditions, restricted, required, groupName] of [
  ['zh-CN', '专注条件', '不方便使用电脑', '需要用电脑', '任务要求'],
  ['en', 'Focus conditions', 'Cannot use a computer', 'Requires a computer', 'Task requirements'],
  ['ja', '集中条件', 'パソコンが使えない', 'パソコンが必要', 'タスクの要件'],
]) test(`desktop controls use real activity, timer and journal data in ${language}`, async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(language => {
    if (localStorage.getItem('whatToDoData')) return;
    localStorage.setItem('whatToDoData', JSON.stringify({
      version: 2, goals: [], tasks: [{ id: 'read', name: 'Read', description: 'Chapter 1', requirements: {} }],
      completed: [], preferences: { language, time: 15, conditions: {computer:true, audio:true, speech:true, interrupted:false} }, theme: language === 'ja' ? 'dark' : 'light',
    }));
  }, language);
  await page.goto('/#tasks');
  await page.locator('.task-edit').click();
  const group = page.getByRole('group', { name: groupName, exact: true });
  await expect(page.locator('#requirementsOptions > summary')).toHaveText(groupName);
  await expect(group.locator('button[aria-pressed="false"]')).toHaveCount(4);
  const requirement = group.getByRole('button').first();
  await expect(requirement).toHaveAccessibleName(required);
  await requirement.click();
  await page.locator('#saveActivity').click();
  await page.locator('.small-action').click();
  await expect(group.locator('button[aria-pressed="false"]')).toHaveCount(4);
  await page.locator('#cancelActivity').click();
  await page.locator('.task-edit').click();
  await expect(requirement).toHaveAttribute('aria-pressed', 'true');
  await expect(group.locator('button[aria-pressed="false"]')).toHaveCount(3);
  await page.locator('#cancelActivity').click();
  await page.locator('[data-page="home"]').click();
  await page.getByRole('button', { name: conditions, exact: true }).click();
  const restriction = page.getByRole('button', { name: restricted, exact: true });
  await restriction.click();
  await expect(page.locator('#start')).toHaveCount(0);
  await page.keyboard.press('Escape');
  const trigger = page.getByRole('button', { name: conditions, exact: true });
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await page.locator('#rec button').click();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(restriction).toBeVisible();
  await restriction.click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#start')).toBeVisible();

  const note = page.locator('.continuation-trigger');
  await expect(note).toContainText('Chapter 1');
  await note.click();
  await page.locator('#continuationInput').fill('Chapter 2');
  await page.locator('#continuationInput').press('Enter');
  const data = () => page.evaluate(() => JSON.parse(localStorage.getItem('whatToDoData')!));
  expect((await data()).tasks[0]).toMatchObject({description:'Chapter 2', requirements:{computer:true}});

  const minutes = page.locator('.inline-control-time input');
  await minutes.fill('181');
  await page.locator('#start').click();
  await expect(minutes).toHaveAttribute('aria-invalid', 'true');
  await minutes.fill('27');
  await page.locator('#start').click();
  await expect(page.locator('#timer')).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('activeTimer')!).durationMs)).toBe(27 * 60000);
  await page.locator('#earlyTimer').click();
  await expect(note).toContainText('Read');
  await note.click();
  await page.locator('#continuationInput').fill('discard draft');
  await page.locator('#continuationInput').press('Escape');
  await expect(note).toContainText('Chapter 2');
  await note.click();
  await page.locator('#continuationInput').fill('Chapter 3');
  await page.locator('[data-page="today"]').click();
  await page.locator('.calendar-group').click();
  await expect(page.locator('.calendar-records [role=listitem]')).toHaveCount(1);
  await expect(page.locator('.calendar-records [role=listitem] span').first()).toHaveText(/^\d{1,2}:\d{2}$/);
  await page.reload();
  expect((await data()).tasks[0].description).toBe('Chapter 3');
  expect(errors).toEqual([]);
});
