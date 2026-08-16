// ==========================================
// PIGGY COIN
// questions.js
// ==========================================


// ==========================================
// ระดับง่าย
// ==========================================

const easyQuestions = [

    {
        question: "HTML ใช้สำหรับอะไร?",
        choices: [
            "สร้างโครงสร้างเว็บไซต์",
            "ตกแต่งเว็บไซต์",
            "สร้างฐานข้อมูล",
            "ตัดต่อวิดีโอ"
        ],
        answer: 0,
        explanation:
            "HTML ใช้สร้างโครงสร้างและเนื้อหาของเว็บไซต์"
    },

    {
        question: "CSS ใช้สำหรับอะไร?",
        choices: [
            "สร้างโครงสร้างเว็บไซต์",
            "ตกแต่งเว็บไซต์",
            "สร้างฐานข้อมูล",
            "สร้างระบบปฏิบัติการ"
        ],
        answer: 1,
        explanation:
            "CSS ใช้ตกแต่งเว็บไซต์ เช่น สี ขนาดตัวอักษร และการจัดวาง"
    },

    {
        question: "JavaScript ใช้ทำอะไร?",
        choices: [
            "เพิ่มการโต้ตอบให้เว็บไซต์",
            "สร้างจอภาพ",
            "สร้างคีย์บอร์ด",
            "สร้างอินเทอร์เน็ต"
        ],
        answer: 0,
        explanation:
            "JavaScript ทำให้เว็บไซต์สามารถโต้ตอบกับผู้ใช้ได้"
    },

    {
        question: "VS Code คืออะไร?",
        choices: [
            "เกม",
            "โปรแกรมเขียนโค้ด",
            "เว็บเบราว์เซอร์",
            "โปรแกรมดูหนัง"
        ],
        answer: 1,
        explanation:
            "Visual Studio Code เป็นโปรแกรมสำหรับเขียนและแก้ไขโค้ด"
    },

    {
        question: "HTML มีนามสกุลไฟล์อะไร?",
        choices: [
            ".css",
            ".js",
            ".html",
            ".png"
        ],
        answer: 2,
        explanation:
            "ไฟล์ HTML ใช้นามสกุล .html"
    },

    {
        question: "CSS มีนามสกุลไฟล์อะไร?",
        choices: [
            ".html",
            ".css",
            ".js",
            ".jpg"
        ],
        answer: 1,
        explanation:
            "ไฟล์ CSS ใช้นามสกุล .css"
    },

    {
        question: "JavaScript มีนามสกุลไฟล์อะไร?",
        choices: [
            ".js",
            ".html",
            ".css",
            ".exe"
        ],
        answer: 0,
        explanation:
            "ไฟล์ JavaScript ใช้นามสกุล .js"
    },

    {
        question: "Google Chrome คืออะไร?",
        choices: [
            "เว็บเบราว์เซอร์",
            "ภาษาโปรแกรม",
            "ฐานข้อมูล",
            "โปรแกรมเขียนโค้ด"
        ],
        answer: 0,
        explanation:
            "Google Chrome เป็นเว็บเบราว์เซอร์สำหรับเปิดเว็บไซต์"
    },

    {
        question: "แท็กใดใช้สร้างปุ่มใน HTML?",
        choices: [
            "<img>",
            "<button>",
            "<table>",
            "<title>"
        ],
        answer: 1,
        explanation:
            "แท็ก <button> ใช้สำหรับสร้างปุ่ม"
    },

    {
        question: "JavaScript สามารถใช้สร้างเกมได้หรือไม่?",
        choices: [
            "ได้",
            "ไม่ได้",
            "ได้เฉพาะมือถือ",
            "ได้เฉพาะ Chrome"
        ],
        answer: 0,
        explanation:
            "JavaScript สามารถใช้สร้างเกมบนเว็บไซต์ได้"
    }

];


// ==========================================
// ระดับปานกลาง
// ==========================================

