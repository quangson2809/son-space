import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('REST and public renderer preserve the private/public boundary', async ({ request, page }) => {
  const { id, slug } = JSON.parse(await readFile('.runtime/article-id.json', 'utf8'));
  const list = await request.get('/api/posts?draft=true');
  expect(list.ok()).toBeTruthy();
  expect(await list.text()).not.toContain('V3 CHƯA PUBLIC');
  const directDraft = await request.get('/api/posts/' + id + '?draft=true');
  expect(await directDraft.text()).not.toContain('V3 CHƯA PUBLIC');
  const versions = await request.get('/api/posts/versions');
  expect([401, 403]).toContain(versions.status());
  const write = await request.patch('/api/posts/' + id, { data: { title: 'denied', _status: 'published' } });
  expect([401, 403]).toContain(write.status());
  const bootstrap = await request.post('/api/owners/first-register', { data: { email: 'intruder@pw15.invalid', password: 'unused-test-input' } });
  expect(bootstrap.ok()).toBeFalsy();
  const privatePage = await request.get('/preview/' + id);
  expect(privatePage.status()).toBe(404);
  expect(await privatePage.text()).not.toContain('V3 CHƯA PUBLIC');
  await page.goto('/bai-viet/' + slug);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('BÀI THỬ PW-15 V2');
  await expect(page.getByRole('heading', { level: 2 })).toHaveText('Mục H2');
  await expect(page.getByRole('heading', { level: 3 })).toHaveText('Mục H3');
  await expect(page.locator('strong')).toContainText('Chữ đậm');
  await expect(page.locator('em')).toContainText('chữ nghiêng');
  await expect(page.locator('blockquote')).toBeVisible();
  await expect(page.locator('ul li')).toContainText('Một ý');
  await expect(page.locator('pre code')).toContainText('<script>không thực thi</script>');
  await expect(page.locator('article script')).toHaveCount(0);
  expect((await request.get('/bai-viet/' + slug)).headers()['x-robots-tag']).toContain('noindex');
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBeTruthy();
  }
  await page.screenshot({ path: '.runtime/article-desktop.png', fullPage: true });
});

