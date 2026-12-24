# Project Status

- อัปเดตล่าสุด: 2026-12-24
- เว็บ: https://mayfender.github.io/Learning-Platform/
- Repo: https://github.com/mayfender/Learning-Platform

> อัปเดตไฟล์นี้ทุกครั้งที่งานเปลี่ยนสถานะ ข้อ "สถานะตอนนี้" และ "ขั้นถัดไป" ต้องตรงกับความจริงเสมอ ประวัติเพิ่มไว้ท้ายไฟล์ ห้ามลบ

## สถานะตอนนี้

**ขึ้นเว็บแล้ว:** โจทย์และเฉลย 210 ข้อของ `skill-add-subtract` อยู่ในบล็อก JSON `<script type="application/json" id="problems">` ส่วนบนของ HTML แต่ละหน้า แก้มือได้ เปิดไฟล์ตรงๆ ได้ มีการตรวจเฉลยตอนเปิดหน้า: ถ้าข้อไหนเฉลยไม่ตรงกับ `a op b` ข้อนั้นจะไม่รับคำตอบและขึ้นข้อความ "ข้อนี้มีปัญหา กรุณาแจ้งคุณพ่อ" (ข้อความยังไม่ผ่าน Learning Designer) เมื่อแก้โจทย์ต้องเพิ่ม `LESSON_VERSION` ของหน้านั้นด้วย (commit `2e15992`, `53cf88f`)

**ขึ้นเว็บแล้ว รอพ่อทดลอง: ระบบสรุปและแก้ข้อที่ผิด (REVIEW-01)** [REVIEW-01](lessons/REVIEW-01-recap-and-retry.md) อนุมัติแล้ว 2026-12-24 ใช้กับทุกแบบฝึกหัดทุกวิชา ทำแล้วใน `skill-add-subtract` หน้า 01–07 (commit `af9b162`, `d37c277`) ลูกเห็นสรุปถูก/ผิดเมื่อทำครบชุด กดดูข้อที่ผิดและแก้ได้ คำตอบแรกใน Sheet ไม่ถูกแก้ การแก้แต่ละครั้งเป็นแถวใหม่ ต้องมีคอลัมน์ `isRetry`, `sawAnswer`, `attempts`, `round` ใน Sheet (พ่อเพิ่มแล้ว) ยังไม่ได้ทำสถานะรายหน้าในหน้ารวม (กำลังทำ) และยังไม่ได้ทำกับหน้าอื่นทุกเรื่อง

**ขึ้นเว็บแล้ว:** หน้าแรกเมนูรวมของทุกเรื่อง และลบ DX-ADD, หน้า parent, dev manipulatives (2026-12-23, merge `e47e092`) การลบยังรวมถึงการกดค้างโลโก้, การสลับธีม และ `tests/acceptance/` ตามที่ Builder ลบไว้

**เพิ่งเสร็จ:** ADD-05 "แยกสิบ แยกหน่วย" (2026-10-05)
- ✅ Learning Designer เขียน Lesson Spec ครบ (90 ข้อ, ชุด 1-9, ตรวจเฉลยแล้ว)
- ✅ Builder สร้าง HTML complete (Canvas 2D วาด แท่ง+เม็ด, Anime.js จาก CDN, 90 ข้อ ทั้ง 9 ชุด, set navigation)
- ✅ Data storage: Google Sheet ผ่าน Apps Script webhook (ข้อมูลบันทึกจริงแล้ว)
- ✅ Deploy: https://mayfender.github.io/Learning-Platform/topics/addition/05-split-tens-ones.html
- 🔄 ถัดไป: ลูกเรียน → ข้อมูลไปยัง Google Sheet → Designer วิเคราะห์

**กำลังทำ:** เรื่อง "ร้อยละหรือเปอร์เซ็นต์" (ตามหน่วยการเรียนรู้ที่ 7 หนังสือ ป.5 เล่ม 2) — Learning Designer เขียน Lesson Spec PCT-00 ถึง PCT-07 ใน `docs/lessons/` สถานะ "รออนุมัติ" ยังไม่ commit รอพ่อตอบคำถาม 3 ข้อและส่งรูปหน้า 1–38 เพื่อยืนยันโจทย์กับหนังสือ

