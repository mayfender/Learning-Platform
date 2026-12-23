# ENG-TENSE-01: The 12 Tenses (mind map 1 หน้า + แบบฝึกหัด 6 หน้า)

- สถานะ: **อนุมัติแล้ว รอ Builder สร้างหน้า** (พ่ออนุมัติ 2026-12-23)
- lessonVersion: 1
- วิชา / กลุ่ม: ภาษาอังกฤษ · **เสริมทักษะ** (แยกจากกลุ่ม "เรียนตามห้อง" และไม่เชื่อมกัน)
- ผู้เรียน: พูดอังกฤษได้คล่องแล้ว ต้องการเสริม grammar ให้แน่น
- ปริมาณ: หน้า mind map (อ่านอย่างเดียว) + แบบฝึกหัด 6 หน้า หน้าละ 20 ข้อ รวม 120 ข้อ เวลาต่อหน้าประมาณ 10–15 นาที (คาดการณ์ ยังไม่ได้ลองจริง)
- ไฟล์ที่ Builder จะสร้าง: `public/topics/english-tenses/` มี `index.html`, `01-tense-map.html`, `02-tenses.html` ถึง `07-tenses.html` (P1–P6)

**ภาษาในสเปค:** คำอธิบายภาษาไทยเขียนให้พ่อและ Builder เท่านั้น **ทุกอย่างที่ลูกเห็นเป็นภาษาอังกฤษล้วน** ข้อความที่ลูกเห็นมีเฉพาะใน §3 (mind map), §5 (ข้อความบนหน้าจอ) และคอลัมน์โจทย์ ตัวเลือก เฉลย Tense และ Why ใน §6 รหัส E1–E11 ไม่แสดงให้ลูกเห็น ตั้ง `<html lang="en">`

## 1. เป้าหมาย

หลังจบชุดนี้ ลูกจะ
1. เห็นว่า 12 tenses เกิดจาก 3 เวลา (past, present, future) × 4 แบบ (simple, continuous, perfect, perfect continuous) ไม่ใช่ 12 เรื่องที่ต้องท่องแยกกัน
2. เขียนรูปกริยาของแต่ละ tense ได้ถูก ทั้งบอกเล่า ปฏิเสธ และคำถาม
3. เลือก tense จากความหมายของประโยคได้ โดยเฉพาะคู่ที่คล้ายกัน

พ่อเป็นคนดูผลเอง ระบบไม่ตัดสินว่าผ่านหรือคล่อง

## 2. ความผิดที่คาดว่าจะเจอ (สำหรับพ่อและ Designer)

| รหัส | ความผิด | ตัวอย่างที่ผิด |
|---|---|---|
| E1 | ลืม -s ของ he/she/it, เติม -s เกิน หรือใช้ do/does ไม่ตรงประธาน | My sister brush her teeth. |
| E2 | รูป be + -ing ไม่ครบหรือไม่ตรงประธาน | He washing the car. |
| E3 | สลับ simple กับ continuous | Look! It rains. |
| E4 | ใช้ present perfect กับเวลาที่จบไปแล้ว | I have visited her last Sunday. |
| E5 | ใช้กริยาช่อง 3 ผิด | He has broke his leg. |
| E6 | ใช้ past ซ้อนหลัง did | She didn't went. |
| E7 | ไม่แสดงว่าอะไรเสร็จก่อน (perfect กับ simple) | By the time you wake up, I will leave. |
| E8 | ใช้ผิดระหว่าง perfect, perfect continuous และรูปที่ไม่ใช่ perfect เมื่อพูดถึง "นานเท่าไร" หรือ "กี่ครั้งแล้ว" | We live here since 2019. |
| E9 | รูปหลัง will ผิด หรือใส่ will หลัง when | when I will get home |
| E10 | ใช้ -ing กับกริยาบอกสภาวะ | I am understanding. |
| E11 | อยู่ผิดเวลา (เช่น ใช้ present ในเรื่องอดีต) | Nina drops her glass, and it broke. |

## 3. หน้า 01: Mind map (อ่านอย่างเดียว ไม่มีคำถาม ไม่บันทึกผล)

### 3.1 โครงภาพ
- ตรงกลาง: **THE 12 TENSES** แตกเป็น 3 กิ่งใหญ่คนละสี: **PAST**, **PRESENT**, **FUTURE** แต่ละกิ่งมี 4 กิ่งย่อยเรียงเหมือนกันเสมอ: simple → continuous → perfect → perfect continuous
- **ข้อมูลทั้ง 12 กิ่งแสดงครบและค้างบนจอ** ไม่ต้องกดเพื่อเปิด ไม่มีภาพที่หายเอง
- จอกว้างวางเป็น mind map มีเส้นเชื่อม 3 กิ่งเรียงกันเพื่อให้เทียบแบบเดียวกันข้ามเวลาได้ จอมือถือเรียงกิ่งลงมาแนวตั้งโดยยังมีเส้นเชื่อม ไม่มี scroll แนวนอน
- ทุกกิ่งใช้กริยาเดียวกัน (write – wrote – written) และประธานเดียวกัน (Mia) เพื่อให้เห็นว่าอะไรเปลี่ยน เน้นสีเฉพาะส่วนกริยาในตัวอย่าง
- แต่ละกิ่งมี: ชื่อ, เส้นเวลาเล็ก, `Use`, `Form` (+ − ?), `Examples` (+ − ?), `Clue words`
- เส้นเวลาเป็น**ภาพชิ้นใหม่** เพราะภาพหลักเดิมเป็นภาพคณิตศาสตร์: เส้นตรงมีคำว่า `NOW` ตรงกลาง จุด ● คือการกระทำทั้งก้อน เส้นคลื่น ∿ คือกำลังทำต่อเนื่อง และขีด | คือเวลาที่ใช้เทียบ

### 3.2 กล่องหลัก (อยู่ใกล้ตรงกลาง อ่านก่อน)

> **How the names work**
>
> The first word of the name tells you the time: **past**, **present** or **future**.
>
> The rest tells you how to look at the action:
> - **Simple** – the whole action, a habit or a fact.
> - **Continuous** (be + -ing) – the action is in progress.
> - **Perfect** (have + past participle) – the action happened before a point in time, or links to it.
> - **Perfect continuous** (have been + -ing) – the action goes on up to a point in time. We often say how long.

### 3.3 กิ่ง PAST