test('owner creates, formats, saves, reopens, previews and publishes through CMS', async ({ page, browser }) => {
  async function login(target: typeof page) {
    await target.goto('/admin/login');
    await target.getByLabel('Email').fill(process.env.PW15_OWNER_EMAIL!);
    await target.getByLabel('Password', { exact: true }).fill(process.env.PW15_OWNER_PASSWORD!);
    await target.getByRole('button', { name: 'Login', exact: true }).click();
    await expect(target).toHaveURL(/\/admin(?:\?.*)?$/);
  }
  await login(page);
  await page.goto('/admin/collections/posts/create');
  await page.locator('#field-title').fill('BÀI THỬ EDITOR V1');
  await page.locator('#field-excerpt').fill('Nội dung kiểm chứng thao tác, chưa được Sơn nghiệm thu.');
  const slug = 'pw15-ui-' + Date.now();
  await page.locator('#field-slug').fill(slug);
  const editor = page.locator('[contenteditable="true"]').first();
  await editor.click();
  await editor.pressSequentially('Đoạn mở đầu tiếng Việt.');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Control+b');
  await editor.pressSequentially('Chữ đậm qua editor');
  await page.keyboard.press('Control+b');
  await page.keyboard.press('Enter');
  await page.keyboard.press('Control+i');
  await editor.pressSequentially('Chữ nghiêng qua editor');
  await page.keyboard.press('Control+i');
  await page.keyboard.press('Enter');
  await editor.pressSequentially('## Đề mục qua editor');
  await expect(editor.locator('h2')).toHaveText('Đề mục qua editor');
  await page.locator('#action-save-draft').click();
  await expect(page).toHaveURL(/\/admin\/collections\/posts\/\d+/);
  const id = Number(new URL(page.url()).pathname.split('/').at(-1));
  const saved = await page.request.get('/api/posts/' + id + '?draft=true');
  expect(saved.ok()).toBeTruthy();
  expect(await saved.text()).toContain('Chữ đậm qua editor');

  const context2 = await browser.newContext();
  const again = await context2.newPage();
  await login(again);
  await again.goto('/admin/collections/posts/' + id);
  await expect(again.locator('#field-title')).toHaveValue('BÀI THỬ EDITOR V1');
  await expect(again.locator('[contenteditable="true"] strong')).toContainText('Chữ đậm qua editor');
  await expect(again.locator('[contenteditable="true"] em')).toContainText('Chữ nghiêng qua editor');
  const popupEvent = again.waitForEvent('popup');
  await again.locator('#preview-button').click();
  const preview = await popupEvent;
  await expect(preview.getByRole('status')).toContainText('Xem trước riêng tư');
  await expect(preview.getByRole('heading', { level: 2 })).toHaveText('Đề mục qua editor');
  await preview.close();

  const publicContext = await browser.newContext();
  const visitor = await publicContext.newPage();
  expect((await visitor.request.get('/bai-viet/' + slug)).status()).toBe(404);
  const publishedResponse = again.waitForResponse(r => r.request().method() === 'PATCH' && r.url().includes('/api/posts/' + id));
  await again.locator('#action-save').click();
  expect((await publishedResponse).ok()).toBeTruthy();
  await visitor.goto('/bai-viet/' + slug);
  await expect(visitor.getByRole('heading', { level: 1 })).toHaveText('BÀI THỬ EDITOR V1');

  await again.locator('#field-title').fill('BÀI THỬ EDITOR V2 RIÊNG TƯ');
  const draftResponse = again.waitForResponse(r => r.request().method() === 'PATCH' && r.url().includes('/api/posts/' + id));
  await again.locator('#action-save-draft').click();
  expect((await draftResponse).ok()).toBeTruthy();
  await visitor.reload();
  await expect(visitor.getByRole('heading', { level: 1 })).toHaveText('BÀI THỬ EDITOR V1');

  await again.locator('#field-title').fill('BÀI THỬ EDITOR CHƯA LƯU');
  await again.route('**/api/posts/**', route =>
    route.request().method() === 'PATCH' ? route.abort('failed') : route.continue());
  const failed = again.waitForEvent('requestfailed', r => r.method() === 'PATCH');
  await again.locator('#action-save-draft').click();
  await failed;
  await expect(again.getByText('Failed to fetch', { exact: true })).toBeVisible();
  await expect(again.locator('#field-title')).toHaveValue('BÀI THỬ EDITOR CHƯA LƯU');
  const persisted = await again.request.get('/api/posts/' + id + '?draft=true');
  expect((await persisted.json()).title).toBe('BÀI THỬ EDITOR V2 RIÊNG TƯ');
  await visitor.reload();
  await expect(visitor.getByRole('heading', { level: 1 })).toHaveText('BÀI THỬ EDITOR V1');
  await again.screenshot({ path: '.runtime/editor-save-failure.png', fullPage: true });
  await again.unroute('**/api/posts/**');
  await again.locator('#field-title').fill('BÀI THỬ EDITOR V2');
  const republishResponse = again.waitForResponse(r => r.request().method() === 'PATCH' && r.url().includes('/api/posts/' + id));
  await again.locator('#action-save').click();
  expect((await republishResponse).ok()).toBeTruthy();
  await visitor.reload();
  await expect(visitor.getByRole('heading', { level: 1 })).toHaveText('BÀI THỬ EDITOR V2');
  await again.setViewportSize({ width: 360, height: 900 });
  await expect(again.locator('#action-save-draft')).toBeVisible();
  await again.locator('#field-title').focus();
  await again.keyboard.press('Tab');
  expect(await again.evaluate(() => document.activeElement?.tagName)).not.toBe('BODY');
  await again.screenshot({ path: '.runtime/editor-mobile.png', fullPage: true });
  await publicContext.close();
  await context2.close();
});
