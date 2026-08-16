// ==========================================
// PIGGY COIN
// script.js
// ==========================================


// ==========================================
// 1. หน้า Splash
// ==========================================

const startBtn = document.getElementById("startBtn");

if (startBtn) {

    startBtn.addEventListener("click", function () {

        window.location.href = "menu.html";

    });

}


// ==========================================
// 2. เลือกระดับ
// ==========================================

function selectLevel(level) {

    // บันทึกระดับ
    localStorage.setItem("level", level);

    // เริ่มคะแนนใหม่
    localStorage.setItem("score", "0");

    // เริ่มเหรียญใหม่ของเกมรอบนี้
    localStorage.setItem("coin", "0");

    // เริ่มข้อที่ 1
    localStorage.setItem("currentIndex", "0");

    // ไปหน้าคำถาม
    window.location.href = "game.html";

}


// ==========================================
// 3. ตัวแปรสำหรับเกม
// ==========================================

let questions = [];

let currentIndex = 0;

let currentQuestion = null;

let answerLocked = false;


// ==========================================
// 4. เริ่มเกม
// ==========================================

const questionElement =
    document.getElementById("question");


if (questionElement) {

    startGame();

}


// ==========================================
// 5. ฟังก์ชันเริ่มเกม
// ==========================================

function startGame() {

    // ดึงระดับที่เลือก
    const level =
        localStorage.getItem("level");


    // ตรวจสอบระดับ

    if (level === "easy") {

        questions = [...easyQuestions];

    }

    else if (level === "medium") {

        questions = [...mediumQuestions];

    }

    else if (level === "hard") {

        questions = [...hardQuestions];

    }

    else {

        // ถ้าไม่ได้เลือกระดับ
        window.location.href = "level.html";

        return;

    }


    // ======================================
    // สุ่มคำถาม
    // ======================================

    questions.sort(
        function () {

            return Math.random() - 0.5;

        }
    );


    // เอาแค่ 10 ข้อ

    questions =
        questions.slice(0, 10);


    // อ่านข้อปัจจุบัน

    currentIndex =
        Number(
            localStorage.getItem("currentIndex")
        ) || 0;


    // โหลดคำถาม

    loadQuestion();

}


// ==========================================
// 6. โหลดคำถาม
// ==========================================

function loadQuestion() {

    // ตรวจว่าครบ 10 ข้อหรือยัง

    if (currentIndex >= 10) {

        finishGame();

        return;

    }


    // เลือกคำถาม

    currentQuestion =
        questions[currentIndex];


    // ถ้าไม่มีคำถาม

    if (!currentQuestion) {

        console.error(
            "ไม่พบคำถาม"
        );

        return;

    }


    // ======================================
    // แสดงคำถาม
    // ======================================

    questionElement.innerHTML =
        currentQuestion.question;


    // ======================================
    // แสดงตัวเลือก
    // ======================================

    document.getElementById("btn1").innerHTML =
        currentQuestion.choices[0];

    document.getElementById("btn2").innerHTML =
        currentQuestion.choices[1];

    document.getElementById("btn3").innerHTML =
        currentQuestion.choices[2];

    document.getElementById("btn4").innerHTML =
        currentQuestion.choices[3];


    // ======================================
    // แสดงเลขข้อ
    // ======================================

    const questionNumber =
        document.getElementById(
            "questionNumber"
        );


    if (questionNumber) {

        questionNumber.innerHTML =
            "ข้อที่ " +
            (currentIndex + 1) +
            " / 10";

    }


    // ======================================
    // แสดงคะแนน
    // ======================================

    updateScore();


    // ======================================
    // แสดงระดับ
    // ======================================

    showLevel();


    // ปลดล็อกการตอบ

    answerLocked = false;

}


// ==========================================
// 7. แสดงระดับ
// ==========================================

function showLevel() {

    const levelText =
        document.getElementById(
            "levelText"
        );


    if (!levelText) {
        return;
    }


    const level =
        localStorage.getItem("level");


    if (level === "easy") {

        levelText.innerHTML =
            "🟢 ระดับ : ง่าย";

    }

    else if (level === "medium") {

        levelText.innerHTML =
            "🟡 ระดับ : ปานกลาง";

    }

    else if (level === "hard") {

        levelText.innerHTML =
            "🔴 ระดับ : ยาก";

    }

}


// ==========================================
// 8. แสดงคะแนน
// ==========================================

function updateScore() {

    const scoreText =
        document.getElementById(
            "scoreText"
        );


    if (!scoreText) {
        return;
    }


    const score =
        Number(
            localStorage.getItem("score")
        ) || 0;


    scoreText.innerHTML =
        "🪙 คะแนน : " +
        score;

}


// ==========================================
// 9. ตรวจคำตอบ
// ==========================================

