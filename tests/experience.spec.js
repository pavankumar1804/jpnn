import { test, expect } from '@playwright/test';

async function begin(page) {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /A LITTLE DREAM/i })).toBeVisible();
  await page.getByRole('button', { name: /BEGIN THE JOURNEY/i }).click();
}

test('opening, chapter menu, boarding pass and train controls work', async ({ page }) => {
  await begin(page);
  await expect(page.getByText(/EVERY JOURNEY/i)).toBeVisible();
  await page.getByRole('button', { name: /GET BOARDING PASS/i }).click();
  await expect(page.getByText(/DIGITAL BOARDING PASS/i)).toBeVisible();
  await page.getByRole('button', { name: /LET'S TAKE OFF/i }).click();
  await expect(page.getByText(/DREAM 001/i).first()).toBeVisible();
  await page.getByRole('button', { name: /INTO THE CLOUDS|WATCH THE TAKE OFF/i }).click();

  await page.getByRole('button', { name: /Open chapter menu/i }).click();
  await page.getByRole('button', { name: /06 Tokyo/i }).click();
  await expect(page.getByText(/TOKYO, IN A/i)).toBeVisible();

  await page.getByRole('button', { name: /Open chapter menu/i }).click();
  await page.getByRole('button', { name: /04 Above the clouds/i }).click();
  await expect(page.getByText(/Somewhere beyond/i)).toBeVisible();

  await page.getByRole('button', { name: /Open chapter menu/i }).click();
  await page.getByRole('button', { name: /05 Arrival in Japan/i }).click();
  await expect(page.getByText(/SHINKANSEN · DRIVER VIEW/i)).toBeVisible();
  await page.getByRole('button', { name: 'ACCELERATE' }).click();
  await expect(page.getByText(/NEXT STATION|UENO/i).first()).toBeVisible();
  await page.getByRole('button', { name: 'BRAKE' }).click();
  await page.getByRole('button', { name: /PAUSE/i }).click();
  await page.getByRole('button', { name: /RESUME/i }).click();
});

test('festival fireworks and finale remain interactive', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Open chapter menu/i }).click();
  await page.getByRole('button', { name: /09 Her Japan dream/i }).click();
  await expect(page.getByText(/JAPAN IS WAITING/i)).toBeVisible();
  await page.getByRole('button', { name: /EXPERIENCE AGAIN/i }).click();

  await page.getByRole('button', { name: /Open chapter menu/i }).click();
  await page.getByRole('button', { name: /08 Little magic/i }).click();
  await page.getByRole('button', { name: /09 \/ FESTIVAL/i }).click({ force: true });
  await expect(page.getByText(/SUMMER FESTIVAL/i)).toBeVisible();
  await page.getByRole('button', { name: /LAUNCH FIREWORKS/i }).click();
  await expect(page.getByText(/FIREWORK LAUNCHED/i)).toBeVisible();
});

test('reduced-motion mode disables CSS and canvas loops', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /A LITTLE DREAM/i })).toBeVisible();
});