**ขึ้นเว็บแล้ว รอพ่อทดลอง: เสริมทักษะ "ฝึกบวกลบ" ด้วยแผนผังแยกเลขแบบแตะ (number bonds):** [SKL-AS-02](lessons/SKL-AS-02-number-bonds.md) (lessonVersion 3, ฉบับใช้งานคือ commit `a082f64`) เปลี่ยนตัวช่วยบนจอของ SKL-AS-01 ทั้ง 7 หน้า (`public/topics/skill-add-subtract/`) ให้เป็น bond แบบแตะ ลบกล่อง 10 ช่องและแผนผังเติมช่องออกแล้ว โจทย์และเฉลยเหมือน SKL-AS-01 เดิม พ่ออนุมัติให้ทำ P1 ก่อน และอนุมัติให้ทำ P2–P7 ต่อ commit `ddf8952` `6ce3f5a` push เข้า main แล้ว (deploy) ข้อเสนอของ Designer ที่พ่อยังไม่ได้ยืนยัน: บอกว่ารวมได้เท่าหรือยัง, พิมพ์อย่างเดียว, ไม่มีเสียง, โจทย์ลบแตกได้ทั้งตัวตั้งและตัวลบ, จำกัด 4 ครั้งต่อตัวเลข ยังไม่ได้ยืนยันว่า Google Sheet รับคอลัมน์ `usedBond`, `bonds` ได้ ไม่มีข้อมูลทดสอบเข้า Sheet

**ขึ้นเว็บแล้ว รอพ่อทดลอง (ฉบับก่อนหน้า):** กลุ่มเสริมทักษะ "ฝึกบวกลบเป็นชุดเลข" สัปดาห์ที่ 1 ([SKL-AS-01](lessons/SKL-AS-01-add-subtract-week1.md), 7 หน้า หน้าละ 30 ข้อ) — โจทย์และเฉลยเดิม ฉบับแก้ครั้งที่ 2 (ลำดับแถว แยก→สิบ→หน่วย→รวม, แบบจำลองเฉพาะ 15 ข้อ, ข้อไม่ข้ามสิบ 10 ข้อ, lessonVersion 2) commit 3fc061c, ปุ่มส่งออกผลถูกลบด้วย fa71b65 ตัวช่วยบนจอถูกแทนด้วย SKL-AS-02 ข้างบนแล้ว (ยังไม่ได้ยืนยันว่าคอลัมน์ใน Sheet รับได้) กลุ่มนี้แยกจาก "เรียนตามห้อง" และไม่เชื่อมกัน

**ขึ้นเว็บแล้ว รอพ่อทดลอง (push แล้ว):** วิชาภาษาอังกฤษ กลุ่มเสริมทักษะ เรื่อง "The 12 Tenses" ([ENG-TENSE-01](lessons/ENG-TENSE-01-twelve-tenses.md): mind map 1 หน้า + แบบฝึกหัด 6 หน้า หน้าละ 20 ข้อ) Builder สร้างที่ `public/topics/english-tenses/` ตามสเปคที่พ่ออนุมัติ 2026-12-23 เปิดตรวจใน Chromium และเล่นครบ 120 ข้อผ่านสคริปต์แล้ว (กัน webhook ไว้ ไม่มีข้อมูลทดสอบเข้า Sheet) ยังไม่ได้ยืนยันว่า Google Sheet รับข้อความและคอลัมน์ใหม่ (itemType, tense, misconception, openedMap) สเปคยังไม่ commit

