import { test, expect } from '@playwright/test';

/**
 * TASKS_NEXT.md N4 — a wrong grammar answer must come back as TAKRORLASH.
 *
 * The flow under test:
 *   1. answer a grammar quiz question wrong  -> GrammarReviewStorage.recordMistake
 *                                              writes a 1/3/7-day ladder to localStorage
 *   2. move the clock forward one day        -> the ladder's first review date is "today"
 *   3. open the daily plan                   -> the grammar block carries TAKRORLASH
 *
 * The session is the preview mock session (`?preview=true`), so no real sign-in and no
 * database are involved. The clock is moved with Playwright's `page.clock`, which fakes
 * `Date` inside the page — the app reads `new Date()` for both the ladder and the plan.
 */

const PREVIEW = '?preview=true';
const MOCK_USER_ID = '00000000-0000-4000-8000-000000000001';
const REVIEW_KEY = `ielts_talk_grammar_review_${MOCK_USER_ID}`;

/** The day the mistake is made, and the day the review is due (offset 1). */
const FAILED_ON = new Date('2026-03-01T10:00:00.000Z');
const REVIEW_DAY = new Date('2026-03-02T10:00:00.000Z');

test.describe('N4 — wrong answer starts the TAKRORLASH flow', () => {
  test('a wrong grammar answer comes back as TAKRORLASH the next day', async ({ page }) => {
    // --- 1. Answer a grammar question wrong, one day before the review -----------
    await page.clock.install({ time: FAILED_ON });
    await page.goto(`/ielts?tab=grammar${PREVIEW.replace('?', '&')}`);
    await page.waitForLoadState('domcontentloaded');

    // The quiz tab holds the question pool. It is labelled "Testlar (350)" — match the
    // count suffix so the "Mock Testlar" nav item is not picked instead.
    await page
      .getByRole('button', { name: /^Testlar \(/ })
      .first()
      .click();
    await page.waitForTimeout(800);

    // The question text sits above the option buttons; the options are plain buttons.
    const question = page.locator('.rounded-2xl.border.bg-slate-950.p-4').first();
    await expect(question).toBeVisible({ timeout: 15000 });

    const options = page.locator('button.flex.w-full.items-center.justify-between');
    const optionCount = await options.count();
    expect(optionCount, 'quiz options rendered').toBeGreaterThanOrEqual(2);

    // Click every option until one is marked wrong. The component locks after the first
    // click, so a wrong first pick is what we want; if the first pick was right, reload
    // and take the next one.
    let recorded = false;
    for (let i = 0; i < optionCount && !recorded; i += 1) {
      if (i > 0) {
        await page.reload();
        await page.waitForLoadState('domcontentloaded');
        await page
          .getByRole('button', { name: /^Testlar \(/ })
          .first()
          .click();
        await page.waitForTimeout(800);
        await expect(question).toBeVisible({ timeout: 15000 });
      }

      await options.nth(i).click();
      // A wrong answer shows the explanation panel and no green check on the picked one.
      await page.waitForTimeout(150);

      const stored = await page.evaluate((key) => window.localStorage.getItem(key), REVIEW_KEY);
      if (stored) {
        recorded = true;
      }
    }

    expect(recorded, 'a wrong answer wrote a review ladder').toBe(true);

    // --- 2. The ladder itself is the 1/3/7-day schedule -------------------------
    const ladder = await page.evaluate((key) => {
      const raw = window.localStorage.getItem(key);
      return raw
        ? (JSON.parse(raw) as { topicId: string; failedOn: string; reviewDates: string[] }[])
        : [];
    }, REVIEW_KEY);

    expect(ladder.length).toBeGreaterThan(0);
    const entry = ladder[ladder.length - 1];
    expect(entry.failedOn).toBe('2026-03-01');
    expect(entry.reviewDates).toEqual(['2026-03-02', '2026-03-04', '2026-03-08']);

    // --- 3. Move the clock forward one day and open the daily plan --------------
    await page.clock.setFixedTime(REVIEW_DAY);
    await page.goto(`/personal-plan${PREVIEW}`);
    await page.waitForLoadState('domcontentloaded');

    const plan = page.getByRole('heading', { name: /Bugungi 60 daqiqa/i });
    await expect(plan).toBeVisible({ timeout: 20000 });

    // The grammar block is the one carrying the review badge.
    const reviewBadge = page.getByText('TAKRORLASH', { exact: true });
    await expect(reviewBadge).toBeVisible({ timeout: 15000 });

    // And it names the topic the learner actually got wrong.
    const grammarBlock = page
      .locator('li')
      .filter({ has: page.getByText('TAKRORLASH', { exact: true }) })
      .first();
    await expect(grammarBlock).toBeVisible();

    const topicTitle = await page.evaluate((topicId) => {
      // The plan routes the review block at the topic, so the link carries the id.
      const link = Array.from(document.querySelectorAll('a')).find((a) =>
        (a.getAttribute('href') ?? '').includes(topicId),
      );
      return link ? link.getAttribute('href') : null;
    }, entry.topicId);

    expect(topicTitle, 'the review block links to the failed topic').toContain(entry.topicId);
  });

  test('the review badge is absent on the day the mistake was made', async ({ page }) => {
    // Same mistake, but the plan is opened on day 0 — the ladder has not come due yet.
    await page.clock.install({ time: FAILED_ON });
    await page.goto(`/ielts?tab=grammar${PREVIEW.replace('?', '&')}`);
    await page.waitForLoadState('domcontentloaded');

    await page.evaluate(
      ([key, topicId]) => {
        window.localStorage.setItem(
          key,
          JSON.stringify([
            {
              topicId,
              failedOn: '2026-03-01',
              reviewDates: ['2026-03-02', '2026-03-04', '2026-03-08'],
            },
          ]),
        );
      },
      [REVIEW_KEY, 'murphy_u01_am_is_are'],
    );

    await page.goto(`/personal-plan${PREVIEW}`);
    await page.waitForLoadState('domcontentloaded');
    await expect(page.getByRole('heading', { name: /Bugungi 60 daqiqa/i })).toBeVisible({
      timeout: 20000,
    });

    await expect(page.getByText('TAKRORLASH', { exact: true })).toHaveCount(0);
  });
});
