// ข้อความ UI ของหน้าที่ไม่ใช่เนื้อหาบทเรียน (ข้อเสนอของ Architect, Designer ปรับได้ที่ไฟล์นี้ที่เดียว — คำถามเปิด Q3)
export const strings = {
  home: {
    welcomeTitle: 'ยินดีต้อนรับ',
    nicknameLabel: 'ชื่อเล่นของลูก',
    nicknameHint: 'เก็บแค่ชื่อเล่นไว้ในเครื่องนี้เท่านั้น',
    startButton: 'เริ่มใช้งาน',
    greeting: (nickname: string) => `สวัสดี ${nickname}`,
  },
  menu: [
    {
      id: 'classroom',
      title: 'เรียนตามห้อง',
      topics: [
        { folder: 'addition', title: 'บวก' },
        { folder: 'percent', title: 'ร้อยละ' },
      ],
    },
    {
      id: 'skills',
      title: 'เสริมทักษะ',
      topics: [
        { folder: 'skill-add-subtract', title: 'ชุดเลขบวกลบ' },
        { folder: 'skill-multiplication', title: 'ท่องจำสูตรคูณ' },
        { folder: 'english-tenses', title: 'The 12 Tenses' },
      ],
    },
  ],
  updateBanner: {
    message: 'มีเวอร์ชันใหม่',
    action: 'อัปเดตเลย',
  },
  loading: 'กำลังโหลด…',
};