**ขึ้นเว็บแล้ว รอพ่อทดลอง (push แล้ว):** กลุ่มเสริมทักษะ "ท่องจำสูตรคูณ แม่ 2 ถึงแม่ 12" ([SKL-MUL-01](lessons/SKL-MUL-01-times-tables.md), หน้าแม่ 11 หน้า + หน้าคละ 2 หน้า หน้าละ 30 ข้อ รวม 390 ข้อ) พ่อมอบให้ Learning Designer ตัดสินข้อที่ค้าง 3 ข้อ (§9): หน้าละแม่ + คละ 2 หน้า, เรียงแม่ 2 → 12, ลูกกดเปิดตารางเองได้ตั้งแต่ข้อ 12 Builder สร้างที่ `public/topics/skill-multiplication/` (13 หน้า + หน้ารวม) เล่นผ่านสคริปต์ใน Chromium ครบทุกหน้า หน้าละ 2 รอบ (กัน webhook ไว้ ไม่มีข้อมูลทดสอบเข้า Sheet) ยังไม่ได้ยืนยันว่า Google Sheet รับคอลัมน์ itemType, position, openedTable สเปคยังไม่ commit

## Milestones

| Milestone | สถานะ | เอกสาร | หมายเหตุ |
|---|---|---|---|
| M0 โครงโปรเจกต์ | ✅ เสร็จ, deploy แล้ว | [specs/M0-scaffold.md](specs/M0-scaffold.md) | AC 12/13 เหลือ AC7 (ติดตั้ง PWA และใช้ offline บนอุปกรณ์จริง) |
| M1 แบบทดสอบวินิจฉัย DX-ADD | ✅ เสร็จ, deploy 2026-09-30 | [lessons/DX-ADD-diagnostic.md](lessons/DX-ADD-diagnostic.md) · [specs/DX-ADD-diagnostic.md](specs/DX-ADD-diagnostic.md) | Test Plan: [test-plans/DX-ADD.md](test-plans/DX-ADD.md) · รายงาน: [รอบ 1](test-reports/DX-ADD-2026-09-29.md), [รอบ 2](test-reports/DX-ADD-2026-09-30.md) |
| M2 บทเรียนแรก ADD-04 | ❌ ยกเลิก 2026-10-02: พ่อทดลองแล้วเห็นว่าง่ายเกินไป ใช้งานไม่ได้ ลบเอกสารและ branch ออกจาก repo (commit เดิมยังเรียกได้ที่ `refs/pull/1/head`) แทนที่ด้วย ADD-05 | — | ADR-0006 และ ADR-0008 ที่ได้จากงานนี้ยังใช้ต่อ |
| M3+ บทเรียนถัดไป, Leitner, อุปกรณ์จำลองชิ้นอื่น | ⏳ | — | |

## สถานะเอกสาร

| เอกสาร | สถานะ |
|---|---|
| [math-learning-plan.md](math-learning-plan.md) | ใช้งาน (ข้อ 7.2 ชี้ไปที่เว็บแอปแล้ว) |
| [architecture/overview.md](architecture/overview.md) | ใช้งาน |
| ADR-0001 ถึง 0005, 0007 | ยอมรับ (0007 แก้ 2026-09-30: ตัด iPad) |
| ADR-0006 ระบบทบทวน Leitner | ยอมรับ แต่ยังไม่ได้ใช้ (ใช้กับแอป React เท่านั้น ยังไม่ผูกกับหน้า HTML ของ Builder จนกว่าพ่อสั่ง) |
| Lesson Spec DX-ADD | อนุมัติแล้ว 2026-09-29 (ชี้แจง §4 เมื่อ 2026-09-30) |
| Tech Spec M0 | เสร็จ |
| Tech Spec DX-ADD | เสร็จ (มี §3.3.1 กันแตะเบิ้ล 400ms เพิ่ม 2026-09-30) |
| Test Plan / Test Report DX-ADD | รอบ 2 ผ่าน |
| [roles/](../roles/README.md) | 2 role ใช้งาน: Learning Designer, Builder (สร้าง HTML single page บน main ไม่มี mockup/branch/PR/เทสต์) · role เดิมปิดใช้งานที่ `roles/disabled/` |

## การตัดสินใจสำคัญ (ของเจ้าของโปรเจกต์)