function checkAnswer(choice) {

    // ถ้ากำลังแสดง Popup
    // ห้ามกดซ้ำ

    if (answerLocked) {

        return;

    }


    answerLocked = true;


    // ดึงคะแนนปัจจุบัน

    let score =
        Number(
            localStorage.getItem("score")
        ) || 0;


    // ดึงเหรียญ

    let coin =
        Number(
            localStorage.getItem("coin")
        ) || 0;


    // ======================================
    // ดึง Popup
    // ======================================

    const popup =
        document.getElementById(
            "popup"
        );


    const popupText =
        document.getElementById(
            "popupText"
        );


    const answerExplain =
        document.getElementById(
            "answerExplain"
        );


    // ======================================
    // ตรวจว่าถูกหรือผิด
    // ======================================

    if (
        choice ===
        currentQuestion.answer
    ) {

        // ==============================
        // ตอบถูก
        // ==============================

        score += 10;

        coin += 10;


        // บันทึก

        localStorage.setItem(
            "score",
            score
        );


        localStorage.setItem(
            "coin",
            coin
        );


        // Popup

        popupText.innerHTML =
            "✅ ตอบถูก!";


        popupText.style.color =
            "green";


        answerExplain.innerHTML =
            "🪙 ได้รับ +10 คะแนน<br>" +
            "💰 ได้รับ +10 เหรียญ";

    }

    else {

        // ==============================
        // ตอบผิด
        // ==============================

        popupText.innerHTML =
            "❌ ตอบผิด";


        popupText.style.color =
            "red";


        // แสดงเฉลย

        answerExplain.innerHTML =
            "💡 <b>เฉลย</b><br><br>" +

            currentQuestion.choices[
                currentQuestion.answer
            ] +

            "<br><br>" +

            currentQuestion.explanation;

    }


    // ======================================
    // แสดงคะแนนใหม่
    // ======================================

    updateScore();


    // ======================================
    // เปิด Popup
    // ======================================

    popup.style.display =
        "flex";


    // ======================================
    // รอ 2.5 วินาที
    // แล้วไปข้อถัดไป
    // ======================================

    setTimeout(
        function () {

            popup.style.display =
                "none";


            // เพิ่มเลขข้อ

            currentIndex++;


            // บันทึกข้อปัจจุบัน

            localStorage.setItem(
                "currentIndex",
                currentIndex
            );


            // โหลดข้อใหม่

            loadQuestion();

        },

        2500
    );

}


// ==========================================
// 10. จบเกม
// ==========================================

function finishGame() {

    // ดึงคะแนน

    const score =
        Number(
            localStorage.getItem("score")
        ) || 0;


    // ดึงคะแนนสูงสุด

    const oldHighScore =
        Number(
            localStorage.getItem("highScore")
        ) || 0;


    // ถ้าคะแนนใหม่สูงกว่า

    if (score > oldHighScore) {

        localStorage.setItem(
            "highScore",
            score
        );

    }


    // รีเซ็ตข้อสำหรับการเล่นครั้งต่อไป

    localStorage.setItem(
        "currentIndex",
        "0"
    );


    // ไปหน้าสรุป

    window.location.href =
        "summary.html";

}


// ==========================================
// 11. หน้า Summary
// ==========================================

const scoreShow =
    document.getElementById(
        "scoreShow"
    );


const coinShow =
    document.getElementById(
        "coinShow"
    );


if (scoreShow) {

    const score =
        Number(
            localStorage.getItem("score")
        ) || 0;


    scoreShow.innerHTML =
        "🏆 คะแนน : " +
        score +
        " / 100";

}


if (coinShow) {

    const coin =
        Number(
            localStorage.getItem("coin")
        ) || 0;


    coinShow.innerHTML =
        "🪙 เหรียญ : " +
        coin;

}


// ==========================================
// 12. หน้า Score
// ==========================================

const totalScore =
    document.getElementById(
        "totalScore"
    );


const totalCoin =
    document.getElementById(
        "totalCoin"
    );


const highScore =
    document.getElementById(
        "highScore"
    );


if (totalScore) {

    const score =
        Number(
            localStorage.getItem("score")
        ) || 0;


    totalScore.innerHTML =
        "🏆 คะแนน : " +
        score;

}


if (totalCoin) {

    const coin =
        Number(
            localStorage.getItem("coin")
        ) || 0;


    totalCoin.innerHTML =
        "🪙 เหรียญ : " +
        coin;

}


if (highScore) {

    const high =
        Number(
            localStorage.getItem("highScore")
        ) || 0;


    highScore.innerHTML =
        "⭐ คะแนนสูงสุด : " +
        high;

}


// ==========================================
// 13. ปุ่มเล่นใหม่
// ==========================================

const playAgain =
    document.getElementById(
        "playAgain"
    );


if (playAgain) {

    playAgain.addEventListener(
        "click",

        function () {

            localStorage.setItem(
                "score",
                "0"
            );


            localStorage.setItem(
                "coin",
                "0"
            );


            localStorage.setItem(
                "currentIndex",
                "0"
            );


            window.location.href =
                "level.html";

        }

    );

}


// ==========================================
// 14. ปุ่มกลับเมนู
// ==========================================

const homeBtn =
    document.getElementById(
        "homeBtn"
    );


if (homeBtn) {

    homeBtn.addEventListener(
        "click",

        function () {

            window.location.href =
                "menu.html";

        }

    );

}