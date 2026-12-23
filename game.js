/**
 * ============================================================================
 * Operation: Digital Lockdown - Cyber Escape Room (ภาษาไทย)
 * ============================================================================
 * คำแนะนำสำหรับครูผู้สอน (Teacher Editing Guide):
 * คุณสามารถแก้ไขเนื้อหาด่าน คำถาม ตัวเลือก คำอธิบาย และรหัสผ่านแต่ละด่าน
 * ได้โดยตรงที่อาร์เรย์ `GAME_STAGES` ด้านล่างนี้ (รูปแบบ JSON-compatible)
 *
 * หมายเหตุ:
 * - รหัสปลดล็อกประตู 4 หลักในด่านที่ 5 จะถูกรวมอัตโนมัติจาก `rewardDigit` ของด่าน 1-4
 *   (ค่าเริ่มต้นคือ "7", "4", "9", "2" -> "7492")
 * - สามารถปรับคะแนนเริ่มต้น คะแนนที่หัก หรือเวลาจับถอยหลังได้ที่ `GAME_CONFIG`
 * ============================================================================
 */

const GAME_CONFIG = {
  initialScore: 100,
  wrongPenalty: 20,
  durationSeconds: 15 * 60, // 15:00 นาที (900 วินาที)
};

const GAME_STAGES = [
  {
    id: 1,
    code: "STAGE_01://SOCIAL_PHISHING",
    threatLevel: "THREAT: HIGH",
    title: "ด่านที่ 1: กับดักลิงก์ฟิชชิ่งบนโซเชียลมีเดีย",
    story:
      "สัญญาณเตือนดังขึ้น! หน้าจอคอมพิวเตอร์ในห้องปฏิบัติการได้รับข้อความส่วนตัว (DM) จากบัญชีที่อ้างว่าเป็นทีมงานแจกรางวัล พร้อมเร่งให้กดลิงก์ยืนยันตัวตนภายใน 10 นาที",
    evidenceType: "social_dm",
    evidence: {
      appTitle: "Direct Message // บัญชีผู้ส่งไม่คุ้นเคย",
      avatarText: "!",
      senderName: "Official_Prize_TH_2026",
      senderHandle: "@prize_claim_official99 • ผู้ติดตาม 12 คน",
      message:
        "🎉 ยินดีด้วย! บัญชีของคุณได้รับเลือกเป็นผู้โชคดีรับสมาร์ตโฟนรุ่นใหม่ฟรี! กรุณากดลิงก์ด้านล่างและกรอกอีเมลพร้อมรหัสผ่านเพื่อยืนยันสิทธิ์ภายใน 10 นาที มิฉะนั้นจะถือว่าสละสิทธิ์",
      suspiciousUrl: "http://free-prize-clalm-th.xyz/verify-login",
    },
    question: "คุณควรจัดการกับข้อความและลิงก์นี้อย่างไรจึงจะปลอดภัยที่สุด?",
    rewardDigit: "7",
    keyTakeaway:
      "ไม่คลิกลิงก์แปลกปลอมหรือกรอกรหัสผ่านจากข้อความที่เร่งเร้าให้รีบรับรางวัล ตรวจสอบชื่อโดเมนและรายงานบัญชีฟิชชิ่งเสมอ",
    choices: [
      {
        id: "A",
        text: "รีบคลิกลิงก์และกรอกรหัสผ่านทันที เพราะกลัวหมดเวลา 10 นาทีแล้วจะเสียสิทธิ์รับของรางวัล",
        isCorrect: false,
        feedbackTitle: "อันตราย! คุณตกหลุมพรางฟิชชิ่ง (Phishing)",
        feedback:
          "มิจฉาชีพจงใจสร้างความเร่งรีบ (Urgency) เพื่อให้เหยื่อไม่ทันตรวจสอบ สังเกตว่าลิงก์ใช้โดเมนแปลกปลอม (.xyz และสะกดคำว่า clalm แทน claim) การกรอกรหัสผ่านจะทำให้บัญชีของคุณถูกขโมยทันที",
      },
      {
        id: "B",
        text: "ไม่คลิกลิงก์ ไม่กรอกข้อมูลส่วนตัว ตรวจสอบช่องทางทางการของแบรนด์โดยตรง และกดรายงาน (Report) พร้อมบล็อกบัญชีนี้",
        isCorrect: true,
        feedbackTitle: "ยอดเยี่ยม! ป้องกันการโจมตีแบบ Phishing สำเร็จ",
        feedback:
          "ถูกต้อง! ลักษณะของ Phishing คือการหลอกล่อด้วยรางวัลใหญ่ เร่งรัดเวลา และส่งลิงก์โดเมนปลอมที่ไม่ใช่เว็บไซต์ทางการ การไม่คลิกลิงก์และรายงานบัญชีคือวิธีรับมือที่ปลอดภัยที่สุด",
      },
      {
        id: "C",
        text: "คลิกลิงก์เข้าไปดูก่อนเฉยๆ ถ้าหน้าเว็บดูไม่น่าเชื่อถือค่อยกดปิด หรือลองส่งต่อให้เพื่อนช่วยเช็ก",
        isCorrect: false,
        feedbackTitle: "เสี่ยงอันตราย! แค่คลิกก็อาจเปิดช่องโหว่ได้",
        feedback:
          "การคลิกลิงก์ต้องสงสัยอาจพาไปสู่หน้าเว็บที่มีมัลแวร์แอบดาวน์โหลดอัตโนมัติ (Drive-by Download) หรือดักเก็บข้อมูลอุปกรณ์ และการส่งต่อให้เพื่อนอาจทำให้เพื่อนตกเป็นเหยื่อไปด้วย",
      },
      {
        id: "D",
        text: "ตอบกลับแชตเพื่อขอข้อมูลเพิ่มเติม และส่งแค่เบอร์โทรศัพท์กับรหัส OTP แทนรหัสผ่าน",
        isCorrect: false,
        feedbackTitle: "ไม่ปลอดภัย! ห้ามเปิดเผยรหัส OTP เด็ดขาด",
        feedback:
          "รหัส OTP (One-Time Password) เปรียบเสมือนกุญแจเข้าบัญชีและการทำธุรกรรมทางการเงิน หากให้เบอร์โทรและ OTP กับมิจฉาชีพ พวกเขาสามารถยึดบัญชีหรือโอนเงินของคุณได้ทันที",
      },
    ],
  },
  {
    id: 2,
    code: "STAGE_02://ECOMMERCE_SECURITY",
    threatLevel: "THREAT: HIGH",
    title: "ด่านที่ 2: ร้านค้าออนไลน์ HTTP และบัญชีโอนเงินส่วนตัว",
    story:
      "เพื่อซ่อมแซมฮาร์ดแวร์ฉุกเฉิน คุณเปิดเบราว์เซอร์ค้นหาอุปกรณ์และพบร้านค้าออนไลน์ที่ลดราคาถูกกว่าปกติถึง 80% แต่เมื่อถึงหน้าชำระเงินกลับพบสิ่งผิดปกติหลายจุด",
    evidenceType: "ecommerce_http",
    evidence: {
      browserTitle: "Web Browser // หน้าชำระเงิน",
      url: "http://mega-tech-deal99.net/checkout",
      productName: "ชุดอุปกรณ์กู้ระบบเซิร์ฟเวอร์ Pro Kit",
      oldPrice: "฿12,900",
      newPrice: "฿2,490 (ลด 80% เฉพาะชั่วโมงนี้!)",
      chatNotice:
        "แอดมินร้านแชตมาแจ้งว่า: \"ระบบจ่ายเงินหน้าเว็บขัดข้องค่ะ รบกวนโอนเข้าบัญชีส่วนตัว นาย ก. พร้อมส่งสลิปทางแชตแทนนะคะ\"",
    },
    question: "จากหลักฐานบนหน้าเว็บไซต์และแชตของร้านค้า คุณควรตัดสินใจอย่างไร?",
    rewardDigit: "4",
    keyTakeaway:
      "ซื้อสินค้าออนไลน์ผ่านเว็บที่มี HTTPS (ไอคอนแม่กุญแจ) น่าเชื่อถือ และหลีกเลี่ยงการโอนเงินเข้าบัญชีส่วนตัวนอกระบบคุ้มครองผู้ซื้อ",
    choices: [
      {
        id: "A",
        text: "กรอกเลขบัตรเครดิตบนหน้าเว็บนี้เลย เพราะไม่ต้องโอนเข้าบัญชีส่วนตัว น่าจะปลอดภัยกว่า",
        isCorrect: false,
        feedbackTitle: "ไม่ปลอดภัย! เว็บไซต์นี้เป็น HTTP ไม่มีการเข้ารหัส",
        feedback:
          "สังเกตแถบ URL ที่ขึ้นต้นด้วย http:// (Not Secure) ไม่ใช่ https:// หมายความว่าข้อมูลที่ส่งไปไม่มีการเข้ารหัส (Encryption) ผู้ไม่หวังดีสามารถดักอ่านเลขบัตรเครดิตและรหัส CVV ระหว่างทางได้",
      },
      {
        id: "B",
        text: "โอนเงินเข้าบัญชีส่วนตัวของแอดมินตามที่แจ้ง เพราะได้ส่วนลดถึง 80% และมีแชตยืนยันเป็นหลักฐาน",
        isCorrect: false,
        feedbackTitle: "เสี่ยงถูกโกงสูง! นี่คือกลโกงโอนเงินนอกระบบ",
        feedback:
          "ราคาถูกเกินจริงและการหลอกให้โอนเงินเข้าบัญชีบุคคลธรรมดานอกแพลตฟอร์มเป็นกลโกงยอดนิยม (บัญชีม้า) เมื่อโอนแล้วร้านมักบล็อกหนีและไม่มีระบบคุ้มครองผู้ซื้อช่วยติดตามเงินคืนได้ง่าย",
      },
      {
        id: "C",
        text: "ยกเลิกการสั่งซื้อทันที ออกจากเว็บไซต์นี้ และเลือกซื้อจากร้านค้าทางการที่มี HTTPS พร้อมระบบชำระเงินที่ได้รับการรับรอง",
        isCorrect: true,
        feedbackTitle: "ถูกต้อง! คุณตรวจสอบสัญญาณอันตรายได้ครบถ้วน",
        feedback:
          "ยอดเยี่ยม! เว็บไซต์ที่ขึ้นต้นด้วย HTTP (ไม่เข้ารหัส) + ราคาถูกผิดปกติ + ชวนโอนเงินเข้าบัญชีส่วนตัวนอกระบบ ล้วนเป็นสัญญาณเตือนภัยชัดเจน ควรเลือกซื้อผ่านเว็บที่มี HTTPS และระบบชำระเงินที่มีการคุ้มครองผู้ซื้อเท่านั้น",
      },
      {
        id: "D",
        text: "โอนมัดจำไปก่อนครึ่งหนึ่งเพื่อทดสอบว่าร้านส่งของจริงหรือไม่",
        isCorrect: false,
        feedbackTitle: "ยังคงเสี่ยงเสียเงินฟรี!",
        feedback:
          "แม้จะโอนเพียงครึ่งเดียว มิจฉาชีพก็ยังได้เงินไปโดยไม่ส่งสินค้า แถมยังได้ข้อมูลชื่อ-ที่อยู่และเบอร์โทรศัพท์ของคุณไปใช้หลอกลวงต่อได้อีกด้วย",
      },
    ],
  },
  {
    id: 3,
    code: "STAGE_03://AUTH_LOCKDOWN",
    threatLevel: "THREAT: CRITICAL",
    title: "ด่านที่ 3: เสริมเกราะรหัสผ่านและยืนยันตัวตน 2 ชั้น (2FA)",
    story:
      "แฮกเกอร์กำลังใช้โปรแกรมสุ่มเดารหัสผ่าน (Brute-Force Attack) เจาะเข้าบัญชีผู้ดูแลระบบของห้องปฏิบัติการ คุณต้องรีบตั้งค่ารหัสผ่านใหม่และระบบป้องกันทันที!",
    evidenceType: "password_terminal",
    evidence: {
      terminalTitle: "AUTH_CONSOLE // ระบบแจ้งเตือนการบุกรุก",
      logs: [
        { type: "err", text: "[ALERT] ตรวจพบความพยายามล็อกอินผิดพลาด 1,420 ครั้งใน 1 นาที" },
        { type: "warn", text: "[WARN]  รหัสผ่านเดิม 'admin1234' อยู่ในรายการรหัสผ่านที่รั่วไหล" },
        { type: "warn", text: "[WARN]  สถานะ Two-Factor Authentication (2FA): ปิดใช้งาน (OFF)" },
        { type: "ok", text: "[TASK]  กรุณาเลือกนโยบายความปลอดภัยใหม่เพื่อหยุดการบุกรุก" },
      ],
    },
    question: "ตัวเลือกใดสร้างความปลอดภัยให้บัญชีผู้ดูแลระบบได้แข็งแกร่งที่สุด?",
    rewardDigit: "9",
    keyTakeaway:
      "ตั้งรหัสผ่านที่ยาวอย่างน้อย 12 ตัวอักษร ผสมตัวพิมพ์ใหญ่-เล็ก ตัวเลข สัญลักษณ์ ไม่ซ้ำกับเว็บอื่น และเปิดใช้งาน 2FA เสมอ",
    choices: [
      {
        id: "A",
        text: "ตั้งรหัสผ่านเป็นวันเดือนปีเกิดของตัวเอง เช่น 24122010 เพื่อให้จำง่าย และไม่ต้องเปิด 2FA เพราะยุ่งยาก",
        isCorrect: false,
        feedbackTitle: "อ่อนแอเกินไป! แฮกเกอร์เดาได้ภายในไม่กี่วินาที",
        feedback:
          "วันเดือนปีเกิดเป็นข้อมูลส่วนตัวที่หาได้ง่ายจากโซเชียลมีเดียและมีแต่ตัวเลข 8 หลัก โปรแกรมสุ่มรหัสสามารถเจาะได้ในเสี้ยววินาที และหากไม่มี 2FA แฮกเกอร์จะเข้าบัญชีได้ทันทีที่เดารหัสถูก",
      },
      {
        id: "B",
        text: "นำรหัสผ่านที่แข็งแรงจากบัญชีอีเมลส่วนตัวมาใช้ซ้ำที่ระบบนี้ เพื่อจะได้ไม่ต้องจำหลายรหัส",
        isCorrect: false,
        feedbackTitle: "อันตรายจากการใช้รหัสผ่านซ้ำ (Password Reuse)",
        feedback:
          "แม้รหัสผ่านจะซับซ้อน แต่การใช้รหัสเดียวกันหลายบัญชี (Credential Stuffing) หมายความว่าหากเว็บใดเว็บหนึ่งข้อมูลรั่วไหล บัญชีทั้งหมดของคุณจะถูกเจาะพร้อมกันทันที",
      },
      {
        id: "C",
        text: "ตั้งรหัสผ่านสั้นๆ 6 ตัว เช่น P@ss1! แล้วจดใส่กระดาษโพสต์อิตแปะไว้ที่หน้าจอมอนิเตอร์",
        isCorrect: false,
        feedbackTitle: "รหัสผ่านสั้นเกินไปและเสี่ยงถูกแอบดู",
        feedback:
          "รหัสผ่านที่สั้นเพียง 6 ตัวอักษรและเป็นคำยอดนิยม (P@ss1!) ถูกเจาะได้ง่ายมาก นอกจากนี้การจดแปะหน้าจอยังเปิดช่องให้คนรอบข้างขโมยรหัสผ่านได้โดยตรง",
      },
      {
        id: "D",
        text: "ตั้งรหัสผ่านใหม่ที่ไม่ซ้ำใคร ยาว 12 ตัวอักษรขึ้นไป ผสมตัวพิมพ์ใหญ่-เล็ก ตัวเลข และสัญลักษณ์ (เช่น Cyber#Lock92!Sky) พร้อมเปิดใช้งาน 2FA ผ่านแอป Authenticator",
        isCorrect: true,
        feedbackTitle: "ป้องกันแน่นหนา! ปิดกั้นการเจาะระบบสำเร็จ",
        feedback:
          "ถูกต้องที่สุด! รหัสผ่านที่ยาวอย่างน้อย 12 ตัวอักษร ผสมอักขระหลายประเภทและไม่ใช้ซ้ำ จะต้านทานการสุ่มเดาได้ดีมาก และเมื่อเสริมด้วย 2FA (ยืนยันตัวตน 2 ชั้น) ต่อให้รหัสผ่านหลุด แฮกเกอร์ก็ไม่สามารถเข้าสู่ระบบได้หากไม่มีรหัสชั้นที่สองจากอุปกรณ์ของคุณ",
      },
    ],
  },
  {
    id: 4,
    code: "STAGE_04://MALWARE_DEFENSE",
    threatLevel: "THREAT: CRITICAL",
    title: "ด่านที่ 4: ป๊อปอัปแอนติไวรัสปลอมและซอฟต์แวร์แคร็ก",
    story:
      "ขณะกำลังค้นหาเอกสารคู่มือในเว็บ หน้าต่างป๊อปอัปสีแดงกะพริบเด้งขึ้นมาพร้อมเสียงเตือนดังลั่น อ้างว่าคอมพิวเตอร์ติดไวรัสร้ายแรงและเสนอให้โหลดโปรแกรมสแกนไวรัสแบบแคร็กฟรี!",
    evidenceType: "fake_antivirus",
    evidence: {
      windowTitle: "⚠️ SYSTEM ALERT // แจ้งเตือนจากหน้าเว็บเบราว์เซอร์",
      headline: "ตรวจพบไวรัส 47 ตัวในเครื่องของคุณ! ข้อมูลจะถูกลบใน 60 วินาที!",
      body: "กรุณาดาวน์โหลดและติดตั้งโปรแกรมด้านล่างเพื่อกำจัดไวรัสฟรี (เวอร์ชัน Pro แคร็กเต็มรูปแบบ ไม่ต้องเสียเงิน)",
      fileName: "SuperAntivirus_Pro_CRACK_2026.exe (4.2 MB)",
    },
    question: "คุณควรรับมือกับหน้าต่างแจ้งเตือนและไฟล์นี้อย่างไร?",
    rewardDigit: "2",
    keyTakeaway:
      "อย่าหลงเชื่อป๊อปอัปแจ้งเตือนไวรัสปลอมบนเว็บ (Scareware) และห้ามติดตั้งไฟล์แคร็ก เพราะมักแฝงโทรจันหรือแรนซัมแวร์",
    choices: [
      {
        id: "A",
        text: "รีบคลิกดาวน์โหลดและติดตั้งไฟล์ SuperAntivirus_Pro_CRACK_2026.exe ทันทีก่อนข้อมูลจะถูกลบ",
        isCorrect: false,
        feedbackTitle: "ระวัง! นั่นคือมัลแวร์ปลอมตัวมา (Scareware / Trojan)",
        feedback:
          "เว็บไซต์ทั่วไปไม่สามารถสแกนไวรัสในเครื่องคอมพิวเตอร์ของคุณได้ ป๊อปอัปนี้คือ Scareware ที่หลอกให้คุณตกใจและติดตั้งไวรัสหรือแรนซัมแวร์ด้วยมือตัวเอง โดยเฉพาะไฟล์ที่มีคำว่า CRACK มักแฝงมัลแวร์ร้ายแรง",
      },
      {
        id: "B",
        text: "ไม่คลิกปุ่มใดๆ บนป๊อปอัป ปิดแท็บหรือปิดเบราว์เซอร์อย่างปลอดภัย จากนั้นใช้โปรแกรมแอนติไวรัสของแท้ที่ติดตั้งในเครื่อง (เช่น Windows Security) สแกนตรวจสอบแทน",
        isCorrect: true,
        feedbackTitle: "ยอดเยี่ยม! รู้ทัน Scareware และเลี่ยงซอฟต์แวร์เถื่อน",
        feedback:
          "ถูกต้อง! หน้าต่างแจ้งเตือนไวรัสที่เด้งจากเว็บเบราว์เซอร์เกือบทั้งหมดเป็นของปลอม วิธีรับมือคือปิดแท็บเบราว์เซอร์โดยไม่คลิกปุ่มในป๊อปอัป หลีกเลี่ยงซอฟต์แวร์แคร็ก และใช้แอนติไวรัสที่เชื่อถือได้จากแหล่งทางการเท่านั้น",
      },
      {
        id: "C",
        text: "กดปุ่ม 'ยกเลิก' หรือ 'สแกนด่วน' ที่อยู่ด้านในหน้าต่างป๊อปอัปสีแดงเพื่อปิดการแจ้งเตือน",
        isCorrect: false,
        feedbackTitle: "กับดักปุ่มหลอก! ห้ามคลิกข้างในป๊อปอัปปลอม",
        feedback:
          "มิจฉาชีพมักออกแบบให้ปุ่ม 'ปิด' หรือ 'ยกเลิก' ที่อยู่ภายในภาพป๊อปอัปปลอมทำงานเป็นลิงก์ดาวน์โหลดมัลแวร์แทน ควรปิดที่แท็บเบราว์เซอร์หรือใช้ Task Manager ปิดเบราว์เซอร์โดยตรง",
      },
      {
        id: "D",
        text: "ดาวน์โหลดไฟล์แคร็กเก็บไว้ก่อน แล้วค่อยปิดเน็ตตอนติดตั้งจะได้ไม่ติดไวรัส",
        isCorrect: false,
        feedbackTitle: "การปิดเน็ตไม่ได้ช่วยป้องกันมัลแวร์ในไฟล์แคร็ก!",
        feedback:
          "โค้ดอันตรายถูกฝังอยู่ในตัวไฟล์ติดตั้งเรียบร้อยแล้ว แม้จะปิดอินเทอร์เน็ตขณะติดตั้ง มัลแวร์ก็ยังทำงานฝังตัวในระบบ และเมื่อเชื่อมต่อเน็ตอีกครั้งก็จะส่งข้อมูลของคุณออกไปหรือเข้ารหัสไฟล์เรียกค่าไถ่ได้ทันที",
      },
    ],
  },
  {
    id: 5,
    code: "STAGE_05://PUBLIC_WIFI_AND_ESCAPE",
    threatLevel: "FINAL STAGE",
    title: "ด่านที่ 5: ความปลอดภัยบน Public Wi-Fi และปลดล็อกประตูหลบหนี",
    story:
      "คุณมาถึงประตูทางออกแล้ว! แต่แผงควบคุมประตูต้องเชื่อมต่ออินเทอร์เน็ตเพื่อส่งคำสั่งปลดล็อกไปยังเซิร์ฟเวอร์หลัก คุณพบสัญญาณ Wi-Fi สาธารณะแบบไม่มีรหัสผ่านเปิดอยู่ใกล้ๆ",
    evidenceType: "public_wifi",
    evidence: {
      panelTitle: "NETWORK_SCANNER // เครือข่ายที่ตรวจพบใกล้ประตูทางออก",
      networks: [
        {
          name: "Free_Public_WiFi_NoPass",
          detail: "สัญญาณแรงมาก • เปิดสาธารณะ ไม่มีรหัสผ่าน (Unencrypted)",
          status: "UNSAFE",
        },
        {
          name: "CoffeeShop_Guest_5G_FREE",
          detail: "Wi-Fi สาธารณะ ไม่ทราบผู้ดูแลระบบ",
          status: "UNSAFE",
        },
        {
          name: "MyPhone_Personal_Hotspot (หรือเชื่อมต่อผ่าน VPN ที่เชื่อถือได้)",
          detail: "เครือข่ายส่วนตัวเข้ารหัส WPA3 / อุโมงค์ข้อมูลเข้ารหัส",
          status: "SAFE",
        },
      ],
    },
    question:
      "ก่อนป้อนรหัสปลดล็อก 4 หลักและเชื่อมต่อเข้าสู่ระบบสำคัญ คุณควรเลือกวิธีการเชื่อมต่อเครือข่ายแบบใด?",
    rewardDigit: null, // ด่าน 5 จะปลดล็อกแป้นพิมพ์รหัส 4 หลักต่อทันที
    keyTakeaway:
      "หลีกเลี่ยงการทำธุรกรรมหรือกรอกรหัสสำคัญบน Public Wi-Fi ที่ไม่เข้ารหัส ให้ใช้ Hotspot ส่วนตัวหรือเปิด VPN ที่เชื่อถือได้เสมอ",
    choices: [
      {
        id: "A",
        text: "เชื่อมต่อ Free_Public_WiFi_NoPass ทันที เพราะสัญญาณแรงที่สุดและฟรี จะได้รีบกรอกรหัสหนีออกไวๆ",
        isCorrect: false,
        feedbackTitle: "อันตราย! เสี่ยงถูกดักฟังข้อมูล (Man-in-the-Middle Attack)",
        feedback:
          "Wi-Fi สาธารณะที่ไม่มีรหัสผ่านมักไม่มีการเข้ารหัส หรืออาจเป็น Wi-Fi ปลอม (Evil Twin) ที่แฮกเกอร์สร้างขึ้นเพื่อดักจับรหัสผ่านและข้อมูลสำคัญที่คุณส่งผ่านเครือข่าย",
      },
      {
        id: "B",
        text: "ใช้ Wi-Fi สาธารณะ CoffeeShop_Guest_5G_FREE แต่เปิดโหมดไม่ระบุตัวตน (Incognito Mode) แทน",
        isCorrect: false,
        feedbackTitle: "เข้าใจผิด! โหมด Incognito ไม่ได้ป้องกันการดักฟังบน Wi-Fi",
        feedback:
          "Incognito Mode เพียงแค่ไม่บันทึกประวัติการเข้าชมลงบนเครื่องของคุณ แต่ไม่ได้เข้ารหัสการรับส่งข้อมูลบนเครือข่าย ผู้ดูแลหรือแฮกเกอร์บน Wi-Fi สาธารณะยังสามารถดักดูข้อมูลได้อยู่",
      },
      {
        id: "C",
        text: "เชื่อมต่อผ่าน Personal Hotspot จากมือถือของตนเอง หรือใช้ VPN ที่เชื่อถือได้เพื่อเข้ารหัสข้อมูลก่อนเชื่อมต่อระบบสำคัญ",
        isCorrect: true,
        feedbackTitle: "เชื่อมต่อช่องทางปลอดภัยสำเร็จ! พร้อมปลดล็อกประตูทางออก",
        feedback:
          "ถูกต้อง! การใช้เน็ตมือถือส่วนตัว (Personal Hotspot) หรือเปิดใช้ VPN ที่เชื่อถือได้จะช่วยเข้ารหัสการรับส่งข้อมูล ป้องกันการถูกดักฟัง (Man-in-the-Middle) บนเครือข่ายสาธารณะ ตอนนี้คุณพร้อมป้อนรหัส 4 หลักเพื่อหลบหนีแล้ว!",
      },
      {
        id: "D",
        text: "สลับเชื่อมต่อทั้ง Free_Public_WiFi และ CoffeeShop_Guest ไปมาเพื่อหลบการตรวจจับ",
        isCorrect: false,
        feedbackTitle: "ยิ่งสลับเครือข่ายสาธารณะ ยิ่งเพิ่มความเสี่ยง!",
        feedback:
          "การเชื่อมต่อเครือข่ายสาธารณะที่ไม่น่าเชื่อถือหลายแห่งไม่ได้ช่วยหลบแฮกเกอร์ แต่กลับเปิดโอกาสให้ข้อมูลของคุณรั่วไหลไปยังเครือข่ายอันตรายมากขึ้น",
      },
    ],
  },
];