| วันที่ | การตัดสินใจ |
|---|---|
| 2026-09-29 | แบ่งงาน 3 role: Designer (Opus), Architect (Sonnet), Developer (Sonnet) (ต่อมาเพิ่ม Tester) |
| 2026-09-29 | Static web + เก็บข้อมูลในเครื่อง (IndexedDB) ไม่ใช้ Claude Artifact และไม่ใช้ cloud DB |
| 2026-09-29 | AI เขียนโค้ดเป็นหลัก ใช้ React + TypeScript |
| 2026-09-29 | รองรับแท็บเล็ต Android, มือถือ, คอมพิวเตอร์ และ iPad |
| 2026-09-29 | Repo เป็น public และ host บน GitHub Pages ไม่ใช้ custom domain |
| 2026-09-29 | อนุมัติ DX-ADD v2: ไม่บอกถูก/ผิดระหว่างทำ, ข้ามด่าน 5 ถ้าด่าน 4 ถูก ≤ 1 ข้อ |
| 2026-09-29 | รับข้อเสนอ D1–D15 ของ Architect ใน Tech Spec DX-ADD ทั้งหมด |
| 2026-09-29 | เพิ่ม role Tester (Sonnet) ทำงานอิสระจาก Developer: ออกแบบเทสต์จาก spec โดยไม่อ่านโค้ด |
| 2026-09-29 | ชื่อแอปชั่วคราว "บทเรียนคณิตศาสตร์" (ชื่อสั้น "คณิต") และ icon ten-frame สีส้ม |
| 2026-09-29 | ให้ Tester ตรวจก่อน deploy ทุกครั้ง และลดขอบเขต acceptance: เทสต์ตรรกะที่ยาวรันเฉพาะ desktop ส่วนเรื่องที่ขึ้นกับอุปกรณ์รันครบ |
| 2026-09-30 | ตัด iPad ออกจากชุดทดสอบ (ลูกไม่ใช้ iPad) ทดสอบเฉพาะ Chrome บนแท็บเล็ต Android, มือถือ และคอมพิวเตอร์ ส่วน iPad ใช้ได้แบบ best-effort |
| 2026-10-02 | ยกเลิก ADD-04 ปิดทุก role ยกเว้น Learning Designer เพิ่ม Builder (UX/UI + Developer) งานเป็น "เรื่อง" ทำเป็น HTML single page ที่ `public/topics/<เรื่อง>/NN-<ชื่อ>.html` ทำบน `main` ตรงๆ ไม่มี mockup/branch/PR/เทสต์ พ่อทดสอบเอง ผลของลูกเก็บในเครื่องและส่งออกเป็น JSON ให้ Designer (ห้าม commit) |

## งานค้าง / รอคำตอบ

- ✅ **2026-10-05:** Builder แก้ไข ADD-05 เพื่อให้ส่งข้อมูลไปยัง Google Sheet (ใช้ Google Apps Script webhook) ตรวจแล้ว localStorage ยังคง work, webhook URL ตั้งค่าผ่าน `window.GOOGLE_SHEETS_WEBHOOK_URL` หรือ localStorage, รอพ่อจัดการ Apps Script และให้ URL
- สำหรับตัวเลือกอื่น: ตัวเลือก A (API key) และ C (Google Forms) ยังใช้ได้ หากพ่อต้องการเปลี่ยน