const mediumQuestions = [

    {
        question: "คำสั่งใดใช้แสดงข้อความใน Console?",
        choices: [
            "console.log()",
            "print()",
            "show()",
            "display()"
        ],
        answer: 0,
        explanation:
            "console.log() ใช้แสดงข้อมูลใน Console ของเบราว์เซอร์"
    },

    {
        question: "localStorage ใช้ทำอะไร?",
        choices: [
            "เก็บข้อมูลในเบราว์เซอร์",
            "สร้างรูปภาพ",
            "สร้างเสียง",
            "เปิดกล้อง"
        ],
        answer: 0,
        explanation:
            "localStorage ใช้เก็บข้อมูลไว้ในเบราว์เซอร์"
    },

    {
        question: "คำสั่งใดใช้เปลี่ยนหน้าเว็บ?",
        choices: [
            "window.location.href",
            "window.change",
            "page.go",
            "html.href"
        ],
        answer: 0,
        explanation:
            "window.location.href สามารถใช้เปลี่ยน URL หรือหน้าเว็บได้"
    },

    {
        question: "DOM ย่อมาจากอะไร?",
        choices: [
            "Document Object Model",
            "Data Object Method",
            "Digital Object Mode",
            "Document Online Model"
        ],
        answer: 0,
        explanation:
            "DOM ย่อมาจาก Document Object Model"
    },

    {
        question: "คำสั่งใดใช้เลือก Element ด้วย ID?",
        choices: [
            "getElementById()",
            "getId()",
            "selectId()",
            "findId()"
        ],
        answer: 0,
        explanation:
            "document.getElementById() ใช้เลือก Element จาก ID"
    },

    {
        question: "Array ใช้สำหรับอะไร?",
        choices: [
            "เก็บข้อมูลหลายค่า",
            "สร้างสี",
            "เปิดเว็บไซต์",
            "สร้างไฟล์ CSS"
        ],
        answer: 0,
        explanation:
            "Array ใช้เก็บข้อมูลหลายค่าไว้ในตัวแปรเดียว"
    },

    {
        question: "Math.random() ใช้ทำอะไร?",
        choices: [
            "สร้างเลขสุ่ม",
            "คำนวณคะแนน",
            "เปลี่ยนสี",
            "เปิดไฟล์"
        ],
        answer: 0,
        explanation:
            "Math.random() ใช้สร้างตัวเลขสุ่ม"
    },

    {
        question: "setTimeout() ใช้ทำอะไร?",
        choices: [
            "หน่วงเวลาการทำงาน",
            "สร้างปุ่ม",
            "สร้างรูปภาพ",
            "ลบเว็บไซต์"
        ],
        answer: 0,
        explanation:
            "setTimeout() ใช้กำหนดให้โค้ดทำงานหลังจากเวลาที่กำหนด"
    },

    {
        question: "คำสั่ง === ใช้ทำอะไร?",
        choices: [
            "เปรียบเทียบค่าและชนิดข้อมูล",
            "บวกตัวเลข",
            "ลบตัวเลข",
            "สร้างตัวแปร"
        ],
        answer: 0,
        explanation:
            "=== ตรวจสอบทั้งค่าและชนิดข้อมูล"
    },

    {
        question: "CSS Media Query ใช้สำหรับอะไร?",
        choices: [
            "ทำเว็บไซต์รองรับหน้าจอต่าง ๆ",
            "สร้างฐานข้อมูล",
            "สร้าง JavaScript",
            "สร้างไฟล์ HTML"
        ],
        answer: 0,
        explanation:
            "Media Query ช่วยปรับรูปแบบเว็บไซต์ให้เหมาะกับขนาดหน้าจอ"
    }

];


// ==========================================
// ระดับยาก
// ==========================================

