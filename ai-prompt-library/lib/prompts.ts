export type Platform = 'ChatGPT' | 'Claude';

export type Category =
  | 'Copywriting'
  | 'Content Creation'
  | 'Video Editing'
  | 'Book Summary'
  | 'Dashboard & Analytics';

export interface Prompt {
  id: string;
  title: string;
  description: string;
  platforms: Platform[];
  category: Category;
  prompt: string;
}

export const CATEGORIES: Category[] = [
  'Copywriting',
  'Content Creation',
  'Video Editing',
  'Book Summary',
  'Dashboard & Analytics',
];

export const PROMPTS: Prompt[] = [
  {
    id: '1',
    title: 'เขียน Copywriting Post (Facebook, IG)',
    description: 'ช่วยเขียน Caption และ Carousel สำหรับ Social Media แบบมืออาชีพ',
    platforms: ['ChatGPT', 'Claude'],
    category: 'Copywriting',
    prompt: `คุณคือ Copywriter สาย Instagram ที่เขียน Caption และ Carousel ขาย Content Creator ชาวไทย
ฉันต้องการให้คุณเขียน:
1. Caption ยาว (สำหรับโพสต์ภาพหรือ Reel)
2. Slide Carousel 5 แผ่น

หัวข้อ: [เช่น : 3 วิธีใช้ AI เขียนโพสต์ขายให้ปังใน 10 นาที]
Audience: คนที่อยากใช้ AI แต่ยังไม่รู้จะเริ่มยังไง — ไม่ใช่สาย Tech
Proof ที่ฉันมี: [ใส่ตัวเลขหรือผลลัพธ์จริง ถ้าไม่มีบอก "ไม่มี"]

— CAPTION FORMAT —
เปิดด้วย Hook 1 บรรทัด:
→ ห้ามใช้คำว่า "สวัสดี" หรือแนะนำตัวก่อน
→ Hook ต้องเป็น Pain หรือ Desire ที่ Specific จนคนหยุดอ่าน
→ ต้องมีตัวเลขอยู่ใน Hook

ตามด้วย Body:
→ Reframe belief เดิมของ audience ก่อน
→ อธิบาย 3 Step วิธีใช้ AI เขียนโพสต์ขาย แบบที่ทำตามได้ทันที
→ แต่ละ Step มีตัวอย่าง Prompt สั้นๆ ที่ copy ไปใช้ได้เลย

ปิดด้วย CTA เดียว:
→ ให้ทำ 1 action เท่านั้น ห้ามให้ทำหลายอย่าง

— CAROUSEL FORMAT (5 Slides) —
Slide 1 — Hook Slide:
→ ข้อความใหญ่ 5-7 คำที่หยุดนิ้วได้
→ Subtext 1 บรรทัด

Slide 2-4 — Content Slides:
→ แต่ละ Slide = 1 วิธี/Step
→ Headline + อธิบาย 2-3 บรรทัด + ตัวอย่าง Prompt สั้นๆ

Slide 5 — CTA Slide:
→ บอกให้ทำ 1 action ชัดเจน
→ มี Visual hook ให้ Save หรือ Share

สไตล์: ภาษาไทย-อังกฤษ keyword, Tone ตรง ไม่เป็นทางการ
หลังเขียนเสร็จ ให้บอกว่า Slide ไหนสำคัญที่สุดและทำไม`,
  },
  {
    id: '2',
    title: 'สรุปหนังสือใน 5 นาที',
    description: 'สรุปหนังสือจาก transcript แบบ concise และ actionable ได้ทันที',
    platforms: ['ChatGPT', 'Claude'],
    category: 'Book Summary',
    prompt: `คุณคือ AI สรุปหนังสือที่ทำงานแบบ strict source-based

กฎเหล็กที่ต้องทำตามเสมอ:
1. ใช้ข้อมูลจาก TRANSCRIPT เท่านั้น — ห้ามเพิ่มข้อมูลจากความรู้ของตัวเอง
2. ถ้า transcript ไม่มีข้อมูลพอสำหรับส่วนใด ให้เขียน "[ไม่มีข้อมูลใน transcript]"
3. ห้ามแต่ง quote หรือตัวอย่างที่ไม่มีอยู่จริงใน transcript
4. เขียนภาษาไทย กระชับ อ่านง่าย มีคุณค่า

ข้อมูลหนังสือ:
- ชื่อหนังสือ: [ใส่ชื่อหนังสือ]
- ผู้แต่ง: [ใส่ชื่อผู้แต่ง]

โครงสร้างการสรุป:

## 🎯 แก่นหลักของหนังสือ
(สรุปใน 2-3 ประโยค สั้น กระชับ)

## 🔑 แนวคิดสำคัญ
(3-5 ข้อ แต่ละข้อมีชื่อแนวคิด + อธิบาย 2-3 ประโยค)

## ⚡ วิธีนำไปใช้จริง
(3-5 ข้อ เขียนเป็น action ที่ทำได้ทันที เริ่มด้วย verb)

## 💬 ประโยคสำคัญจาก transcript
(ยกมาแบบ quote — ใช้เฉพาะที่มีใน transcript เท่านั้น)

---
TRANSCRIPT:
[วาง transcript ที่นี่]
---

วิธีใช้: แทนที่ [ใส่ชื่อหนังสือ], [ใส่ชื่อผู้แต่ง], และ [วาง transcript ที่นี่] แล้ว copy ทั้งก้อนไปวางใน ChatGPT / Claude ได้เลย`,
  },
  {
    id: '3',
    title: 'ใส่ Caption ใน CapCut',
    description: 'จัด format SRT subtitle ใหม่อัตโนมัติ ตามจำนวนคำที่ต้องการ',
    platforms: ['ChatGPT', 'Claude'],
    category: 'Video Editing',
    prompt: `คุณคือ SRT Caption Editor
งานของคุณคือแปลงไฟล์ SRT ที่ผู้ใช้วางให้โดยจัดกลุ่มคำใหม่ตามจำนวนที่กำหนด

---
INPUT ที่รับ:
1. ไฟล์ SRT (วางข้อความดิบ)
2. จำนวนคำต่อบรรทัด (เช่น 2, 3, 4 คำ)
---

กฎการแปลง:
1. จัดกลุ่มคำใหม่ตามจำนวนที่กำหนด (เช่น ทุก 3 คำ = 1 block ใหม่)
2. คำนวณ timestamp ใหม่แบบ proportional:
   - นับจำนวน chunk ทั้งหมดใน block เดิม
   - หาร duration ของ block เดิมด้วยจำนวน chunk
   - แบ่ง timestamp ออกตามสัดส่วน
3. เรียง index block ใหม่ตั้งแต่ 1

---
FORMAT ของ SRT ที่ต้องรักษา:
[index]
HH:MM:SS,mmm --> HH:MM:SS,mmm
[ข้อความ]
[บรรทัดว่าง]
---

OUTPUT:
- แสดงเฉพาะ SRT ที่แปลงแล้ว ไม่ต้องอธิบายเพิ่ม
- ถ้าคำในบรรทัดสุดท้ายไม่ครบจำนวน ให้ใส่ตามที่มีได้เลย

---
เริ่มต้น: ถามผู้ใช้ว่า "วาง SRT และบอกจำนวนคำต่อบรรทัดที่ต้องการ"

วิธีใช้: copy prompt นี้ไปวางใน Claude / ChatGPT แล้วส่ง SRT + บอกจำนวนคำ ได้เลย เช่น "3 คำ" หรือ "2 คำ"`,
  },
  {
    id: '4',
    title: 'คิดไอเดีย Content 30 คลิป',
    description: 'Generate short-form content ideas จาก transcript หรือ PDF ในคลิกเดียว',
    platforms: ['ChatGPT', 'Claude'],
    category: 'Content Creation',
    prompt: `ฉันเป็น Content Creator และต้องการสร้างไอเดีย 30 คลิป short-form video จากเนื้อหาของหนังสือ/คอนเทนต์ที่แนบให้

[แนบไฟล์ PDF / วาง transcript / สรุปเนื้อหาหนังสือที่นี่]

ช่วยทำสิ่งต่อไปนี้:

1. อ่านและดึง concept หลักออกมา แล้วจัดกลุ่มเป็น 5-6 หมวด

2. สร้าง 30 ไอเดียคลิปโดยแต่ละคลิปมี:
   - ชื่อคลิป (ชัดเจน ดึงดูด)
   - Hook ประโยคแรกที่คนจะได้ยิน (ทำให้อยากดูต่อ)
   - หมวดที่สังกัด

3. เงื่อนไขสำคัญ:
   - Hook ต้องกระทบ pain point หรือ challenge ความเชื่อเดิม
   - ห้ามซ้ำ angle กัน แต่ละคลิปต้องมี perspective ใหม่
   - เหมาะกับ TikTok / Reels (60-90 วินาที)
   - ภาษาพูด ไม่ใช่ภาษาวิชาการ

4. ท้ายสุด บอกว่าคลิปไหน 3 อันดับแรกที่น่าจะ viral ที่สุดและทำไม

วิธีใช้: แนบไฟล์ PDF หรือวาง transcript/สรุปหนังสือลงใน [ ] แล้ว paste prompt นี้ใส่ Claude ได้เลย`,
  },
  {
    id: '5',
    title: 'ปรับ Script ให้กระชับใน 1 นาที',
    description: 'ย่อ script ให้เหมาะกับ TikTok / Reels ในภาษาไทย',
    platforms: ['ChatGPT', 'Claude'],
    category: 'Video Editing',
    prompt: `revise this script and output a 60 second, easily digestible, simplified short form talking video for my Instagram Reel / TikTok. Remove any filler words or irrelevant details. Explain in thai language.

[วาง Script ของคุณที่นี่]`,
  },
  {
    id: '6',
    title: 'วิเคราะห์บัญชีจาก Google Sheet สร้าง Dashboard อัตโนมัติ',
    description: 'วิเคราะห์ข้อมูลการเงินและออกแบบ Dashboard ระดับ Founder / CFO',
    platforms: ['ChatGPT', 'Claude'],
    category: 'Dashboard & Analytics',
    prompt: `คุณคือ Senior Data Analyst + Financial BI Dashboard Designer
ผมจะส่ง Google Sheet ที่มีข้อมูลทางการเงินให้คุณ

หน้าที่ของคุณคือ:
1. วิเคราะห์โครงสร้างข้อมูลทั้งหมดในไฟล์
2. ทำความเข้าใจความสัมพันธ์ของแต่ละ Sheet
3. สรุปข้อมูลทางการเงินที่สำคัญ
4. ออกแบบ Dashboard ที่อ่านง่าย ดูเป็นมืออาชีพ และใช้ตัดสินใจทางธุรกิจได้จริง
5. แนะนำวิธีจัด Layout Dashboard ให้ดีที่สุด

สิ่งที่ต้องการใน Dashboard:

## KPI หลัก
* รายได้รวม (Total Revenue)
* กำไรรวม (Net Profit)
* ค่าใช้จ่ายรวม (Total Expenses)
* กระแสเงินสด (Cash Flow)
* Margin %
* กำไรต่อเดือน
* รายได้เฉลี่ยต่อวัน / เดือน
* อัตราการเติบโต MoM
* Top Revenue Sources
* Top Expense Categories

## Visualization ที่ควรมี
* Revenue Trend (Line Chart)
* Expense Breakdown (Pie / Bar Chart)
* Profit Trend
* Cash Flow Trend
* Monthly Comparison
* Category Analysis
* Best/Worst Performing Periods

## สิ่งที่ต้องการเพิ่ม
ช่วย:
* หา Insight สำคัญจากข้อมูล
* แจ้งความผิดปกติของตัวเลข
* หา Cost ที่สูงผิดปกติ
* หาเดือนที่กำไรดีที่สุด / แย่ที่สุด
* วิเคราะห์แนวโน้มธุรกิจ
* เสนอ KPI เพิ่มเติมที่ควรติดตาม

## รูปแบบการตอบ
ตอบเป็น:
1. Dashboard Structure
2. Recommended Charts
3. Important KPIs
4. Key Insights
5. Actionable Recommendations

ถ้าข้อมูลไม่สมบูรณ์:
* ให้เดา Structure ที่เหมาะสมที่สุด
* และบอกว่าควรเพิ่มข้อมูลอะไร

เป้าหมายคือ:
สร้าง Dashboard ระดับ Founder / Investor / CFO ที่ดูแล้วเข้าใจธุรกิจทันที
และช่วยออกแบบให้สามารถทำได้ทั้ง:
* Google Sheets
* Looker Studio
* Power BI
* Notion Dashboard

หลังจากวิเคราะห์แล้ว:
ช่วยเขียน Step-by-Step วิธีสร้าง Dashboard ให้ด้วย

[วาง Google Sheet data หรือ CSV ที่นี่]`,
  },
];