- [x] ลูกทำ DX-ADD แล้วพ่อ export ไฟล์ผลส่งให้ Designer (ได้รับ 2026-09-30 ห้าม commit ไฟล์นี้)
- [x] พ่อตอบคำถามของ Designer แล้ว (2026-09-30): ลูกใช้นิ้วและขยับปาก, เลือกวิธีคิดเอง, เริ่มซ้ำเพราะพ่ออธิบายข้อแรก, เห็นด้วยกับทางเลือก B
- [x] พ่ออนุมัติ Lesson Spec ADD-04 และเกณฑ์ ADR-0006 ที่เสนอใน §6 (2026-09-30)
- [x] พ่ออนุมัติเพิ่มหน้าตัวอย่างก่อนข้อ 1.1 ของ DX-ADD ([Lesson Spec §8.2.1](lessons/DX-ADD-diagnostic.md)) รอ Architect ทำ Tech Spec ส่วนเพิ่ม
- [x] Architect เขียน Tech Spec ADD-04 (ถูกลบแล้ว) (ร่าง), [ADR-0008](architecture/adr/0008-event-log-order-time-and-fields.md), แก้ ADR-0006 เป็นยอมรับ และเพิ่ม [DX-ADD §14](specs/DX-ADD-diagnostic.md) แล้ว (2026-09-30) Designer ตอบคำถามแล้ว รอ Architect แก้ตามคำตอบและพ่อดูภาพรวม
- [x] DX-1..DX-5 (DX-ADD ส่วนเพิ่ม) เสร็จและผู้ประสานงานตรวจแล้ว (2026-09-30): lint ผ่าน, unit 310/310, e2e 37 ผ่าน/8 ข้าม, acceptance 142 ผ่าน/0 ไม่ผ่าน (194 ข้ามตามขอบเขต), ลองเล่นใน dev (StrictMode) เห็นตัวอย่าง 3 จุดค้าง → ลองเอง 2 จุด → เฉลยภาพ → ข้อ 1.1 (7 จุด) ไม่มี event ของตัวอย่าง และข้อ 5.4 อยู่ก่อน session.completed ยังไม่ push (รอพ่อตัดสิน)
- [x] Architect (ผู้ประสานงาน) ตัดสินข้อสงสัยของ Developer/Tester แล้ว ([DX-ADD spec §16](specs/DX-ADD-diagnostic.md)): compareEvents อยู่ store, เพิ่ม `data-dot` ใน TenFrame ตอน T2, ขั้นเฉลยภาพยอมรับตามที่ทำ, `at` ล้ำ `answeredAt` ไม่กี่ ms ยอมรับ
- [x] push DX-ADD ส่วนเพิ่มขึ้นเว็บแล้ว (พ่ออนุมัติ 2026-09-30, commit 7ad2f92)

## ขั้นถัดไป

1. พ่อแจ้ง "เรื่อง" แรกให้ Learning Designer (เช่น ฝึกการบวก เน้นเลข 2 หลักขึ้นไป) ผ่านผู้ประสานงาน
2. Designer ออกแบบบทเรียนและสไตล์ แล้วเขียน Lesson Spec (ไฟล์ผลของลูกจาก DX-ADD ที่เคยส่งแล้วใช้อ้างอิงได้ ห้าม commit) → พ่ออนุมัติ
3. Builder สร้างหน้า HTML ที่ `public/topics/<เรื่อง>/` → พ่อทดสอบ → ลูกเรียน → พ่อส่งออกผล JSON ให้ Designer
4. ประเด็นที่ยังเปิด: Builder ควร commit ในเครื่องก่อนแล้วให้ผู้ประสานงานตรวจก่อน push หรือไม่ (push = deploy)

## ประวัติ

