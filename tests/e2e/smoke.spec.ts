import { test, expect, type Page, type ConsoleMessage } from '@playwright/test';

function trackErrors(page: Page): { pageErrors: Error[]; consoleErrors: ConsoleMessage[] } {
  const pageErrors: Error[] = [];
  const consoleErrors: ConsoleMessage[] = [];
  page.on('pageerror', (err) => pageErrors.push(err));
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg);
  });
  return { pageErrors, consoleErrors };
}

function assertNoErrors(tracked: { pageErrors: Error[]; consoleErrors: ConsoleMessage[] }): void {
  expect(tracked.pageErrors, tracked.pageErrors.map(String).join('\n')).toHaveLength(0);
  expect(tracked.consoleErrors, tracked.consoleErrors.map((m) => m.text()).join('\n')).toHaveLength(
    0,
  );
}

test('1. เปิดแอป → เห็นฟอร์มตั้งชื่อเล่น', async ({ page }) => {
  const tracked = trackErrors(page);
  await page.goto('/');
  await expect(page.getByLabel('ชื่อเล่นของลูก')).toBeVisible();
  assertNoErrors(tracked);
});

test('2. สร้างผู้เรียนแล้วเห็นคำทักทาย และยังอยู่หลัง reload', async ({ page }) => {
  const tracked = trackErrors(page);
  await page.goto('/');
  await page.getByLabel('ชื่อเล่นของลูก').fill('ทดสอบ');
  await page.getByRole('button', { name: 'เริ่มใช้งาน' }).click();
  await expect(page.getByText('สวัสดี ทดสอบ')).toBeVisible();

  await page.reload();
  await expect(page.getByText('สวัสดี ทดสอบ')).toBeVisible();
  assertNoErrors(tracked);
});

test('3. ขนาด 360px ไม่มี scroll แนวนอน ที่ Home', async ({ page }) => {
  const tracked = trackErrors(page);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  await page.getByLabel('ชื่อเล่นของลูก').fill('ทดสอบ');
  await page.getByRole('button', { name: 'เริ่มใช้งาน' }).click();
  await expect(page.getByText('สวัสดี ทดสอบ')).toBeVisible();

  const homeOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  );
  expect(homeOverflow).toBe(true);
  assertNoErrors(tracked);
});

test('4. dark mode ตามการตั้งค่าเครื่อง', async ({ page }) => {
  const tracked = trackErrors(page);
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.getByLabel('ชื่อเล่นของลูก')).toBeVisible();
  const darkBg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(darkBg).toBe('rgb(18, 26, 22)');
  assertNoErrors(tracked);
});

test('5. หน้าแรกมีลิงก์บทเรียนครบ และทุกลิงก์เปิดหน้าได้', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('ชื่อเล่นของลูก').fill('ทดสอบ');
  await page.getByRole('button', { name: 'เริ่มใช้งาน' }).click();
  await expect(page.getByRole('heading', { name: 'เรียนตามห้อง' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'เสริมทักษะ' })).toBeVisible();

  const links = [
    { name: 'บวก', folder: 'addition', title: /หัวข้อบวก/ },
    { name: 'ร้อยละ', folder: 'percent', title: 'ร้อยละ' },
    { name: 'ชุดเลขบวกลบ', folder: 'skill-add-subtract', title: 'ชุดเลขบวกลบ' },
    { name: 'ท่องจำสูตรคูณ', folder: 'skill-multiplication', title: 'ท่องจำสูตรคูณ' },
    { name: 'The 12 Tenses', folder: 'english-tenses', title: 'The 12 Tenses' },
  ];
  await expect(page.getByRole('main').getByRole('link')).toHaveCount(links.length);
  for (const link of links) {
    await page.getByRole('link', { name: link.name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/topics/${link.folder}/index\\.html$`));
    await expect(page).toHaveTitle(link.title);
    await page.goBack();
  }
});

test('6. route ที่ลบแล้วพากลับหน้าแรก', async ({ page }) => {
  const tracked = trackErrors(page);
  await page.goto('/');
  await page.getByLabel('ชื่อเล่นของลูก').fill('ทดสอบ');
  await page.getByRole('button', { name: 'เริ่มใช้งาน' }).click();
  await expect(page.getByText('สวัสดี ทดสอบ')).toBeVisible();

  for (const path of ['parent', 'parent/results/x', 'play/DX-ADD', 'dev/manipulatives']) {
    await page.goto(`./#/${path}`);
    await expect(page).toHaveURL(/#\/$/);
    await expect(page.getByText('สวัสดี ทดสอบ')).toBeVisible();
  }
  assertNoErrors(tracked);
});

test('7. manifest และ icon โหลดได้ภายใต้ base path', async ({ page, request, baseURL }) => {
  const manifestUrl = new URL('manifest.webmanifest', baseURL).toString();
  const manifestRes = await request.get(manifestUrl);
  expect(manifestRes.ok()).toBe(true);
  const manifest = (await manifestRes.json()) as { lang: string; icons: { sizes: string }[] };
  expect(manifest.lang).toBe('th');
  expect(manifest.icons.some((i) => i.sizes === '192x192')).toBe(true);
  expect(manifest.icons.some((i) => i.sizes === '512x512')).toBe(true);

  const faviconRes = await request.get(new URL('favicon.ico', baseURL).toString());
  expect(faviconRes.status()).toBe(200);
  const appleTouchRes = await request.get(
    new URL('apple-touch-icon-180x180.png', baseURL).toString(),
  );
  expect(appleTouchRes.status()).toBe(200);

  await page.goto('/');
});

test('8. ทุก request มี host เป็น localhost:4173 เท่านั้น', async ({ page }) => {
  const hosts = new Set<string>();
  page.on('request', (req) => {
    hosts.add(new URL(req.url()).host);
  });
  await page.goto('/');
  await page.getByLabel('ชื่อเล่นของลูก').fill('ทดสอบ');
  await page.getByRole('button', { name: 'เริ่มใช้งาน' }).click();

  for (const host of hosts) {
    expect(host).toBe('localhost:4173');
  }
});