| | Past simple | Past continuous | Past perfect | Past perfect continuous |
|---|---|---|---|---|
| **Use** | A finished action at a finished time. | An action in progress at a moment in the past. | The earlier of two past actions. | An action that went on up to a moment in the past. It often says how long. |
| **Form +** | subject + past verb | subject + was / were + verb-ing | subject + had + past participle | subject + had been + verb-ing |
| **Form −** | subject + did not + base verb | subject + was / were not + verb-ing | subject + had not + past participle | subject + had not been + verb-ing |
| **Form ?** | Did + subject + base verb? | Was / Were + subject + verb-ing? | Had + subject + past participle? | Had + subject + been + verb-ing? |
| **Example +** | Mia **wrote** a story yesterday. | Mia **was writing** a story at eight o'clock last night. | Mia **had written** the story before Dad came home. | Mia **had been writing** for an hour when Dad came home. |
| **Example −** | Mia **did not write** a story yesterday. | Mia **was not writing** a story at eight o'clock last night. | Mia **had not written** the story before Dad came home. | Mia **had not been writing** for long when Dad came home. |
| **Example ?** | **Did** Mia **write** a story yesterday? | **Was** Mia **writing** a story at eight o'clock last night? | **Had** Mia **written** the story before Dad came home? | **Had** Mia **been writing** for long when Dad came home? |
| **Clue words** | yesterday, last week, two days ago, in 2020 | at eight o'clock last night, while, when | before, already, by the time | for an hour, since, how long … when |
| ภาพเส้นเวลา (คำสั่งให้ Builder) | ● ซ้ายของ NOW | ∿ คร่อม \| ในอดีต | ● อยู่ก่อน \| ในอดีต | ∿ มาจบที่ \| ในอดีต |

### 3.4 กิ่ง PRESENT

| | Present simple | Present continuous | Present perfect | Present perfect continuous |
|---|---|---|---|---|
| **Use** | A habit or a fact. | An action in progress now or around now. | A past action or state that links to now: an experience, a result, or something that is still true. We do not say a finished time. | An action that started in the past and is still going, or has just stopped. It often says how long. |
| **Form +** | subject + base verb (he / she / it: add -s or -es) | subject + am / is / are + verb-ing | subject + have / has + past participle | subject + have / has been + verb-ing |
| **Form −** | subject + do / does not + base verb | subject + am / is / are not + verb-ing | subject + have / has not + past participle | subject + have / has not been + verb-ing |
| **Form ?** | Do / Does + subject + base verb? | Am / Is / Are + subject + verb-ing? | Have / Has + subject + past participle? | Have / Has + subject + been + verb-ing? |
| **Example +** | Mia **writes** a story every week. | Mia **is writing** a story now. | Mia **has written** three stories so far. | Mia **has been writing** since two o'clock. |
| **Example −** | Mia **does not write** a story every week. | Mia **is not writing** a story now. | Mia **has not written** a story yet. | Mia **has not been writing** for long. |
| **Example ?** | **Does** Mia **write** a story every week? | **Is** Mia **writing** a story now? | **Has** Mia **written** a story yet? | **Has** Mia **been writing** for long? |
| **Clue words** | every day, always, usually, often, never | now, right now, at the moment, Look! | just, already, yet, ever, never, so far, for, since | for, since, all morning, how long |
| ภาพเส้นเวลา (คำสั่งให้ Builder) | ● หลายจุดห่างเท่ากันตลอดเส้น | ∿ คร่อม NOW | ● ในอดีต มีลูกศรมาถึง NOW | ∿ จากอดีตมาถึง NOW |

### 3.5 กิ่ง FUTURE

| | Future simple | Future continuous | Future perfect | Future perfect continuous |
|---|---|---|---|---|
| **Use** | A prediction, a promise, or a decision you make now. | An action in progress at a moment in the future. | An action that will be finished before a time in the future. | An action that will go on up to a time in the future. It says how long. |
| **Form +** | subject + will + base verb | subject + will be + verb-ing | subject + will have + past participle | subject + will have been + verb-ing |
| **Form −** | subject + will not + base verb | subject + will not be + verb-ing | subject + will not have + past participle | subject + will not have been + verb-ing |
| **Form ?** | Will + subject + base verb? | Will + subject + be + verb-ing? | Will + subject + have + past participle? | Will + subject + have been + verb-ing? |
| **Example +** | Mia **will write** a story tomorrow. | Mia **will be writing** a story at eight o'clock tomorrow. | Mia **will have written** the story by Friday. | By five o'clock, Mia **will have been writing** for three hours. |
| **Example −** | Mia **will not write** a story tomorrow. | Mia **will not be writing** a story at eight o'clock tomorrow. | Mia **will not have written** the story by Friday. | By five o'clock, Mia **will not have been writing** for long. |
| **Example ?** | **Will** Mia **write** a story tomorrow? | **Will** Mia **be writing** a story at eight o'clock tomorrow? | **Will** Mia **have written** the story by Friday? | By five o'clock, **will** Mia **have been writing** for long? |
| **Clue words** | tomorrow, next week, soon, I think, I promise | at this time tomorrow, at eight o'clock tomorrow | by Friday, by then, by the time | by five o'clock … for three hours |
| ภาพเส้นเวลา (คำสั่งให้ Builder) | ● ขวาของ NOW | ∿ คร่อม \| ในอนาคต | ● อยู่ก่อน \| ในอนาคต | ∿ มาจบที่ \| ในอนาคต |

### 3.6 กล่องเสริมท้ายแผนที่

> **Good to know**
> - **Clue words help, but the meaning decides.** Ask: When? Is it finished, or still in progress?
> - **Be is special:** am / is / are, was / were. We say "She **is not** ill" and "**Was** she ill?", with no do or did.
> - **Some verbs do not usually take -ing:** know, like, want, need, understand, believe.
> - **After when, before and by the time**, use the present simple for the future: "I will tell you when the bus **comes**."
> - **There are other ways to talk about the future**, like "be going to". In these pages, we use **will**.
> - **Short forms are fine:** don't, isn't, haven't, won't.

ปุ่มท้ายหน้า: `Start the exercises`

## 4. ลำดับแบบฝึกหัด

### 4.1 การจัดกลุ่ม: เรียงให้คู่ที่คล้ายกันอยู่หน้าเดียวกัน

| หน้า | Tenses | ความต่างที่ลูกต้องเห็น |
|---|---|---|
| P1 | present simple / present continuous | ทำเป็นประจำหรือเป็นความจริง กับ กำลังทำตอนนี้ |
| P2 | past simple / past continuous | จบไปแล้วทั้งก้อน กับ กำลังทำอยู่ตอนที่อีกเรื่องเกิดขึ้น |
| P3 | present perfect / present perfect continuous / past simple | เชื่อมกับตอนนี้ กับ จบในเวลาที่ผ่านไปแล้ว และ "กี่ครั้งแล้ว" กับ "นานเท่าไรแล้ว" |
| P4 | past perfect / past perfect continuous / past simple | อะไรเกิดก่อนในอดีต (ข้อ 12 กับ 13 เป็นคู่เทียบตรงๆ) |
| P5 | future ทั้ง 4 แบบ | จะทำ / จะกำลังทำ / จะเสร็จก่อน / จะทำมานานเท่าไร |
| P6 | คละทั้ง 12 แบบ | เลือกเองโดยไม่รู้ว่าอยู่กลุ่มไหน |

จัดแบบนี้แทนการไล่ทีละ tense เพราะลูกพูดคล่องอยู่แล้ว สิ่งที่ต้องฝึกคือการตัดสินใจระหว่างแบบที่คล้ายกัน ถ้าทั้งหน้ามี tense เดียว ลูกจะเติมรูปเดิมซ้ำโดยไม่ต้องคิดความหมาย

### 4.2 รูปแบบโจทย์