| วันที่ | เหตุการณ์ |
|---|---|
| 2026-09-29 | สร้างไฟล์ role 3 ไฟล์ และคัดลอกแผนเข้าโปรเจกต์ |
| 2026-09-29 | ตัดสิน ADR-0001 ถึง 0007 และเขียน Architecture Overview |
| 2026-09-29 | สร้าง repo public บน GitHub |
| 2026-09-29 | Designer เขียน Lesson Spec DX-ADD v2 และพ่ออนุมัติ |
| 2026-09-29 | Architect เขียน Tech Spec M0 และ DX-ADD |
| 2026-09-29 | Developer ทำ M0 เสร็จ (lint ผ่าน, unit 53/53, e2e 32/32) CI ผ่าน และ deploy ขึ้น GitHub Pages |
| 2026-09-29 | เริ่ม M1 (DX-ADD) ในบท Developer |
| 2026-09-29 | Developer ส่ง M1 (unit 257/257, e2e 39 ผ่าน) Designer ตรวจเนื้อหาตรง Lesson Spec แต่ Architect ลองเล่นจริงแล้วพบว่าแฟลช ten-frame ไม่แสดงจุด จึงส่งกลับแก้ พร้อมให้เพิ่มเทสต์และปรับ outbox ให้ flush จนคิวว่าง |
| 2026-09-29 | Architect ตรวจรอบ 2: แฟลชแก้แล้ว แต่พบ event ถูกบันทึกซ้ำ 2 เท่า (StrictMode) จึงส่งกลับแก้อีกรอบ |
| 2026-09-29 | เพิ่ม role Tester และปรับลำดับงานใน roles/README.md และ CLAUDE.md |
| 2026-09-29 | Developer แก้บั๊ก event ซ้ำ (ย้าย side effect ออกจาก setState updater) Architect ยืนยันบน dev server ว่าได้ 20/1/1 event, unit 262/262, e2e 44 ผ่าน ตรวจผ่านทั้ง Architect และ Designer |
| 2026-09-29 | Tester ตรวจ M1 รอบ 1 (acceptance 97 เคส ตามขอบเขตที่ลด: production 119 ผ่าน/12 ไม่ผ่านต่อ project, dev TC-20 ผ่าน; ชุดเต็มก่อนลดขอบเขต 196/21) เนื้อหา คณิตศาสตร์ event และแฟลชผ่านหมด แต่พบ Major 2 (แตะซ้ำที่ตัวเลือกวิธีคิดบนอุปกรณ์แนวตั้ง, dark mode ไฮไลต์บันไดอ่านไม่ออก) และ Minor 2 → ปล่อยไม่ได้ ส่งกลับ Developer |
| 2026-09-30 | Architect ไม่รับวิธีกันแตะเบิ้ลแบบตำแหน่ง 16px/250ms และกำหนดกฎใหม่ใน Tech Spec §3.3.1 (ไม่รับ input 400ms หลังเปลี่ยนหน้า) Developer กำลังแก้ |
| 2026-09-30 | ตัด project ipad ออกจาก Playwright และ CI ติดตั้งเฉพาะ Chromium (ADR-0007) |
| 2026-09-30 | Tester ทดสอบซ้ำ M1 รอบ 2 (commit 0b8bfe1, matrix 3 project): BUG-01–04 และ S1–S3 แก้แล้ว, acceptance 124 ผ่าน/0 ไม่ผ่าน, lint ผ่าน, vitest 270/270 → ปล่อยได้ ส่งต่อ Architect |
| 2026-09-30 | Designer ตอบคำถามของ Tester: Q1 (เงื่อนไข "ด่าน 5 ถูกข้าม" ในแถว 5 ตั้งใจใส่กันไว้ ไม่มีผล), Q2 (ชี้แจงใน Lesson Spec §4 ว่าตารางรายข้อคือคำตัดสินสุดท้าย), Q7 (ข้อความหน้าพ่อตาม D13 ยอมรับ) |
| 2026-09-30 | M1 ผ่าน Architect และ Designer แล้ว push เพื่อ deploy |
| 2026-09-30 | CI ผ่านทุกขั้น (lint, test, e2e, acceptance, build) และ deploy M1 ขึ้นเว็บแล้ว |
| 2026-09-30 | ตรวจเอกสารสำหรับส่งต่อ session: CLAUDE.md เพิ่มหน้าที่ผู้ประสานงานและบทเรียนจาก M1, overview เพิ่ม acceptance, roles/README เพิ่มผู้ประสานงาน |
| 2026-09-30 | พ่ออนุมัติ Lesson Spec ADD-04 และหน้าตัวอย่างของ DX-ADD Architect เขียน Tech Spec ADD-04 (แบ่งส่งมอบ 2 รอบ) และพบสาเหตุบั๊กลำดับ event (ตัวประทับ `at` ซ้ำ ms + `listEvents` เรียงตาม id สุ่ม) Designer ตอบคำถามที่บล็อก: Q3, Q8, Q9, Q11, Q14 แก้ Lesson Spec ตามนั้น |
| 2026-09-30 | พ่อกำหนด Branch และ PR: task ใหม่ให้ Architect สร้าง feature branch ของทีม, Developer เปิด PR เมื่อเสร็จและ comment รายละเอียด, Tester รับ PR เป็นงานถัดไปและ comment ผล, ผู้ประสานงาน merge เมื่อผ่านและพ่ออนุมัติ (อัปเดต CLAUDE.md, roles/*, ใช้กับ task ใหม่ ส่วน ADD-04 ที่กำลังทำอยู่ทำต่อบน `main` ในเครื่องจนจบรอบนี้) |
| 2026-09-30 | พ่อเปลี่ยน workflow: งานของทุก role (รวม Designer) ทุกชิ้นให้ spawn agent ของ role นั้น จบแล้วกลับมารายงานที่ session หลักและรอคำสั่งพ่อ ไม่ส่งต่อ role ถัดไปเอง (อัปเดต CLAUDE.md และ roles/README.md) |
| 2026-09-30 | ลูกทำ DX-ADD ครบ 20 ข้อ พ่อ export ผลให้ Designer วิเคราะห์ (แอปแนะนำขั้น 2 ตามกฎข้อ 2) Designer พบว่าเกณฑ์เวลาเริ่มต้นอาจเข้มเกินไปและมีข้อสังเกตเรื่อง log 2 จุดที่ต้องแจ้ง Architect กำลังคุยทิศทาง M2 กับพ่อ |
| 2026-10-02 | พ่อสั่งยกเลิก ADD-04: ปิด PR 1, ลบ branch feature/ADD-04-make-ten และลบ Lesson Spec/Tech Spec ของ ADD-04 ออกจาก main (โค้ดรอบ 1 อยู่แค่บน branch จึงไม่เคยเข้า main) |
| 2026-10-02 | พ่อวางระบบ role ใหม่: ปิดทุก role ยกเว้น Learning Designer และเพิ่ม Builder (UX/UI + Developer) รับงานต่อจาก Learning Designer, ล้างงานค้างทั้งหมด (ลบ branch ADD-05 และรายการค้างใน STATUS) เริ่มใหม่ |
| 2026-10-02 | พ่อกำหนดวิธีทำงานของ Builder: งานเป็น "เรื่อง" (เช่น ฝึกการบวก) Builder รับ requirement จาก Learning Designer แล้วออกแบบและสร้าง HTML single page เลย (ไม่มี mockup) ชื่อไฟล์ขึ้นต้นด้วยเลขลำดับ ที่ `public/topics/<เรื่อง>/` import JS library จาก CDN ได้ ไม่เขียนเทสต์ พ่อทดสอบเอง ทำบน `main` ตรงๆ ไม่แยก branch/PR |
| 2026-10-05 | พ่อสั่งให้เปลี่ยนเก็บข้อมูลจาก localStorage เป็น Google Sheet Builder integrate Google Apps Script webhook (3068420) ข้อมูลเข้า Sheet เรียบร้อย ✅ |
| 2026-11-04 | พ่อเริ่มเรื่องร้อยละตามหนังสือเรียน (ป.5 เล่ม 2 หน่วยที่ 7) Learning Designer ร่าง Lesson Spec PCT-00 ถึง PCT-07 สถานะรออนุมัติ |
| 2026-10-02 | Builder ทำหน้า HTML ADD-05 เสร็จ (`public/topics/addition/01-split-tens-ones.html`): เช็คก่อน, ตอน 1 (A1–A3), ตอน 2 (B1, เติมให้เต็มกล่อง, B2), Number Talks, ชุดฝึก, ปริศนา C1/C2, บันทึกผลใน localStorage (`lp:addition:01`) และปุ่มส่งออก JSON ในส่วน "สำหรับพ่อ" ตรวจเองในเบราว์เซอร์แล้ว รอพ่อทดสอบ |
| 2026-10-02 | พ่อสรุป workflow: พ่อแจ้งหัวข้อให้ Learning Designer → Designer ออกแบบบทเรียนและสไตล์ แล้วส่ง requirement ให้ Builder → Builder สร้าง SPA (HTML single page) → พ่อทดสอบ → ลูกเรียนและทำแบบฝึกหัด → เก็บผลไว้ในเครื่องแล้วส่งออกเป็น JSON ให้ Designer วิเคราะห์ (Builder ทำปุ่มส่งออกผลต่อเรื่อง) |
| 2026-12-23 | พ่อแบ่งการเรียนเป็น 2 กลุ่มที่ไม่เชื่อมกัน (เรียนตามห้อง / เสริมทักษะ) และเริ่มกลุ่มเสริมทักษะที่บวกลบ Learning Designer เขียน Lesson Spec SKL-AS-01 (7 หน้า 210 ข้อ ไม่มีหน้าเลขหลักเดียวล้วนตามที่พ่อสั่ง) สถานะรออนุมัติ เอาภาพจางและแฟลชออกจาก math-learning-plan §4.1, §4.3 และเพิ่มบันไดการลบ §5.1 |
| 2026-12-23 | พ่อเริ่มวิชาภาษาอังกฤษ (กลุ่มเสริมทักษะ) เรื่องแรกคือ 12 tenses หน้าที่ลูกเห็นเป็นอังกฤษล้วน Learning Designer เขียน Lesson Spec ENG-TENSE-01 (mind map + 120 ข้อ) และพ่ออนุมัติในวันเดียวกัน |
| 2026-12-23 | Builder สร้างหน้า HTML ENG-TENSE-01 ที่ `public/topics/english-tenses/` รอพ่อทดลอง |
| 2026-12-23 | พ่อขอแบบฝึกท่องจำสูตรคูณแม่ 2 ถึงแม่ 12 (กลุ่มเสริมทักษะ) Learning Designer เขียน Lesson Spec SKL-MUL-01 (13 หน้า 390 ข้อ) พ่อมอบให้ Designer ตัดสินข้อที่ค้าง 3 ข้อ สถานะอนุมัติแล้ว รอ Builder |
| 2026-12-23 | Builder สร้างหน้า HTML SKL-MUL-01 ที่ `public/topics/skill-multiplication/` รอพ่อทดลอง (ยังไม่ push) |
| 2026-12-23 | พ่อสั่งให้เปลี่ยนตัวช่วยบวกลบเป็น number bond แบบแตะ (กดตัวเลขแล้วแตกเป็นวง) และลบกล่อง 10 ช่องทั้งหมด Learning Designer เขียน SKL-AS-02 (รวมโจทย์เดิม SKL-AS-01 ไม่เปลี่ยน) พ่ออนุมัติให้ทำ P1 ก่อนแล้วสั่งทำ P2–P7 Builder ทำ P1–P7 และ push เข้า main แล้ว (`6ce3f5a`) รอพ่อทดลอง ยังไม่ได้ยืนยันคอลัมน์ `usedBond`, `bonds` ใน Sheet |
| 2026-12-23 | PR #2 เมนูหน้าแรก + ลบ DX-ADD, หน้า parent, dev manipulatives merge แล้ว (`e47e092`) พ่อสั่งให้ merge ทั้งหมด |
| 2026-12-23 | พ่อให้แยกโจทย์ skill-add-subtract เป็นบล็อก JSON ในแต่ละหน้า (`2e15992`) และให้ตรวจเฉลยตอนเปิดหน้า แสดงข้อความ "ข้อนี้มีปัญหา กรุณาแจ้งคุณพ่อ" เมื่อเฉลยผิด (`53cf88f`) |
| 2026-12-24 | พ่ออนุมัติแนวคิดสรุปและแก้ข้อที่ผิด ใช้กับทุกแบบฝึกหัดทุกวิชา และเก็บ Google Sheet ไว้ต่อ Learning Designer เขียน REVIEW-01 ตามข้อเสนอของ Designer ทั้งหมด Builder ทำ skill-add-subtract 01–07 (`af9b162`, `d37c277`) |
| 2026-12-24 | พ่อให้ทำสถานะรายหน้าในหน้ารวม และ ADD-05 หน้า 05 กับหน้าร้อยละที่มีข้อความแฟลชยังเป็นงานค้าง |