/* ============================================================================
   Game Engine & Application State
   ============================================================================ */

const state = {
  playerName: "",
  studentId: "",
  score: GAME_CONFIG.initialScore,
  remainingSeconds: GAME_CONFIG.durationSeconds,
  timerInterval: null,
  currentStageIndex: 0,
  collectedDigits: [], // e.g., ["7", "4", "9", "2"]
  mistakes: 0,
  keypadUnlocked: false,
  keypadInput: "",
  isGameActive: false,
  isModalOpen: false,
  pendingModalAction: null,
  soundEnabled: true,
  warned5Min: false,
  warned1Min: false,
};

// Compute expected 4-digit passcode dynamically from GAME_STAGES (default "7492")
function getTargetPasscode() {
  return GAME_STAGES.filter((s) => s.rewardDigit !== null)
    .map((s) => String(s.rewardDigit))
    .join("");
}

/* ==================== Web Audio Cyberpunk SFX (No External Files) ==================== */
let audioCtx = null;

function playTone(type) {
  if (!state.soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === "click") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(680, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.05);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === "success") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === "error") {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.linearRampToValueAtTime(140, now + 0.22);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.26);
    } else if (type === "victory") {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = "triangle";
        o.connect(g);
        g.connect(audioCtx.destination);
        const t = now + idx * 0.1;
        o.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.09, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        o.start(t);
        o.stop(t + 0.29);
      });
    }
  } catch {
    // Fail silently if audio is blocked by browser policy
  }
}

