import { describe, expect, it, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ProgressProvider } from '@/app/ProgressProvider';
import { createMemoryStore } from '@/store/MemoryStore';
import { Home } from '@/app/routes/Home';
import { strings } from '@/app/strings';

afterEach(() => cleanup());

async function renderHome() {
  render(
    <ProgressProvider createStoreForTest={() => Promise.resolve(createMemoryStore())}>
      <Home />
    </ProgressProvider>,
  );
  await screen.findByText('ยินดีต้อนรับ');
}

describe('Home', () => {
  it('สร้างผู้เรียนใหม่แล้วเห็นคำทักทาย', async () => {
    const user = userEvent.setup();
    await renderHome();
    const input = screen.getByLabelText('ชื่อเล่นของลูก');
    await user.type(input, 'ทดสอบ');
    await user.click(screen.getByRole('button', { name: 'เริ่มใช้งาน' }));
    expect(await screen.findByText('สวัสดี ทดสอบ')).toBeInTheDocument();
  });

  it('ปุ่มกดไม่ได้เมื่อชื่อเล่นว่าง', async () => {
    await renderHome();
    const button = screen.getByRole('button', { name: 'เริ่มใช้งาน' });
    expect(button).toBeDisabled();
  });

  it('แสดงเมนูบทเรียนครบทุกเรื่อง แยก 2 กลุ่ม และชี้ไปยังไฟล์ที่มีจริง', async () => {
    const user = userEvent.setup();
    await renderHome();
    await user.type(screen.getByLabelText('ชื่อเล่นของลูก'), 'ทดสอบ');
    await user.click(screen.getByRole('button', { name: 'เริ่มใช้งาน' }));
    await screen.findByText('สวัสดี ทดสอบ');

    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'เรียนตามห้อง',
      'เสริมทักษะ',
    ]);
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href') ?? '');
    const folders: string[] = strings.menu.flatMap((g) => g.topics.map((t) => t.folder));
    expect(hrefs).toEqual(folders.map((f) => `${import.meta.env.BASE_URL}topics/${f}/index.html`));
    const pages = import.meta.glob('/public/topics/*/index.html', { query: '?url' });
    expect(Object.keys(pages).sort()).toEqual(
      folders.map((f) => `/public/topics/${f}/index.html`).sort(),
    );
  });
});