const hardQuestions = [

    {
        question: "อะไรคือประโยชน์ของการใช้ const?",
        choices: [
            "ป้องกันการกำหนดค่าใหม่ให้ตัวแปร",
            "ทำให้ตัวแปรสุ่ม",
            "สร้าง HTML",
            "สร้าง CSS"
        ],
        answer: 0,
        explanation:
            "const ใช้ประกาศตัวแปรที่ไม่สามารถกำหนดค่าใหม่ได้"
    },

    {
        question: "event listener ใช้ทำอะไร?",
        choices: [
            "ตรวจจับเหตุการณ์จากผู้ใช้",
            "สร้างฐานข้อมูล",
            "บีบอัดรูปภาพ",
            "สร้างระบบปฏิบัติการ"
        ],
        answer: 0,
        explanation:
            "Event Listener ใช้ตรวจจับเหตุการณ์ เช่น การคลิกปุ่ม"
    },

    {
        question: "JSON เหมาะกับงานใด?",
        choices: [
            "แลกเปลี่ยนและจัดเก็บข้อมูล",
            "ตกแต่งหน้าเว็บ",
            "สร้างภาพ",
            "สร้างเสียง"
        ],
        answer: 0,
        explanation:
            "JSON เป็นรูปแบบข้อมูลที่นิยมใช้แลกเปลี่ยนข้อมูล"
    },

    {
        question: "ฟังก์ชันคืออะไร?",
        choices: [
            "ชุดคำสั่งที่สามารถเรียกใช้งาน",
            "ไฟล์รูปภาพ",
            "ฐานข้อมูล",
            "เว็บไซต์"
        ],
        answer: 0,
        explanation:
            "Function คือชุดคำสั่งที่สามารถเรียกใช้เมื่อจำเป็น"
    },

    {
        question: "ทำไมควรแยก CSS ออกจาก HTML?",
        choices: [
            "จัดการโค้ดได้ง่ายขึ้น",
            "ทำให้ HTML หายไป",
            "ทำให้ JavaScript ทำงานแทน",
            "ทำให้ไม่ต้องใช้ Browser"
        ],
        answer: 0,
        explanation:
            "การแยก CSS ทำให้โครงสร้างและรูปแบบเว็บไซต์จัดการได้ง่ายขึ้น"
    },

    {
        question: "Callback Function คืออะไร?",
        choices: [
            "ฟังก์ชันที่ส่งไปให้ฟังก์ชันอื่นเรียกใช้",
            "ตัวแปรชนิดหนึ่ง",
            "ไฟล์ CSS",
            "คำสั่ง HTML"
        ],
        answer: 0,
        explanation:
            "Callback คือฟังก์ชันที่ถูกส่งเป็น argument และเรียกใช้ภายหลัง"
    },

    {
        question: "Responsive Web Design คืออะไร?",
        choices: [
            "เว็บไซต์ปรับตามขนาดหน้าจอ",
            "เว็บไซต์ที่ใช้ได้เฉพาะคอม",
            "เว็บไซต์ที่ไม่มี CSS",
            "เว็บไซต์ที่ไม่มี JavaScript"
        ],
        answer: 0,
        explanation:
            "Responsive Design ทำให้เว็บไซต์เหมาะกับมือถือ แท็บเล็ต และคอมพิวเตอร์"
    },

    {
        question: "ทำไมเกมควรป้องกันการกดปุ่มคำตอบซ้ำ?",
        choices: [
            "ป้องกันคะแนนหรือข้อเพิ่มซ้ำ",
            "ทำให้เว็บไซต์เร็วขึ้น",
            "ทำให้สีเปลี่ยน",
            "ทำให้รูปใหญ่ขึ้น"
        ],
        answer: 0,
        explanation:
            "การล็อกปุ่มช่วยป้องกันการเรียกฟังก์ชันซ้ำและคะแนนผิดพลาด"
    },

    {
        question: "localStorage เก็บข้อมูลในรูปแบบใดเป็นหลัก?",
        choices: [
            "String",
            "รูปภาพเท่านั้น",
            "เสียงเท่านั้น",
            "Video"
        ],
        answer: 0,
        explanation:
            "localStorage จัดเก็บข้อมูลเป็น String จึงมักใช้ JSON หรือแปลงตัวเลขก่อนใช้งาน"
    },

    {
        question: "ข้อใดช่วยให้ JavaScript โหลดหลัง HTML?",
        choices: [
            "วาง script ก่อนปิด body",
            "ลบ HTML",
            "ลบ CSS",
            "ใช้รูปภาพแทน"
        ],
        answer: 0,
        explanation:
            "การวาง script ก่อนปิด body ช่วยให้ HTML ถูกสร้างก่อน JavaScript ทำงาน"
    }

];