/* ==================== DOM References ==================== */
const dom = {
  hud: document.getElementById("game-hud"),
  hudAgentInfo: document.getElementById("hud-agent-info"),
  hudStage: document.getElementById("hud-stage"),
  hudScore: document.getElementById("hud-score"),
  hudTimer: document.getElementById("hud-timer"),
  scoreChip: document.getElementById("score-chip"),
  timerChip: document.getElementById("timer-chip"),
  stageStepper: document.getElementById("stage-stepper"),
  inventorySlots: document.getElementById("inventory-slots"),
  btnSoundToggle: document.getElementById("btn-sound-toggle"),
  soundIcon: document.getElementById("sound-icon"),

  screenStart: document.getElementById("screen-start"),
  screenGame: document.getElementById("screen-game"),
  screenEnd: document.getElementById("screen-end"),

  startForm: document.getElementById("start-form"),
  inputPlayerName: document.getElementById("input-player-name"),
  inputStudentId: document.getElementById("input-student-id"),
  formError: document.getElementById("form-error"),

  stageCard: document.getElementById("stage-card"),
  stageTerminalPath: document.getElementById("stage-terminal-path"),
  stageThreatTag: document.getElementById("stage-threat-tag"),
  stageKicker: document.getElementById("stage-kicker"),
  stageTitle: document.getElementById("stage-title"),
  stageStory: document.getElementById("stage-story"),
  stageEvidence: document.getElementById("stage-evidence"),
  stageQuestionBlock: document.getElementById("stage-question-block"),
  stageQuestion: document.getElementById("stage-question"),
  stageChoices: document.getElementById("stage-choices"),

  keypadSection: document.getElementById("keypad-section"),
  keypadDisplay: document.getElementById("keypad-display"),
  keypadStatus: document.getElementById("keypad-status"),
  keypadInventoryReminder: document.getElementById("keypad-inventory-reminder"),
  btnKeypadSubmit: document.getElementById("btn-keypad-submit"),

  modalBackdrop: document.getElementById("feedback-modal"),
  modalCard: document.getElementById("modal-card"),
  modalIcon: document.getElementById("modal-icon"),
  modalTag: document.getElementById("modal-tag"),
  modalTitle: document.getElementById("modal-title"),
  modalExplanation: document.getElementById("modal-explanation"),
  modalReward: document.getElementById("modal-reward"),
  modalRewardSlot: document.getElementById("modal-reward-slot"),
  modalRewardDigit: document.getElementById("modal-reward-digit"),
  modalPenalty: document.getElementById("modal-penalty"),
  modalPenaltyScore: document.getElementById("modal-penalty-score"),
  btnModalAction: document.getElementById("btn-modal-action"),

  endStatusPill: document.getElementById("end-status-pill"),
  endBadgeDisplay: document.getElementById("end-badge-display"),
  endTitle: document.getElementById("end-title"),
  endSubtitle: document.getElementById("end-subtitle"),
  endPlayerName: document.getElementById("end-player-name"),
  endStudentId: document.getElementById("end-student-id"),
  endScore: document.getElementById("end-score"),
  endTimeUsed: document.getElementById("end-time-used"),
  endMistakes: document.getElementById("end-mistakes"),
  endPasscode: document.getElementById("end-passcode"),
  endTakeawaysList: document.getElementById("end-takeaways-list"),
  btnRestart: document.getElementById("btn-restart"),

  toastContainer: document.getElementById("toast-container"),
};