| แบบ | ลูกทำอะไร | P1–P5 | P6 |
|---|---|---|---|
| **Build** | บอกชื่อ tense ให้ ลูกพิมพ์รูปกริยา (ฝึกโครงสร้าง) | ข้อ 1–6 | – |
| **Name** | อ่านประโยคแล้วเลือกชื่อ tense จาก 3 ตัวเลือก | – | ข้อ 1–6 |
| **Choose** | เลือกรูปที่ถูกจาก 3 ตัวเลือก (ตัวเลือกผิดผูกกับ §2) | ข้อ 7–13 | ข้อ 7–10 |
| **Decide** | ไม่บอก tense ลูกดูความหมายแล้วพิมพ์เอง | ข้อ 14–20 | ข้อ 11–20 |

รวม: พิมพ์เอง 75 ข้อ (Build 30, Decide 45) เลือกตอบ 45 ข้อ (Choose 39, Name 6)

### 4.3 จำนวนข้อของแต่ละ tense

| Tense | P1 | P2 | P3 | P4 | P5 | P6 | รวม |
|---|---|---|---|---|---|---|---|
| Past simple | – | 12 | 4 | 3 | – | 1 | 20 |
| Past continuous | – | 8 | – | – | – | 2 | 10 |
| Past perfect | – | – | – | 12 | – | 2 | 14 |
| Past perfect continuous | – | – | – | 5 | – | 1 | 6 |
| Present simple | 10 | – | – | – | 1 | 3 | 14 |
| Present continuous | 10 | – | – | – | – | 1 | 11 |
| Present perfect | – | – | 10 | – | – | 2 | 12 |
| Present perfect continuous | – | – | 6 | – | – | 2 | 8 |
| Future simple | – | – | – | – | 5 | 1 | 6 |
| Future continuous | – | – | – | – | 6 | 2 | 8 |
| Future perfect | – | – | – | – | 5 | 2 | 7 |
| Future perfect continuous | – | – | – | – | 3 | 1 | 4 |

(P5 ข้อ 10 เป็น present simple เพราะฝึกประโยคหลัง when)

## 5. สิ่งที่ลูกเห็นและทำ (แบบฝึกหัดทุกหน้า)

### 5.1 การทำงานของหน้า
- แสดงทีละ 1 ข้อ เรียงตามตาราง §6 **ไม่สุ่ม** ทั้งลำดับข้อและลำดับตัวเลือก ข้อที่ตอบแล้วเลื่อนย้อนดูได้
- ข้อพิมพ์: ช่องว่างอยู่ในประโยค คำในวงเล็บคือกริยาตั้งต้น ถ้ามีหลายคำ เช่น `(not / eat)` หรือ `(your school / start)` ลูกต้องใช้ทุกคำในคำตอบ
- ช่องพิมพ์ต้องปิด autocorrect, autocapitalize, autocomplete และ spellcheck ของเครื่อง เพราะแป้นพิมพ์จะแก้คำตอบให้ลูก
- ปุ่ม `Tense map` เปิดแผนที่ §3 ได้ทุกเมื่อระหว่างทำ และลูกปิดเอง เปิดแล้วคำตอบที่พิมพ์ค้างไว้ไม่หาย
- ตอบข้อละ 1 ครั้ง แก้ได้จนกว่าจะกด `Check` หลังตอบ ผลค้างไว้จนลูกกด `Next`
- หลังตอบแสดง: ประโยคเต็มที่ถูก (เน้นส่วนกริยา) และชื่อ tense ถ้าไม่ตรงให้แสดงคำตอบของลูกด้วย แล้วตามด้วยเหตุผลภาษาอังกฤษ 1 บรรทัดจากคอลัมน์ Why ใน §6 **ทั้งเมื่อตอบตรงและไม่ตรง** (เหตุผลที่เลือกแบบนี้อยู่ใน §10)
- ทุกหน้าเปิดได้อิสระ ไม่ล็อก ออกแล้วกลับมาทำต่อข้อเดิมได้ ทำซ้ำได้ (เก็บเป็นรอบใหม่ ไม่ทับรอบเดิม)
- **ไม่มี** เวลา นาฬิกา คะแนน ระดับ แฟลช ภาพที่หายเอง การวัดความคล่องอัตโนมัติ หรือปุ่มส่งออกผล

### 5.2 ข้อความบนหน้าจอ (ใช้ตามนี้ทุกตัวอักษร)

| ที่ | ข้อความ |
|---|---|
| ชื่อหน้ารวม | `The 12 Tenses` |
| ลิงก์ในหน้ารวม | `Tense map` · `Page 1: Present simple and present continuous` · `Page 2: Past simple and past continuous` · `Page 3: Present perfect and past simple` · `Page 4: Past perfect and past simple` · `Page 5: The four future tenses` · `Page 6: All 12 tenses` |
| บอกตำแหน่ง | `Question 5 of 20` |
| คำสั่ง Build | `Write the verb in this tense:` ตามด้วยชื่อ tense ในคอลัมน์ "แบบ" เช่น `Present simple, negative` |
| คำสั่ง Choose | `Choose the best answer.` |
| คำสั่ง Decide | `Which tense fits? Write the verb in the correct form.` |
| คำสั่ง Name | `Which tense is this?` (ข้อ P6-2 มีกริยา 2 ตัว จึงระบุ `(had packed)` ไว้ท้ายโจทย์) |
| เพิ่มใต้คำสั่ง Decide ที่เป็น future (P5 ข้อ 14–20, P6 ข้อ 14, 17, 18) | `Use will.` |
| ใต้ช่องพิมพ์เมื่อในวงเล็บมี / | `Use all the words in the brackets.` |
| ปุ่ม | `Check` · `Next` · `Tense map` · `Close` · `All pages` |
| ตอบตรง | `✓ Correct` + ประโยคเต็ม + ชื่อ tense + `Why:` และบรรทัด Why ของข้อนั้น |
| ตอบไม่ตรง | `Your answer: …` + `Correct answer: …` (ประโยคเต็ม) + ชื่อ tense + `Why:` และบรรทัด Why ของข้อนั้น |
| จบหน้า | `You have finished all 20 questions.` + ปุ่ม `Do this page again` · `All pages` |
| CDN โหลดไม่ได้ (ถ้าใช้) | `Some pictures could not load. You can still do the exercises.` |

`Use will.` ใน P6 บอกใบ้ว่าเป็น future แต่จำเป็น เพราะถ้าไม่บอก "be going to" ก็ถูกด้วย ลูกยังต้องเลือกเองว่าเป็น future แบบไหน