/* ==================== Utility Helpers ==================== */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function showScreen(screenName) {
  dom.screenStart.classList.remove("screen--active");
  dom.screenGame.classList.remove("screen--active");
  dom.screenEnd.classList.remove("screen--active");

  if (screenName === "start") {
    dom.screenStart.classList.add("screen--active");
    dom.hud.classList.add("hidden");
  } else if (screenName === "game") {
    dom.screenGame.classList.add("screen--active");
    dom.hud.classList.remove("hidden");
  } else if (screenName === "end") {
    dom.screenEnd.classList.add("screen--active");
    dom.hud.classList.add("hidden");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message, variant = "cyan") {
  const toast = document.createElement("div");
  toast.className = `toast toast--${variant}`;
  toast.textContent = message;
  dom.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(20px)";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 3400);
}

function triggerShake(element) {
  element.classList.remove("shake");
  void element.offsetWidth; // force reflow
  element.classList.add("shake");
  setTimeout(() => element.classList.remove("shake"), 450);
}

/* ==================== HUD & Inventory Rendering ==================== */
function updateHUD() {
  dom.hudAgentInfo.textContent = `เจ้าหน้าที่: ${state.playerName} (${state.studentId})`;
  dom.hudStage.textContent = `${state.currentStageIndex + 1} / ${GAME_STAGES.length}`;
  dom.hudScore.textContent = `${state.score}`;
  dom.hudTimer.textContent = formatTime(state.remainingSeconds);

  // Highlight low score
  dom.scoreChip.classList.toggle("metric-chip--danger", state.score <= 40);

  // Highlight low timer (< 60s)
  dom.timerChip.classList.toggle("metric-chip--danger", state.remainingSeconds <= 60);

  // Stage Stepper Pills
  dom.stageStepper.innerHTML = GAME_STAGES.map((stage, idx) => {
    let cls = "step-pill";
    if (idx < state.currentStageIndex) cls += " step-pill--done";
    else if (idx === state.currentStageIndex) cls += " step-pill--active";
    return `<div class="${cls}" title="ด่านที่ ${stage.id}"></div>`;
  }).join("");

  // Passcode Inventory Slots (4 digits)
  const slots = dom.inventorySlots.querySelectorAll(".digit-slot");
  slots.forEach((slotEl, index) => {
    const digit = state.collectedDigits[index];
    if (digit !== undefined) {
      const wasLocked = !slotEl.classList.contains("digit-slot--unlocked");
      slotEl.textContent = digit;
      slotEl.setAttribute("aria-label", `หลักที่ ${index + 1}: เลข ${digit}`);
      if (wasLocked) {
        slotEl.classList.add("digit-slot--unlocked");
      }
    } else {
      slotEl.textContent = "?";
      slotEl.classList.remove("digit-slot--unlocked");
      slotEl.setAttribute("aria-label", `หลักที่ ${index + 1} ยังไม่พบ`);
    }
  });
}

/* ==================== Countdown Timer ==================== */
function startTimer() {
  stopTimer();
  state.timerInterval = setInterval(() => {
    if (!state.isGameActive) return;

    state.remainingSeconds -= 1;
    updateHUD();

    if (state.remainingSeconds === 300 && !state.warned5Min) {
      state.warned5Min = true;
      showToast("⏱️ เหลือเวลาอีก 5:00 นาที! เร่งมือหน่อยเจ้าหน้าที่", "amber");
    }

    if (state.remainingSeconds === 60 && !state.warned1Min) {
      state.warned1Min = true;
      playTone("error");
      showToast("🚨 เหลือเวลาอีก 1:00 นาทีสุดท้าย! ระบบใกล้ล็อกถาวรแล้ว", "error");
    }

    if (state.remainingSeconds <= 0) {
      state.remainingSeconds = 0;
      updateHUD();
      finishGame(false);
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

/* ==================== Evidence / Cyber Artifact Renderer ==================== */
function renderEvidence(stage) {
  const ev = stage.evidence;
  if (!ev) return "";

  switch (stage.evidenceType) {
    case "social_dm":
      return `
        <div class="artifact-box">
          <div class="artifact-bar">
            <span class="mono">${escapeHtml(ev.appTitle)}</span>
            <span class="text-amber mono">SUSPICIOUS MESSAGE</span>
          </div>
          <div class="artifact-content">
            <div class="dm-header">
              <div class="dm-avatar">${escapeHtml(ev.avatarText)}</div>
              <div>
                <div class="dm-sender">${escapeHtml(ev.senderName)}</div>
                <div class="dm-handle">${escapeHtml(ev.senderHandle)}</div>
              </div>
            </div>
            <div class="dm-bubble">
              <p>${escapeHtml(ev.message)}</p>
              <div class="fake-link">${escapeHtml(ev.suspiciousUrl)}</div>
            </div>
          </div>
        </div>
      `;

    case "ecommerce_http":
      return `
        <div class="artifact-box">
          <div class="artifact-bar">
            <span class="mono">${escapeHtml(ev.browserTitle)}</span>
            <span class="text-danger mono">NO SSL / TLS</span>
          </div>
          <div class="artifact-content">
            <div class="browser-url-bar">
              <span class="not-secure-pill">⚠️ Not Secure</span>
              <span>${escapeHtml(ev.url)}</span>
            </div>
            <div class="shop-offer">
              <div>
                <strong>${escapeHtml(ev.productName)}</strong>
                <div class="shop-price-old">ราคาปกติ ${escapeHtml(ev.oldPrice)}</div>
              </div>
              <div class="shop-price-new">${escapeHtml(ev.newPrice)}</div>
            </div>
            <div class="shop-chat-note">${escapeHtml(ev.chatNotice)}</div>
          </div>
        </div>
      `;

    case "password_terminal":
      return `
        <div class="artifact-box">
          <div class="artifact-bar">
            <span class="mono">${escapeHtml(ev.terminalTitle)}</span>
            <span class="text-danger mono">BRUTE-FORCE DETECTED</span>
          </div>
          <div class="artifact-content">
            <div class="terminal-log">
              ${ev.logs
                .map(
                  (line) =>
                    `<div class="log-${escapeHtml(line.type)}">${escapeHtml(line.text)}</div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `;

    case "fake_antivirus":
      return `
        <div class="artifact-box">
          <div class="artifact-bar">
            <span class="mono">${escapeHtml(ev.windowTitle)}</span>
            <span class="text-danger mono">POP-UP WINDOW</span>
          </div>
          <div class="artifact-content">
            <div class="scareware-box">
              <div class="scareware-head">🚨 ${escapeHtml(ev.headline)}</div>
              <p>${escapeHtml(ev.body)}</p>
              <div class="scareware-file">📥 ${escapeHtml(ev.fileName)}</div>
            </div>
          </div>
        </div>
      `;

    case "public_wifi":
      return `
        <div class="artifact-box">
          <div class="artifact-bar">
            <span class="mono">${escapeHtml(ev.panelTitle)}</span>
            <span class="text-cyan mono">3 NETWORKS FOUND</span>
          </div>
          <div class="artifact-content">
            <div class="wifi-list">
              ${ev.networks
                .map(
                  (net) => `
                  <div class="wifi-row ${net.status === "UNSAFE" ? "wifi-row--open" : ""}">
                    <div>
                      <strong>📶 ${escapeHtml(net.name)}</strong>
                      <div style="font-size:0.8rem;color:var(--text-secondary)">${escapeHtml(net.detail)}</div>
                    </div>
                    <span class="wifi-tag ${
                      net.status === "SAFE" ? "wifi-tag--safe" : "wifi-tag--danger"
                    }">
                      ${net.status === "SAFE" ? "ENCRYPTED" : "OPEN / PUBLIC"}
                    </span>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;

    default:
      return "";
  }
}

/* ==================== Stage Rendering & Choice Handling ==================== */
function renderStage(index) {
  const stage = GAME_STAGES[index];
  if (!stage) return;

  state.currentStageIndex = index;
  state.keypadUnlocked = false;
  state.keypadInput = "";

  dom.stageTerminalPath.textContent = stage.code;
  dom.stageThreatTag.textContent = stage.threatLevel;
  dom.stageKicker.textContent = `ด่านที่ ${stage.id} จาก ${GAME_STAGES.length}`;
  dom.stageTitle.textContent = stage.title;
  dom.stageStory.textContent = stage.story;
  dom.stageEvidence.innerHTML = renderEvidence(stage);
  dom.stageQuestion.textContent = stage.question;

  // Show question block, hide keypad initially
  dom.stageQuestionBlock.classList.remove("hidden");
  dom.keypadSection.classList.add("hidden");

  // Render choices
  dom.stageChoices.innerHTML = "";
  stage.choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.dataset.choiceId = choice.id;
    btn.innerHTML = `
      <span class="choice-letter">${escapeHtml(choice.id)}</span>
      <span>${escapeHtml(choice.text)}</span>
    `;
    btn.addEventListener("click", () => handleChoiceClick(stage, choice, btn));
    dom.stageChoices.appendChild(btn);
  });

  updateHUD();
}

function handleChoiceClick(stage, choice, btnEl) {
  if (!state.isGameActive || state.isModalOpen || btnEl.disabled) return;

  if (choice.isCorrect) {
    playTone("success");
    btnEl.classList.add("choice-btn--correct");

    // Disable all choices in current stage while modal is displayed
    dom.stageChoices.querySelectorAll(".choice-btn").forEach((b) => {
      b.disabled = true;
    });

    // Collect passcode digit if stage awards one (Stages 1–4)
    let rewardSlotNumber = null;
    if (stage.rewardDigit !== null) {
      state.collectedDigits.push(String(stage.rewardDigit));
      rewardSlotNumber = state.collectedDigits.length;
      updateHUD();
      showToast(`🔑 ปลดล็อกรหัสผ่านหลักที่ ${rewardSlotNumber}: เลข "${stage.rewardDigit}"`, "success");
    } else {
      showToast("🛡️ เชื่อมต่อช่องทางปลอดภัยแล้ว! ปลดล็อกแป้นพิมพ์ประตูทางออก", "success");
    }

    const isFinalStage = state.currentStageIndex === GAME_STAGES.length - 1;
    openFeedbackModal({
      isSuccess: true,
      title: choice.feedbackTitle,
      explanation: choice.feedback,
      rewardDigit: stage.rewardDigit,
      rewardSlotNumber,
      actionText: isFinalStage ? "เปิดแป้นพิมพ์รหัส 4 หลัก →" : "ไปยังด่านถัดไป →",
      onConfirm: () => {
        if (isFinalStage) {
          activateFinalKeypad();
        } else {
          renderStage(state.currentStageIndex + 1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      },
    });
  } else {
    // Wrong choice: deduct 20 points, shake card, disable this option, show explanation
    playTone("error");
    state.mistakes += 1;
    state.score = Math.max(0, state.score - GAME_CONFIG.wrongPenalty);
    btnEl.classList.add("choice-btn--wrong");
    btnEl.disabled = true;

    triggerShake(dom.stageCard);
    updateHUD();
    showToast(`⚠️ ตอบผิด! หัก -${GAME_CONFIG.wrongPenalty} คะแนน (คงเหลือ ${state.score})`, "error");

    openFeedbackModal({
      isSuccess: false,
      title: choice.feedbackTitle,
      explanation: choice.feedback,
      rewardDigit: null,
      actionText: "เข้าใจแล้ว — ลองเลือกคำตอบใหม่",
      onConfirm: null,
    });
  }
}

/* ==================== Educational Feedback Modal ==================== */
function openFeedbackModal({
  isSuccess,
  title,
  explanation,
  rewardDigit,
  rewardSlotNumber,
  actionText,
  onConfirm,
}) {
  state.isModalOpen = true;
  state.pendingModalAction = onConfirm;

  dom.modalCard.classList.remove("modal-card--success", "modal-card--error");
  dom.modalCard.classList.add(isSuccess ? "modal-card--success" : "modal-card--error");

  dom.modalIcon.textContent = isSuccess ? "✓" : "✕";
  dom.modalTag.textContent = isSuccess ? "SECURITY VERIFIED" : "SECURITY BREACH WARNING";
  dom.modalTitle.textContent = title;
  dom.modalExplanation.textContent = explanation;
  dom.btnModalAction.textContent = actionText;

  if (isSuccess && rewardDigit !== null && rewardDigit !== undefined) {
    dom.modalReward.classList.remove("hidden");
    dom.modalRewardSlot.textContent = `DIGIT #${rewardSlotNumber}`;
    dom.modalRewardDigit.textContent = String(rewardDigit);
  } else {
    dom.modalReward.classList.add("hidden");
  }

  if (!isSuccess) {
    dom.modalPenalty.classList.remove("hidden");
    dom.modalPenaltyScore.textContent = `คะแนนความปลอดภัยคงเหลือ: ${state.score} / ${GAME_CONFIG.initialScore}`;
  } else {
    dom.modalPenalty.classList.add("hidden");
  }

  dom.modalBackdrop.classList.remove("hidden");
  dom.btnModalAction.focus();
}

function closeFeedbackModal() {
  if (!state.isModalOpen) return;
  state.isModalOpen = false;
  dom.modalBackdrop.classList.add("hidden");

  const nextAction = state.pendingModalAction;
  state.pendingModalAction = null;
  if (typeof nextAction === "function") {
    nextAction();
  }
}

/* ==================== Stage 5B: Final 4-Digit Keypad ==================== */
function activateFinalKeypad() {
  state.keypadUnlocked = true;
  state.keypadInput = "";

  dom.stageQuestionBlock.classList.add("hidden");
  dom.keypadSection.classList.remove("hidden");

  // Populate inventory reminder panel
  const digitStages = GAME_STAGES.filter((s) => s.rewardDigit !== null);
  dom.keypadInventoryReminder.innerHTML = digitStages
    .map((s, idx) => {
      const collected = state.collectedDigits[idx] || "?";
      return `
        <div class="reminder-item">
          <span class="reminder-stage">ด่านที่ ${s.id}</span>
          <span class="reminder-digit">${escapeHtml(collected)}</span>
        </div>
      `;
    })
    .join("");

  updateKeypadDisplay();
  dom.keypadStatus.textContent = "รอรับรหัสผ่าน 4 หลัก...";
  dom.keypadStatus.className = "keypad-status mono";
  dom.keypadSection.scrollIntoView({ behavior: "smooth", block: "center" });
}

function updateKeypadDisplay() {
  const slots = dom.keypadDisplay.querySelectorAll(".kp-digit");
  slots.forEach((el, idx) => {
    const ch = state.keypadInput[idx];
    if (ch !== undefined) {
      el.textContent = ch;
      el.classList.add("kp-digit--filled");
    } else {
      el.textContent = "_";
      el.classList.remove("kp-digit--filled");
    }
  });
}

function handleKeypadPress(key) {
  if (!state.isGameActive || !state.keypadUnlocked || state.isModalOpen) return;

  if (key === "clear") {
    playTone("click");
    state.keypadInput = "";
    dom.keypadStatus.textContent = "ล้างรหัสแล้ว — กรุณาป้อนใหม่";
    dom.keypadStatus.className = "keypad-status mono";
  } else if (key === "backspace") {
    playTone("click");
    state.keypadInput = state.keypadInput.slice(0, -1);
  } else if (/^\d$/.test(key) && state.keypadInput.length < 4) {
    playTone("click");
    state.keypadInput += key;
  }

  updateKeypadDisplay();
}

function submitKeypadCode() {
  if (!state.isGameActive || !state.keypadUnlocked || state.isModalOpen) return;

  const targetCode = getTargetPasscode();

  if (state.keypadInput.length < 4) {
    playTone("error");
    dom.keypadStatus.textContent = "กรุณาป้อนรหัสผ่านให้ครบทั้ง 4 หลัก";
    dom.keypadStatus.className = "keypad-status mono keypad-status--error";
    triggerShake(dom.stageCard);
    return;
  }

  if (state.keypadInput === targetCode) {
    playTone("victory");
    dom.keypadStatus.textContent = "ACCESS GRANTED // ปลดล็อกประตูสำเร็จ!";
    dom.keypadStatus.className = "keypad-status mono keypad-status--success";
    showToast("🔓 รหัสผ่านถูกต้อง! กำลังเปิดประตูทางออกฉุกเฉิน...", "success");

    setTimeout(() => {
      finishGame(true);
    }, 650);
  } else {
    playTone("error");
    state.mistakes += 1;
    state.score = Math.max(0, state.score - GAME_CONFIG.wrongPenalty);
    updateHUD();

    dom.keypadStatus.textContent = `รหัส "${state.keypadInput}" ไม่ถูกต้อง! (-${GAME_CONFIG.wrongPenalty} คะแนน)`;
    dom.keypadStatus.className = "keypad-status mono keypad-status--error";
    triggerShake(dom.stageCard);
    showToast(`⚠️ รหัสประตูไม่ถูกต้อง! หัก -${GAME_CONFIG.wrongPenalty} คะแนน`, "error");

    state.keypadInput = "";
    updateKeypadDisplay();
  }
}

/* ==================== Badge & End Screen ==================== */
function getEarnedBadge(isVictory, score) {
  if (!isVictory) {
    return {
      emoji: "🔒",
      en: "LOCKDOWN BREACHED",
      th: "หมดเวลา — ระบบล็อกประตูอัตโนมัติ",
      style: "danger",
    };
  }
  if (score === 100) {
    return {
      emoji: "🏆",
      en: "CYBER GUARDIAN",
      th: "ผู้พิทักษ์ไซเบอร์ระดับสูงสุด (ไร้ข้อผิดพลาด)",
      style: "cyan",
    };
  }
  if (score >= 80) {
    return {
      emoji: "🛡️",
      en: "CYBER DEFENDER",
      th: "แนวหน้าป้องกันภัยคุกคามไซเบอร์",
      style: "cyan",
    };
  }
  if (score >= 60) {
    return {
      emoji: "⚡",
      en: "SECURITY ANALYST",
      th: "นักวิเคราะห์ความปลอดภัยดิจิทัล",
      style: "amber",
    };
  }
  return {
    emoji: "🔑",
    en: "CYBER SURVIVOR",
    th: "ผู้รอดชีวิตจากปฏิบัติการล็อกดาวน์",
    style: "amber",
  };
}

function finishGame(isVictory) {
  state.isGameActive = false;
  stopTimer();
  closeFeedbackModal();

  const secondsUsed = GAME_CONFIG.durationSeconds - state.remainingSeconds;
  const badge = getEarnedBadge(isVictory, state.score);

  dom.endStatusPill.textContent = isVictory ? "LOCKDOWN CLEARED" : "TIME EXPIRED";
  dom.endStatusPill.className = `badge-live mono ${
    isVictory ? "badge-live--cyan" : "badge-live--danger"
  }`;

  dom.endBadgeDisplay.className = `badge-showcase ${
    badge.style === "amber"
      ? "badge-showcase--amber"
      : badge.style === "danger"
      ? "badge-showcase--danger"
      : ""
  }`;
  dom.endBadgeDisplay.innerHTML = `
    <span class="badge-emoji" aria-hidden="true">${badge.emoji}</span>
    <span class="badge-rank-en">${escapeHtml(badge.en)}</span>
    <span class="badge-rank-th">${escapeHtml(badge.th)}</span>
  `;

  if (isVictory) {
    dom.endTitle.textContent = "ภารกิจสำเร็จ! หลบหนีจาก Digital Lockdown ได้แล้ว";
    dom.endSubtitle.textContent =
      "คุณสามารถรับมือภัยคุกคามไซเบอร์ทั้ง 5 ด่าน และป้อนรหัสปลดล็อกประตูฉุกเฉินได้ทันเวลา";
  } else {
    dom.endTitle.textContent = "หมดเวลา! ปฏิบัติการหลบหนีไม่สำเร็จ";
    dom.endSubtitle.textContent =
      "เวลา 15:00 นาทีหมดลงก่อนที่จะปลดล็อกประตูทางออกได้ ลองทบทวนบทเรียนแล้วเริ่มภารกิจใหม่อีกครั้ง!";
  }

  dom.endPlayerName.textContent = state.playerName;
  dom.endStudentId.textContent = state.studentId;
  dom.endScore.textContent = `${state.score} / ${GAME_CONFIG.initialScore}`;
  dom.endTimeUsed.textContent = formatTime(secondsUsed);
  dom.endMistakes.textContent = `${state.mistakes} ครั้ง`;
  dom.endPasscode.textContent = isVictory ? getTargetPasscode() : state.collectedDigits.join("") || "—";

  dom.endTakeawaysList.innerHTML = GAME_STAGES.map(
    (stage) => `
      <li>
        <span class="takeaway-badge">ด่าน ${stage.id}</span>
        <span>${escapeHtml(stage.keyTakeaway)}</span>
      </li>
    `
  ).join("");

  showScreen("end");
}

/* ==================== Start & Restart Flow ==================== */
function startGame(playerName, studentId) {
  state.playerName = playerName;
  state.studentId = studentId;
  state.score = GAME_CONFIG.initialScore;
  state.remainingSeconds = GAME_CONFIG.durationSeconds;
  state.currentStageIndex = 0;
  state.collectedDigits = [];
  state.mistakes = 0;
  state.keypadUnlocked = false;
  state.keypadInput = "";
  state.isGameActive = true;
  state.warned5Min = false;
  state.warned1Min = false;

  playTone("success");
  showScreen("game");
  renderStage(0);
  startTimer();
  showToast(`🚀 ยินดีต้อนรับ ${playerName} — เริ่มจับเวลา 15:00 นาที!`, "cyan");
}

function restartGame() {
  stopTimer();
  state.isGameActive = false;
  state.keypadUnlocked = false;
  state.collectedDigits = [];
  state.score = GAME_CONFIG.initialScore;
  state.remainingSeconds = GAME_CONFIG.durationSeconds;
  playTone("click");
  showScreen("start");
  dom.inputPlayerName.focus();
}

/* ==================== Event Listeners ==================== */
function initEventListeners() {
  // Start Form submission
  dom.startForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = dom.inputPlayerName.value.trim();
    const id = dom.inputStudentId.value.trim();

    if (!name || !id) {
      dom.formError.textContent = "กรุณากรอกทั้งชื่อ-นามสกุล และรหัสนักเรียน/ห้องเรียนก่อนเริ่มภารกิจ";
      dom.formError.classList.remove("hidden");
      playTone("error");
      if (!name) dom.inputPlayerName.focus();
      else dom.inputStudentId.focus();
      return;
    }

    dom.formError.classList.add("hidden");
    startGame(name, id);
  });

  // Clear inline form error on typing
  [dom.inputPlayerName, dom.inputStudentId].forEach((input) => {
    input.addEventListener("input", () => {
      dom.formError.classList.add("hidden");
    });
  });

  // Modal confirm button
  dom.btnModalAction.addEventListener("click", () => {
    playTone("click");
    closeFeedbackModal();
  });

  // Sound toggle button
  dom.btnSoundToggle.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    dom.soundIcon.textContent = state.soundEnabled ? "🔊" : "🔇";
    if (state.soundEnabled) playTone("click");
    showToast(state.soundEnabled ? "เปิดเสียงเอฟเฟกต์แล้ว" : "ปิดเสียงเอฟเฟกต์แล้ว", "cyan");
  });

  // Keypad buttons
  document.querySelectorAll(".kp-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleKeypadPress(btn.dataset.key);
    });
  });

  dom.btnKeypadSubmit.addEventListener("click", submitKeypadCode);

  // Physical Keyboard support for Modal & Final Keypad
  document.addEventListener("keydown", (event) => {
    if (state.isModalOpen) {
      if (event.key === "Escape" || event.key === "Enter") {
        event.preventDefault();
        closeFeedbackModal();
      }
      return;
    }

    if (state.isGameActive && state.keypadUnlocked) {
      if (/^\d$/.test(event.key)) {
        event.preventDefault();
        handleKeypadPress(event.key);
      } else if (event.key === "Backspace") {
        event.preventDefault();
        handleKeypadPress("backspace");
      } else if (event.key === "Escape" || event.key === "Delete") {
        event.preventDefault();
        handleKeypadPress("clear");
      } else if (event.key === "Enter") {
        event.preventDefault();
        submitKeypadCode();
      }
    }
  });

  // Restart button on End Screen
  dom.btnRestart.addEventListener("click", restartGame);
}

// Initialize app on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  initEventListeners();
});