### 5.3 กติกาตรวจคำตอบที่พิมพ์
1. ก่อนเทียบ: ตัดช่องว่างหัวท้าย รวมช่องว่างซ้อนเป็นช่องเดียว ไม่สนตัวพิมพ์เล็กใหญ่ แปลง ’ เป็น ' และตัด . หรือ ? ท้ายคำตอบ
2. ถูกเมื่อตรงกับ "เฉลย" หรือ "คำตอบอื่นที่รับ" ใน §6 เท่านั้น (รูป n't อยู่ในรายการแล้ว)
3. ถ้าลูกพิมพ์รูปย่อของคำแรกต่อจากประธาน ให้รับด้วย ทั้งกับเฉลยและคำตอบอื่นที่รับ: คำแรกเป็น am → 'm, is/has → 's, are → 're, have → 've, had → 'd, will → 'll เช่น "She ____ ('s been) ill"
4. สะกดผิดนับว่าไม่ตรง (เช่น swiming) เพราะการสะกดรูปกริยาเป็นส่วนหนึ่งของ grammar คำตอบดิบถูกบันทึกไว้ พ่อจึงแยกได้ว่าผิดที่สะกดหรือที่ tense
5. เมื่อคำตอบที่รับเป็นรูปอื่น ให้ขึ้น `✓ Correct` และแสดงประโยคด้วยคำตอบที่ลูกพิมพ์ (รูปมาตรฐานจากรายการ) ชื่อ tense ใช้ตามรูปนั้น: P3-18, P3-20 และ P6-20 รูปอื่นเป็น Present perfect · P4-18 เป็น Past perfect · P5-18 เป็น Future perfect และเปลี่ยนบรรทัด Why เป็น `This is correct too. It tells us how long, up to that time. The -ing form is more common here.`

## 6. โจทย์และเฉลย 120 ข้อ

- ช่องว่างแสดงเป็น \_\_\_\_ รหัสในวงเล็บหลังตัวเลือกผิดคือความผิดตาม §2 **ห้ามแสดงให้ลูกเห็น**
- ตัวเลือกผิดของแบบ Name คือ tense ที่หน้าตาคล้ายกัน จึงไม่มีรหัส
- คอลัมน์ Tense และ Why แสดงหลังตอบเท่านั้น

### P1: Present simple / Present continuous

| ข้อ | แบบ | โจทย์ (ข้อความที่ลูกเห็น) | ตัวเลือก (ตามลำดับที่แสดง) | เฉลย | คำตอบอื่นที่รับ | Tense | Why (แสดงหลังตอบ) |
|---|---|---|---|---|---|---|---|
| 1 | Build — *Present simple* | Leo \_\_\_\_ (watch) football every Sunday. |  | **watches** |  | Present simple | "Every Sunday" shows a habit. With he, she or it, add -s or -es. |
| 2 | Build — *Present simple, negative* | We \_\_\_\_ (not / eat) meat. |  | **do not eat** | don't eat | Present simple | A fact about us, true all the time. Use do not + base verb. |
| 3 | Build — *Present simple, question* | What time \_\_\_\_ (your school / start)? |  | **does your school start** |  | Present simple | A timetable is a fact that repeats. Does takes the -s, so "start" has no -s. |
| 4 | Build — *Present continuous* | The children \_\_\_\_ (swim) in the lake. |  | **are swimming** |  | Present continuous | It is in progress now: are + verb-ing. "Swim" doubles the m. |
| 5 | Build — *Present continuous, negative* | I \_\_\_\_ (not / sleep). |  | **am not sleeping** |  | Present continuous | Not in progress now: am not + verb-ing. |
| 6 | Build — *Present continuous, question* | Why \_\_\_\_ (the baby / cry)? |  | **is the baby crying** |  | Present continuous | It is in progress now. In a question, "is" comes before the subject. |
| 7 | Choose | Water \_\_\_\_ at 100 degrees Celsius. | boils · boil (E1) · is boiling (E3) | **boils** |  | Present simple | This is a fact that is always true, not something in progress now. |
| 8 | Choose | Be quiet! Grandpa \_\_\_\_ right now. | sleeps (E3) · sleeping (E2) · is sleeping | **is sleeping** |  | Present continuous | "Right now" shows it is in progress. "Sleeps" would be a habit. |
| 9 | Choose | My sister \_\_\_\_ her teeth twice a day. | brushes · is brushing (E3) · brush (E1) | **brushes** |  | Present simple | "Twice a day" shows a habit, not something in progress now. |
| 10 | Choose | "Where is Dad?" "He \_\_\_\_ the car at the moment." | washes (E3) · washing (E2) · is washing | **is washing** |  | Present continuous | "At the moment" shows it is in progress. "Washes" would be a habit. |
| 11 | Choose | I \_\_\_\_ what you mean now. Thanks! | am understanding (E10) · understand · understands (E1) | **understand** |  | Present simple | "Understand" is a state, not an action, so it does not usually take -ing. |
| 12 | Choose | In general, \_\_\_\_ at night or in the day? | do owls hunt · are owls hunting (E3) · does owls hunt (E1) | **do owls hunt** |  | Present simple | "In general" asks about a fact. "Owls" is plural, so use do. |
| 13 | Choose | Look! It \_\_\_\_, and we have no umbrella. | rains (E3) · is raining · raining (E2) | **is raining** |  | Present continuous | "Look!" shows it is happening now. "Rains" would be a habit or a fact. |
| 14 | Decide | Look at that monkey! It \_\_\_\_ (climb) up our tree. |  | **is climbing** |  | Present continuous | "Look at that monkey!" shows it is in progress now. |
| 15 | Decide | Cats \_\_\_\_ (not / like) water very much. |  | **do not like** | don't like | Present simple | This is a fact about cats in general. "Like" is a state, so no -ing. |
| 16 | Decide | My mum usually \_\_\_\_ (drive) to work. |  | **drives** |  | Present simple | "Usually" shows a habit. |
| 17 | Decide | Mum usually drives, but right now she \_\_\_\_ (ride) a bike. |  | **is riding** |  | Present continuous | "Usually" shows the habit, but "right now" shows what is in progress. |
| 18 | Decide | Tim can't come to the phone. He \_\_\_\_ (have) a shower at the moment. |  | **is having** |  | Present continuous | "At the moment" shows it is in progress now. |
| 19 | Decide | The sun always \_\_\_\_ (rise) in the east. |  | **rises** |  | Present simple | "Always" shows a fact that never changes. |
| 20 | Decide | "What \_\_\_\_ (you / do) right now?" "I'm making a sandwich." |  | **are you doing** |  | Present continuous | "Right now" asks about an action in progress. |

### P2: Past simple / Past continuous

| ข้อ | แบบ | โจทย์ (ข้อความที่ลูกเห็น) | ตัวเลือก (ตามลำดับที่แสดง) | เฉลย | คำตอบอื่นที่รับ | Tense | Why (แสดงหลังตอบ) |
|---|---|---|---|---|---|---|---|
| 1 | Build — *Past simple* | We \_\_\_\_ (go) to the zoo last Saturday. |  | **went** |  | Past simple | "Last Saturday" is a finished time, so the action is finished too. |
| 2 | Build — *Past simple, negative* | Ben \_\_\_\_ (not / finish) his homework last night. |  | **did not finish** | didn't finish | Past simple | "Last night" is a finished time. After did not, use the base verb. |
| 3 | Build — *Past simple, question* | Where \_\_\_\_ (you / buy) that hat? |  | **did you buy** |  | Past simple | The buying is finished. Did shows the past, so the verb stays "buy". |
| 4 | Build — *Past continuous* | They \_\_\_\_ (play) chess at six o'clock yesterday. |  | **were playing** |  | Past continuous | At six o'clock they were in the middle of the game. |
| 5 | Build — *Past continuous, negative* | I \_\_\_\_ (not / listen) when the teacher called my name. |  | **was not listening** | wasn't listening | Past continuous | It was not in progress at the moment the teacher called. |
| 6 | Build — *Past continuous, question* | What \_\_\_\_ (she / wear) at the party? |  | **was she wearing** |  | Past continuous | This asks what was in progress during the party. "Was" comes before "she". |
| 7 | Choose | She \_\_\_\_ to school yesterday. | didn't went (E6) · wasn't go (E6) · didn't go | **didn't go** |  | Past simple | After didn't, use the base verb: "go", not "went". |
| 8 | Choose | I \_\_\_\_ to school when I saw a snake on the path. | was walking · walked (E3) · walking (E2) | **was walking** |  | Past continuous | The walk was in progress when something else happened: "I saw a snake". |
| 9 | Choose | The film started at eight and finished at ten. At nine o'clock, we \_\_\_\_ it. | watched (E3) · are watching (E11) · were watching | **were watching** |  | Past continuous | At nine the film was not finished. They were in the middle of it. |
| 10 | Choose | When the teacher came in, everyone stopped talking and \_\_\_\_ down. | was sitting (E3) · sat · sits (E11) | **sat** |  | Past simple | These actions came one after the other: everyone stopped, then sat. |
| 11 | Choose | Nina \_\_\_\_ her glass, and it broke into pieces. | dropped · was dropping (E3) · drops (E11) | **dropped** |  | Past simple | One quick, finished action: she dropped it, then it broke. |
| 12 | Choose | \_\_\_\_ a helmet when you fell off your bike? | Was you wearing (E2) · Were you wearing · Were you wear (E2) | **Were you wearing** |  | Past continuous | This asks what was in progress when you fell. With "you", use were. |
| 13 | Choose | The dog \_\_\_\_ at the postman three times, and then it ran away. | barked · was barking (E3) · barks (E11) | **barked** |  | Past simple | "Three times, and then" shows finished actions, one after another. |
| 14 | Decide | Dad \_\_\_\_ (break) his arm two years ago. |  | **broke** |  | Past simple | "Two years ago" is a finished time. |
| 15 | Decide | "What were you doing at seven o'clock yesterday morning?" "I \_\_\_\_ (brush) my teeth." |  | **was brushing** |  | Past continuous | The question asks what was in progress at seven o'clock. |
| 16 | Decide | We \_\_\_\_ (visit) my aunt twice last summer. |  | **visited** |  | Past simple | "Twice last summer" counts finished visits in a finished time. |
| 17 | Decide | Tom \_\_\_\_ (not / come) to school yesterday because he was ill. |  | **did not come** | didn't come | Past simple | "Yesterday" is a finished time. After did not, use the base verb. |
| 18 | Decide | The girls were playing outside when it \_\_\_\_ (start) to rain. |  | **started** |  | Past simple | Playing was in progress. The rain was the new action that came in the middle. |
| 19 | Decide | When I opened the door, two cats \_\_\_\_ (fight) in the garden. They didn't even notice me. |  | **were fighting** |  | Past continuous | The fight was already in progress when I opened the door. |
| 20 | Decide | "\_\_\_\_ (you / have) fun at the party last night?" "Yes, it was great!" |  | **Did you have** |  | Past simple | "Last night" is a finished time. After did, use the base verb. |

### P3: Present perfect / Present perfect continuous / Past simple

| ข้อ | แบบ | โจทย์ (ข้อความที่ลูกเห็น) | ตัวเลือก (ตามลำดับที่แสดง) | เฉลย | คำตอบอื่นที่รับ | Tense | Why (แสดงหลังตอบ) |
|---|---|---|---|---|---|---|---|
| 1 | Build — *Present perfect* | Anna \_\_\_\_ (lose) her keys. |  | **has lost** |  | Present perfect | We do not say when. The result matters now: she has no keys. |
| 2 | Build — *Present perfect, negative* | I \_\_\_\_ (not / finish) my lunch yet. |  | **have not finished** | haven't finished | Present perfect | "Yet" links the past to now: my lunch is still not finished. |
| 3 | Build — *Present perfect, question* | \_\_\_\_ (you / ever / ride) a horse? |  | **Have you ever ridden** |  | Present perfect | "Ever" asks about your whole life up to now, not one finished time. |
| 4 | Build — *Present perfect continuous* | We \_\_\_\_ (wait) for twenty minutes. |  | **have been waiting** |  | Present perfect continuous | The waiting started in the past and goes on up to now. We say how long. |
| 5 | Build — *Present perfect continuous* | It \_\_\_\_ (rain) since breakfast. |  | **has been raining** |  | Present perfect continuous | "Since breakfast" shows how long it has gone on, up to now. |
| 6 | Build — *Present perfect continuous, question* | How long \_\_\_\_ (he / learn) the piano? |  | **has he been learning** |  | Present perfect continuous | "How long" asks about an action that started in the past and is still going. |
| 7 | Choose | I \_\_\_\_ my grandmother last Sunday. | visited · have visited (E4) · have been visiting (E4) | **visited** |  | Past simple | "Last Sunday" is a finished time, so do not use the present perfect. |
| 8 | Choose | My brother \_\_\_\_ his leg, so he can't play today. | has broke (E5) · breaks (E11) · has broken | **has broken** |  | Present perfect | We do not say when. The result matters now: he can't play. |
| 9 | Choose | We \_\_\_\_ in this town since 2019. | live (E8) · have lived · are living (E8) | **have lived** |  | Present perfect | It started in 2019 and is still true, so the present simple is not enough. |
| 10 | Choose | Your hands are covered in paint! What \_\_\_\_? | have you been doing · have you been do (E2) · do you do (E3) | **have you been doing** |  | Present perfect continuous | The painting has just stopped, and we can still see the result. |
| 11 | Choose | Leo \_\_\_\_ three books so far this month. | has been reading (E8) · has read · is reading (E3) | **has read** |  | Present perfect | "Three books so far" counts finished books. For "how many", do not use -ing. |
| 12 | Choose | \_\_\_\_ to London when you were little? | Did you go · Have you been (E4) · Did you went (E6) | **Did you go** |  | Past simple | "When you were little" is a finished time, so use did + base verb. |
| 13 | Choose | I \_\_\_\_ Maya for a long time. We are best friends. | have been knowing (E10) · know (E8) · have known | **have known** |  | Present perfect | It started in the past and is still true. "Know" is a state, so no -ing. |
| 14 | Decide | I \_\_\_\_ (never / see) snow, but I want to see it one day. |  | **have never seen** |  | Present perfect | This is about my whole life up to now. |
| 15 | Decide | We \_\_\_\_ (move) to this house in 2021. |  | **moved** |  | Past simple | "In 2021" is a finished time. |
| 16 | Decide | She \_\_\_\_ (be) ill since Monday. |  | **has been** |  | Present perfect | It started on Monday and is still true. "Be" is a state, so no -ing. |
| 17 | Decide | How many books \_\_\_\_ (you / read) so far this year? |  | **have you read** |  | Present perfect | "So far this year" is not finished, and we are counting books. |
| 18 | Decide | It \_\_\_\_ (snow) since early this morning, and it is still snowing. |  | **has been snowing** | has snowed | Present perfect continuous | "Since" and "still" show it goes on up to now. The -ing form stresses how long. |
| 19 | Decide | When \_\_\_\_ (you / learn) to swim? |  | **did you learn** |  | Past simple | "When" asks for a finished time in the past. |
| 20 | Decide | Grandma \_\_\_\_ (teach) at this school for thirty years, and she still loves her job. |  | **has been teaching** | has taught | Present perfect continuous | "For thirty years" goes on up to now. The -ing form stresses how long. |

### P4: Past perfect / Past perfect continuous / Past simple

| ข้อ | แบบ | โจทย์ (ข้อความที่ลูกเห็น) | ตัวเลือก (ตามลำดับที่แสดง) | เฉลย | คำตอบอื่นที่รับ | Tense | Why (แสดงหลังตอบ) |
|---|---|---|---|---|---|---|---|
| 1 | Build — *Past perfect* | The train \_\_\_\_ (leave) before we got to the station. |  | **had left** |  | Past perfect | Two past actions: first the train left, then we got there. |
| 2 | Build — *Past perfect, negative* | I \_\_\_\_ (not / meet) her before that day. |  | **had not met** | hadn't met | Past perfect | We are looking back from "that day" to the time before it. |
| 3 | Build — *Past perfect, question* | \_\_\_\_ (they / eat) before they came? |  | **Had they eaten** |  | Past perfect | Two past actions: did the eating come first? |
| 4 | Build — *Past perfect continuous* | She \_\_\_\_ (study) for two hours when the lights went out. |  | **had been studying** |  | Past perfect continuous | The studying went on for two hours, up to the moment the lights went out. |
| 5 | Build — *Past perfect continuous* | My legs hurt because I \_\_\_\_ (dance) all evening. |  | **had been dancing** |  | Past perfect continuous | The dancing came first and went on for a long time. Then my legs hurt. |
| 6 | Build — *Past perfect continuous, question* | How long \_\_\_\_ (you / wait) when the bus finally came? |  | **had you been waiting** |  | Past perfect continuous | This asks how long the waiting went on, up to the moment the bus came. |
| 7 | Choose | When we got to the cinema, the film \_\_\_\_, so we missed the beginning. | already starts (E11) · was already start (E2) · had already started | **had already started** |  | Past perfect | The film started first. Then we got there. |
| 8 | Choose | I was sad because my team \_\_\_\_ every match that season. | has lost (E11) · had lost · had lose (E5) | **had lost** |  | Past perfect | The matches came before the sad feeling, and both are in the past. |
| 9 | Choose | The ground was white this morning. It \_\_\_\_ during the night. | had snowed · snows (E11) · had snowing (E2) | **had snowed** |  | Past perfect | The snow came first, during the night. In the morning, it was on the ground. |
| 10 | Choose | He \_\_\_\_ a camel before his trip to Egypt last year. | has never ridden (E11) · had never ridden · had never rode (E5) | **had never ridden** |  | Past perfect | We are looking back from a past trip, so use had, not has. |
| 11 | Choose | The children were wet because they \_\_\_\_ in the rain. | had been playing · have been playing (E11) · had been play (E2) | **had been playing** |  | Past perfect continuous | The playing went on first. Then we saw that they were wet. |
| 12 | Choose | First, Ana cooked dinner. Then we arrived. So when we arrived, Ana \_\_\_\_ dinner. | cooked (E7) · was cooking (E3) · had cooked | **had cooked** |  | Past perfect | The cooking came first, so dinner was ready when we arrived. |
| 13 | Choose | First, we arrived. Then Ana cooked dinner. So when we arrived, Ana \_\_\_\_ dinner for us. | cooked · had cooked (E7) · has cooked (E4) | **cooked** |  | Past simple | We arrived first and the cooking came next, so do not use had. |
| 14 | Decide | By the time the police came, the thief \_\_\_\_ (escape), and nobody could find him. |  | **had escaped** |  | Past perfect | The escape came first. The police were too late. |
| 15 | Decide | By the time Grandpa was ten, he \_\_\_\_ (live) in four different countries. |  | **had lived** |  | Past perfect | We are looking back from the time he was ten. The -ing form does not fit a count of finished things. |
| 16 | Decide | Sam \_\_\_\_ (never / fly) in a plane before last summer. |  | **had never flown** |  | Past perfect | We are looking back from last summer to the time before it. |
| 17 | Decide | After dinner, we washed the dishes and \_\_\_\_ (watch) a film. |  | **watched** |  | Past simple | These actions are told in order: we washed, then we watched. |
| 18 | Decide | The boys were tired because they \_\_\_\_ (play) football for three hours before lunch. |  | **had been playing** | had played | Past perfect continuous | The football came first and went on for three hours. Then they were tired. |
| 19 | Decide | When the bell rang, we stood up and \_\_\_\_ (run) outside. |  | **ran** |  | Past simple | These actions are told in order, one after another. |
| 20 | Decide | By the time Dad woke up, we \_\_\_\_ (already / eat) breakfast and washed the plates. |  | **had already eaten** | already had eaten | Past perfect | Breakfast was finished first. Then Dad woke up. |

### P5: Future ทั้ง 4 แบบ

| ข้อ | แบบ | โจทย์ (ข้อความที่ลูกเห็น) | ตัวเลือก (ตามลำดับที่แสดง) | เฉลย | คำตอบอื่นที่รับ | Tense | Why (แสดงหลังตอบ) |
|---|---|---|---|---|---|---|---|
| 1 | Build — *Future simple* | I think our team \_\_\_\_ (win) tomorrow. |  | **will win** |  | Future simple | "I think" shows a prediction. After will, use the base verb. |
| 2 | Build — *Future simple, negative* | Don't worry. It \_\_\_\_ (not / hurt). |  | **will not hurt** | won't hurt | Future simple | This is a promise or prediction about later. Use will not + base verb. |
| 3 | Build — *Future continuous* | This time next week, we \_\_\_\_ (fly) to Rome. |  | **will be flying** |  | Future continuous | At that moment next week, we will be in the middle of the flight. |
| 4 | Build — *Future perfect* | They \_\_\_\_ (finish) the bridge by next June. |  | **will have finished** |  | Future perfect | "By next June" means the work will be finished before then. |
| 5 | Build — *Future perfect continuous* | By noon, she \_\_\_\_ (paint) for four hours. |  | **will have been painting** |  | Future perfect continuous | "By noon" gives the end point and "for four hours" says how long. |
| 6 | Build — *Future continuous, question* | What \_\_\_\_ (you / do) at ten o'clock tonight? |  | **will you be doing** |  | Future continuous | This asks what will be in progress at ten o'clock. |
| 7 | Choose | "The phone is ringing." "OK, I \_\_\_\_ it!" | will answering (E9) · will answer · answered (E11) | **will answer** |  | Future simple | You decide now, as you speak. After will, use the base verb. |
| 8 | Choose | Don't call at seven. We \_\_\_\_ dinner then. | will be having · will having (E9) · had (E11) | **will be having** |  | Future continuous | At seven, dinner will be in progress. Use will be + verb-ing. |
| 9 | Choose | By the time you wake up tomorrow, I \_\_\_\_ for work. | will leave (E7) · will have left · will be leave (E9) | **will have left** |  | Future perfect | I will leave first. Then you will wake up. |
| 10 | Choose | I will phone you when I \_\_\_\_ home tonight. | get · will get (E9) · got (E11) | **get** |  | Present simple | After "when", use the present simple to talk about the future. |
| 11 | Choose | By the end of this year, Mr Hill \_\_\_\_ here for twenty years. | will be teaching (E8) · is teaching (E8) · will have been teaching | **will have been teaching** |  | Future perfect continuous | "By the end" gives the end point and "for twenty years" says how long. |
| 12 | Choose | My piano lesson starts at four and ends at five. At half past four, I \_\_\_\_ the piano. | will be playing · will have played (E7) · will playing (E9) | **will be playing** |  | Future continuous | At half past four, the lesson will be in progress, not finished. |
| 13 | Choose | \_\_\_\_ your homework by dinner time? | Will you have finish (E5) · Will you finished (E9) · Will you have finished | **Will you have finished** |  | Future perfect | "By dinner time" asks if it will be finished before then. |
| 14 | Decide | "This bag is too heavy for me." "Don't worry, I \_\_\_\_ (carry) it for you." |  | **will carry** |  | Future simple | You offer to help now, as you speak. |
| 15 | Decide | At this time tomorrow, Ella \_\_\_\_ (sit) on a plane to Paris. |  | **will be sitting** |  | Future continuous | At that moment tomorrow, she will be in the middle of the flight. |
| 16 | Decide | Come at six. By then, I \_\_\_\_ (already / finish) my homework. |  | **will have already finished** | will already have finished | Future perfect | "By then" and "already" show it will be finished before six. |
| 17 | Decide | By the end of June, my parents \_\_\_\_ (be) married for fifteen years. |  | **will have been** |  | Future perfect | We are looking at fifteen years, up to the end of June. "Be" is a state, so no -ing. |
| 18 | Decide | By six o'clock, Dad \_\_\_\_ (cook) for three hours, and he will still be cooking! |  | **will have been cooking** | will have cooked | Future perfect continuous | "By six o'clock" gives the end point and "for three hours" says how long. |
| 19 | Decide | I promise I \_\_\_\_ (not / tell) anyone your secret. |  | **will not tell** | won't tell | Future simple | This is a promise. Use will not + base verb. |
| 20 | Decide | Don't come at four. We \_\_\_\_ (still / clean) the house then. |  | **will still be cleaning** | still will be cleaning | Future continuous | At four, the cleaning will be in progress. |

### P6: คละทั้ง 12 แบบ

| ข้อ | แบบ | โจทย์ (ข้อความที่ลูกเห็น) | ตัวเลือก (ตามลำดับที่แสดง) | เฉลย | คำตอบอื่นที่รับ | Tense | Why (แสดงหลังตอบ) |
|---|---|---|---|---|---|---|---|
| 1 | Name | The cat has been sitting on my bed all morning. | Present perfect continuous · Present perfect · Present continuous | **Present perfect continuous** |  | Present perfect continuous | "Has been" + "sitting": it started this morning and is still going. |
| 2 | Name | We had packed our bags before the taxi came. (had packed) | Past simple · Past perfect · Present perfect | **Past perfect** |  | Past perfect | "Had" + past participle: the packing came before the taxi. |
| 3 | Name | Will you be using the computer at five? | Future continuous · Future simple · Present continuous | **Future continuous** |  | Future continuous | "Will" + "be using": it will be in progress at five. |
| 4 | Name | Does this bus stop near the museum? | Present continuous · Past simple · Present simple | **Present simple** |  | Present simple | "Does" + base verb: this asks about a fact. |
| 5 | Name | Nobody was listening to the teacher. | Past continuous · Past simple · Past perfect continuous | **Past continuous** |  | Past continuous | "Was" + "listening": it was in progress in the past. |
| 6 | Name | She will have grown taller by next year. | Future perfect continuous · Present perfect · Future perfect | **Future perfect** |  | Future perfect | "Will have" + past participle: it will happen before a time in the future. |
| 7 | Choose | He \_\_\_\_ his bike every weekend. | is riding (E3) · rides · ride (E1) | **rides** |  | Present simple | "Every weekend" shows a habit. With he, she or it, add -s. |
| 8 | Choose | Oh no! Someone \_\_\_\_ my pencil! | has taken · has took (E5) · takes (E11) | **has taken** |  | Present perfect | We do not say when. The result matters now: my pencil is not here. |
| 9 | Choose | The match began at two. The rain came at three. When the rain came, they \_\_\_\_ for an hour. | have been playing (E11) · had been playing · were playing (E8) | **had been playing** |  | Past perfect continuous | The game went on for an hour, up to the moment the rain came. |
| 10 | Choose | By next December, I \_\_\_\_ English for five years. | will have been learning · will be learning (E8) · have been learning (E11) | **will have been learning** |  | Future perfect continuous | "By next December" gives the end point and "for five years" says how long. |
| 11 | Decide | Listen! Somebody \_\_\_\_ (knock) on the door. |  | **is knocking** |  | Present continuous | "Listen!" shows it is in progress now. |
| 12 | Decide | Shakespeare \_\_\_\_ (write) "Romeo and Juliet" more than 400 years ago. |  | **wrote** |  | Past simple | "More than 400 years ago" is a finished time. |
| 13 | Decide | I \_\_\_\_ (not / do) my homework yet, so I can't go out. |  | **have not done** | haven't done | Present perfect | "Yet" links the past to now: my homework is still not done. |
| 14 | Decide | I'm sure you \_\_\_\_ (love) this book when you read it. |  | **will love** |  | Future simple | This is a prediction. After will, use the base verb. |
| 15 | Decide | At midnight last night, everyone \_\_\_\_ (sleep), so nobody heard the storm. |  | **was sleeping** |  | Past continuous | Sleeping was in progress at midnight, when the storm came. |
| 16 | Decide | By the time we got to the party, our friends \_\_\_\_ (eat) all the cake. |  | **had eaten** |  | Past perfect | They ate the cake first. Then we got there. |
| 17 | Decide | My test starts at nine tomorrow and ends at ten. At half past nine, I \_\_\_\_ (write) my answers. |  | **will be writing** |  | Future continuous | At half past nine, the test will be in progress. |
| 18 | Decide | The film starts at seven. If you come at eight, the film \_\_\_\_ (already / start). |  | **will have already started** | will already have started | Future perfect | The start comes first, at seven. You will come later, at eight. |
| 19 | Decide | Plants \_\_\_\_ (need) water and sunlight to grow. |  | **need** |  | Present simple | This is a fact that is always true. "Need" is a state, so no -ing. |
| 20 | Decide | My sister \_\_\_\_ (play) the violin since last year, and she still has a lesson every week. |  | **has been playing** | has played | Present perfect continuous | "Since last year" goes on up to now. The -ing form stresses how long. |

### 6.1 ข้อที่ปรับเพื่อไม่ให้กำกวม
- **ข้อที่ถูกได้ 2 tense:** P3-18, P3-20, P4-18, P5-18, P6-20 (perfect กับ perfect continuous ใช้ได้ทั้งคู่เมื่อบอกว่านานเท่าไร) รับทั้งสองแบบ
- **ตำแหน่ง already / still:** P4-20, P5-16, P5-20, P6-18 รับทั้งสองตำแหน่ง
- **Choose:** บางข้อมีคำตอบที่ถูกได้มากกว่าหนึ่งแบบถ้าให้เขียนเอง จึงใส่เฉพาะตัวเลือกที่ผิดชัดเจน เช่น P3-8 ไม่มี "broke" และ P4-7 ไม่มี "already started" ห้าม Builder เปลี่ยนตัวเลือก
- **ยึดภาษาเขียนมาตรฐาน:** ภาษาพูดแบบอเมริกันอาจใช้ past simple กับ yet (เช่น "I didn't do it yet") แต่ P6-13 รับเฉพาะ present perfect

## 7. คุยกัน (สำหรับพ่อ ไม่บังคับ 2–3 นาที)
- เลือก 1 ข้อที่ไม่ตรง ให้ลูกอ่านออกเสียงทั้งสองแบบ แล้วถามว่า "What's the difference?" หรือ "When did it happen? Is it finished?"
- P4 ข้อ 12 กับ 13 เหมาะที่สุดสำหรับคุย: "When we arrived, Ana had cooked dinner" กับ "When we arrived, Ana cooked dinner" อาหารเสร็จก่อนหรือหลังเรามาถึง
- ลูกพูดคล่อง จึงอาจตอบถูกเพราะ "ฟังดูใช่" ให้ถามต่อว่าคำไหนในประโยคเป็นตัวบอก

## 8. ข้อมูลที่ต้องบันทึก

ใช้วิธีเดียวกับ SKL-AS-01: เก็บใน `localStorage` และส่งเข้า Google Sheet ตัวเดียวกันผ่าน webhook เดิมทันทีหลังตอบแต่ละข้อ **ไม่มีปุ่มส่งออกผล** (พ่อดูใน Google Sheet เอง) หน้า mind map ไม่บันทึกอะไร
- key ในเครื่อง: `lp:english-tenses:02` ถึง `:07` ตามเลขไฟล์
- ต่อรอบ: `lessonId` = `ENG-TENSE-01`, `lessonVersion` = 1, `pageId` และ `section` (`P1`–`P6`), `round`, `roundStartedAt`, `roundFinishedAt`
- ต่อข้อ ใช้ชื่อเดิม: `timestamp`, `itemId` (เช่น `P3-14`), `question`, `expected`, `answer` (คำตอบดิบก่อนปรับรูป), `isCorrect`, `attempts` = 1
- ต่อข้อ เพิ่มใหม่: `itemType` (`build` / `name` / `choose` / `decide`), `tense`, `misconception` (รหัส E ของตัวเลือกที่เลือก นอกนั้นว่าง), `openedMap` (เปิดแผนที่ระหว่างทำข้อนั้นหรือไม่)
- ไม่บันทึกเวลารายข้อ ไม่คำนวณความคล่อง ห้ามเก็บชื่อหรือข้อมูลระบุตัวตนของลูก และห้าม commit ไฟล์ผล
- **ต้องตรวจตอนสร้าง:** ยังไม่ได้ยืนยันว่า Apps Script รับคำตอบที่เป็นข้อความและคอลัมน์ใหม่ 4 ช่องได้ ถ้าไม่ได้ พ่อต้องเพิ่มคอลัมน์ใน Sheet หรือแก้ Apps Script

## 9. ข้อยกเว้นจากกติกาปกติของ role
- เป็นชุดแบบฝึก จึงไม่มีเช็คก่อน (Eedi) ท้าทาย เกณฑ์ผ่าน และตารางทบทวน
- กติกา role §6.1 เรื่องภาพบนจอทุกข้อเขียนไว้สำหรับคณิตศาสตร์ ที่นี่ใช้แผนที่ที่เปิดดูได้ตลอดแทน ไม่ใช่การให้ดูแล้วซ่อน
- กติกา role §6.3 ให้ข้อความเมื่อผิดชี้ไปที่วิธีคิด ที่นี่ทำตามกติกานี้ด้วยบรรทัด Why ต่างจากชุดบวกลบ SKL-AS-01 ที่แสดงแค่คำตอบ (ข้อ 3 ใน §10)
- กติกา Builder ที่ให้มีปุ่ม "ส่งออกผล" ไม่ใช้กับเรื่องนี้ ตามคำสั่งพ่อ

## 10. ข้อตัดสิน (2026-12-23)

| # | เรื่อง | ตัดสิน | ผู้ตัดสิน |
|---|---|---|---|
| 1 | จำนวนข้อ | หน้าละ 20 ข้อ | พ่ออนุมัติ |
| 2 | การจัดกลุ่ม | จับคู่ tenses ที่คล้ายกัน 5 หน้า + คละ 1 หน้า (§4.1) | พ่ออนุมัติ |
| 3 | สิ่งที่แสดงหลังตอบ | ประโยคที่ถูก + ชื่อ tense + **เหตุผลภาษาอังกฤษ 1 บรรทัด** ทุกข้อ | Designer (พ่อมอบให้ตัดสิน) |
| 4 | แบบของภาษา | **อังกฤษแบบอังกฤษ (British English)** ทั้งหน้าและทั้งสเปค | พ่ออนุมัติ และ Designer ยืนยัน |

**เหตุผลข้อ 3:** ลูกพูดคล่อง จึงมักเลือกจาก "ฟังดูใช่" ถ้าบอกแค่คำตอบกับชื่อ tense ลูกจะรู้ว่าคำตอบคืออะไร แต่ไม่รู้ว่าคำไหนในประโยคเป็นตัวตัดสิน บรรทัด Why ชี้คำหรือความหมายที่ตัดสิน และข้อที่คู่เทียบคล้ายกันมากจะบอกว่าอีกแบบไม่ตรงเพราะอะไร แสดงแม้ตอบตรง เพราะลูกอาจตอบถูกโดยไม่รู้เหตุผล จำกัด 1 บรรทัดเพื่อไม่ให้กลายเป็นบทเรียนยาว

**เหตุผลข้อ 4:** present perfect กับ just, already, yet เป็นจุดที่สองแบบต่างกัน แบบอังกฤษแยก present perfect กับ past simple ชัดกว่า จึงตรงกับเป้าหมายของ P3 และทำให้มีคำตอบเดียว คำที่ใช้: Mum, film, football, ill, have a shower, brackets ถ้าลูกคุ้นกับแบบอเมริกันและตอบ past simple กับ yet ให้พ่อรู้ว่าเป็นความต่างของภาษา ไม่ใช่ความไม่เข้าใจเสมอไป

## 11. ประวัติการแก้ไข
| วันที่ | การเปลี่ยนแปลง | เหตุผล |
|---|---|---|
| 2026-12-23 | สร้างฉบับแรก: mind map 12 tenses และแบบฝึกหัด 6 หน้า 120 ข้อ | พ่อเริ่มวิชาภาษาอังกฤษในกลุ่มเสริมทักษะ |
| 2026-12-23 | พ่ออนุมัติ เพิ่มบรรทัด Why 120 ข้อ และยืนยันภาษาอังกฤษแบบอังกฤษ | พ่อให้ Designer ตัดสินข้อ 3 และ 4 (§10) |
