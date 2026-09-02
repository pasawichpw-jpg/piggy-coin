
// ==========================================
// 📊 PIGGY COIN - ระบบคะแนนสะสม
// ==========================================

// สร้างข้อมูลเริ่มต้น

if (localStorage.getItem("totalGames") === null) {
    localStorage.setItem("totalGames", "0");
}

if (localStorage.getItem("totalCorrectAnswers") === null) {
    localStorage.setItem("totalCorrectAnswers", "0");
}

if (localStorage.getItem("totalQuestionsAnswered") === null) {
    localStorage.setItem("totalQuestionsAnswered", "0");
}

if (localStorage.getItem("totalScoreAll") === null) {
    localStorage.setItem("totalScoreAll", "0");
}// ========================================
// 🪙 PIGGY COIN - ระบบเหรียญกลาง
// ========================================

// สร้างเหรียญเริ่มต้น
if (localStorage.getItem("coins") === null) {
    localStorage.setItem("coins", "0");
}

// ดึงจำนวนเหรียญ
function getCoins() {
    return Number(localStorage.getItem("coins")) || 0;
}

// เพิ่มเหรียญ
function addCoins(amount) {

    let coins = getCoins();

    coins += amount;

    localStorage.setItem("coins", coins);

    console.log("เหรียญปัจจุบัน:", coins);
}

// ใช้เหรียญ
function spendCoins(amount) {

    let coins = getCoins();

    if (coins < amount) {
        return false;
    }

    coins -= amount;

    localStorage.setItem("coins", coins);

    return true;
}

// อัปเดตจำนวนเหรียญบนหน้าเว็บ
function updateCoinDisplay() {

    const coins = getCoins();

    const shopCoins = document.getElementById("shopCoins");

    if (shopCoins) {
        shopCoins.textContent = coins;
    }

    const totalCoinShow =
        document.getElementById("totalCoinShow");

    if (totalCoinShow) {
        totalCoinShow.textContent = coins;
    }

}


// ==========================================
// 🐷 PIGGY COIN
// SCRIPT.JS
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

    localStorage.setItem("level", level);

    // คะแนนรอบใหม่
    localStorage.setItem("score", "0");

    // เหรียญที่ได้ในรอบนี้
    localStorage.setItem("coin", "0");

    localStorage.setItem("currentIndex", "0");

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

    const level =
        localStorage.getItem("level");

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

        window.location.href = "level.html";
        return;

    }


    // สุ่มคำถาม
    questions.sort(function () {
        return Math.random() - 0.5;
    });


    // เลือก 10 ข้อ
    questions = questions.slice(0, 10);


    currentIndex =
        Number(localStorage.getItem("currentIndex")) || 0;


    loadQuestion();

}


// ==========================================
// 6. โหลดคำถาม
// ==========================================

function loadQuestion() {

    if (currentIndex >= 10) {

        finishGame();
        return;

    }


    currentQuestion =
        questions[currentIndex];


    if (!currentQuestion) {

        console.error("ไม่พบคำถาม");
        return;

    }


    // แสดงคำถาม
    questionElement.innerHTML =
        currentQuestion.question;


    // แสดงตัวเลือก
    document.getElementById("btn1").innerHTML =
        currentQuestion.choices[0];

    document.getElementById("btn2").innerHTML =
        currentQuestion.choices[1];

    document.getElementById("btn3").innerHTML =
        currentQuestion.choices[2];

    document.getElementById("btn4").innerHTML =
        currentQuestion.choices[3];


    // เลขข้อ
    const questionNumber =
        document.getElementById("questionNumber");

    if (questionNumber) {

        questionNumber.innerHTML =
            "ข้อที่ " +
            (currentIndex + 1) +
            " / 10";

    }


    updateScore();

    showLevel();

    answerLocked = false;

}


// ==========================================
// 7. แสดงระดับ
// ==========================================

function showLevel() {

    const levelText =
        document.getElementById("levelText");

    if (!levelText) return;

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
        document.getElementById("scoreText");

    if (!scoreText) return;

    const score =
        Number(localStorage.getItem("score")) || 0;

    scoreText.innerHTML =
        "🪙 คะแนน : " + score;

}


// ==========================================
// 9. ตรวจคำตอบ
// ==========================================

function checkAnswer(choice) {

    if (answerLocked) {
        return;
    }

    answerLocked = true;


    let score =
        Number(localStorage.getItem("score")) || 0;


    let coin =
        Number(localStorage.getItem("coin")) || 0;


    const popup =
        document.getElementById("popup");

    const popupText =
        document.getElementById("popupText");

    const answerExplain =
        document.getElementById("answerExplain");


    if (
        choice === currentQuestion.answer
    ) {

        // ============================
        // ✅ ตอบถูก
        // ============================

        score += 10;

        // เหรียญรอบนี้
        coin += 10;

        // 🪙 เหรียญสะสมสำหรับร้านค้า
        addCoins(10);


        localStorage.setItem("score", score);

        localStorage.setItem("coin", coin);


        popupText.innerHTML =
            "✅ ตอบถูก!";

        popupText.style.color =
            "green";


        answerExplain.innerHTML =
            "🪙 ได้รับ +10 คะแนน<br>" +
            "💰 ได้รับ +10 เหรียญ";

    }

    else {

        // ============================
        // ❌ ตอบผิด
        // ============================

        popupText.innerHTML =
            "❌ ตอบผิด";

        popupText.style.color =
            "red";


        answerExplain.innerHTML =
            "💡 <b>เฉลย</b><br><br>" +

            currentQuestion.choices[
                currentQuestion.answer
            ] +

            "<br><br>" +

            currentQuestion.explanation;

    }


    updateScore();


    if (popup) {
        popup.style.display = "flex";
    }


    setTimeout(function () {

        if (popup) {
            popup.style.display = "none";
        }


        currentIndex++;


        localStorage.setItem(
            "currentIndex",
            currentIndex
        );


        loadQuestion();

    }, 2500);

}


// ==========================================
// 10. จบเกม
// ==========================================

function finishGame() {

    const score =
        Number(localStorage.getItem("score")) || 0;


    const oldHighScore =
        Number(localStorage.getItem("highScore")) || 0;


    if (score > oldHighScore) {

        localStorage.setItem(
            "highScore",
            score
        );

    }


    localStorage.setItem(
        "currentIndex",
        "0"
    );


    window.location.href =
        "summary.html";

}


// ==========================================
// 11. หน้า Summary
// ==========================================

const scoreShow =
    document.getElementById("scoreShow");

const coinShow =
    document.getElementById("coinShow");


if (scoreShow) {

    const score =
        Number(localStorage.getItem("score")) || 0;


    scoreShow.innerHTML =
        "🏆 คะแนน : " +
        score +
        " / 100";

}


if (coinShow) {

    const coin =
        Number(localStorage.getItem("coin")) || 0;


    coinShow.innerHTML =
        "🪙 เหรียญที่ได้รอบนี้ : " +
        coin;

}


// ==========================================
// 12. หน้า Score
// ==========================================

const totalScore =
    document.getElementById("totalScore");

const totalCoin =
    document.getElementById("totalCoin");

const highScore =
    document.getElementById("highScore");


if (totalScore) {

    const score =
        Number(localStorage.getItem("score")) || 0;


    totalScore.innerHTML =
        "🏆 คะแนน : " + score;

}


if (totalCoin) {

    // ใช้เหรียญสะสมจริง
    totalCoin.innerHTML =
        "🪙 เหรียญสะสม : " +
        getCoins();

}


if (highScore) {

    const high =
        Number(localStorage.getItem("highScore")) || 0;


    highScore.innerHTML =
        "⭐ คะแนนสูงสุด : " +
        high;

}


// ==========================================
// 13. ปุ่มเล่นใหม่
// ==========================================

const playAgain =
    document.getElementById("playAgain");


if (playAgain) {

    playAgain.addEventListener(
        "click",

        function () {

            localStorage.setItem("score", "0");

            localStorage.setItem("coin", "0");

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
    document.getElementById("homeBtn");


if (homeBtn) {

    homeBtn.addEventListener(
        "click",

        function () {

            window.location.href =
                "menu.html";

        }

    );

}


// ==========================================
// 🛒 PIGGY COIN SHOP SYSTEM
// ==========================================


// ==========================================
// 🛍️ รายการสินค้า
// ของเดิม + ของใหม่
// ==========================================

const shopItems = {

    // =============================
    // 🎀 ของเดิม
    // =============================

    bow: {
        icon: "🎀",
        name: "โบว์น่ารัก"
    },

    crown: {
        icon: "👑",
        name: "มงกุฎทอง"
    },

    glasses: {
        icon: "🕶️",
        name: "แว่นสุดเท่"
    },

    rainbow: {
        icon: "🌈",
        name: "ธีมสายรุ้ง"
    },


    // =============================
    // ✨ ของใหม่
    // =============================

    hat: {
        icon: "🎩",
        name: "หมวกสุดหรู"
    },

    cap: {
        icon: "🧢",
        name: "หมวกแก๊ปสุดเท่"
    },

    flower: {
        icon: "🌸",
        name: "ดอกไม้ซากุระ"
    },

    star: {
        icon: "⭐",
        name: "ดาวนำโชค"
    },

    heart: {
        icon: "💖",
        name: "หัวใจแห่งโชค"
    },

    diamond: {
        icon: "💎",
        name: "เพชร Piggy"
    },

    magic: {
        icon: "🪄",
        name: "ไม้กายสิทธิ์"
    },

    rocket: {
        icon: "🚀",
        name: "จรวด Piggy"
    },

    fire: {
        icon: "🔥",
        name: "ไฟแห่งพลัง"
    },

    rainbowHat: {
        icon: "🌈🎩",
        name: "หมวกสายรุ้ง"
    },

    party: {
        icon: "🥳",
        name: "ปาร์ตี้ Piggy"
    },

    unicorn: {
        icon: "🦄",
        name: "ยูนิคอร์นพิเศษ"
    }

};


// ==========================================
// 🛒 โหลดร้านค้า
// ==========================================

function loadShop() {

    updateCoinDisplay();

    updateShopButtons();

    loadEquippedItem();

}


// ==========================================
// 💰 ซื้อสินค้า
// ==========================================

function buyShopItem(itemId, price, itemName) {

    const owned =
        localStorage.getItem(
            "owned_" + itemId
        ) === "true";


    // มีของแล้ว → ใช้งาน
    if (owned) {

        equipItem(itemId);


        showShopPopup(
            "🎒",
            "กำลังใช้งาน!",
            "คุณกำลังใช้ " + itemName
        );

        return;

    }


    // ใช้เหรียญสะสม
    const success =
        spendCoins(price);


    // เหรียญไม่พอ
    if (!success) {

        const coins = getCoins();


        showShopPopup(
            "😢",
            "เหรียญไม่พอ!",
            "คุณมี " +
            coins +
            " 🪙 แต่สินค้านี้ราคา " +
            price +
            " 🪙"
        );

        return;

    }


    // ซื้อสำเร็จ
    localStorage.setItem(
        "owned_" + itemId,
        "true"
    );


    // ใส่ของทันที
    equipItem(itemId);


    // อัปเดตเหรียญ
    updateCoinDisplay();


    // อัปเดตปุ่ม
    updateShopButtons();


    showShopPopup(
        "🎉",
        "ซื้อสำเร็จ!",
        "คุณได้รับ " + itemName
    );

}


// ==========================================
// 🎒 ใส่ของตกแต่ง
// ==========================================

function equipItem(itemId) {

    const item = shopItems[itemId];

    if (!item) return;


    localStorage.setItem(
        "equippedItem",
        itemId
    );


    loadEquippedItem();

}


// ==========================================
// 🐷 โหลดของที่กำลังใช้งาน
// ==========================================

function loadEquippedItem() {

    const equipped =
        localStorage.getItem(
            "equippedItem"
        );


    const accessory =
        document.getElementById(
            "piggyAccessory"
        );


    const equippedText =
        document.getElementById(
            "equippedText"
        );


    if (!accessory || !equippedText) {
        return;
    }


    if (
        equipped &&
        shopItems[equipped]
    ) {

        accessory.textContent =
            shopItems[equipped].icon;


        equippedText.textContent =
            "กำลังใช้งาน: " +
            shopItems[equipped].name;

    }

    else {

        accessory.textContent = "";

        equippedText.textContent =
            "ยังไม่ได้ใส่ของตกแต่ง";

    }

}


// ==========================================
// 🔘 อัปเดตปุ่มสินค้า
// ==========================================

function updateShopButtons() {

    Object.keys(shopItems).forEach(
        function (itemId) {

            const button =
                document.getElementById(
                    "buy-" + itemId
                );


            if (!button) {
                return;
            }


            const owned =
                localStorage.getItem(
                    "owned_" + itemId
                ) === "true";


            if (owned) {

                button.textContent =
                    "🎒 ใช้งาน";

                button.classList.add(
                    "owned-button"
                );

            }

        }
    );

}


// ==========================================
// 🔔 Popup ร้านค้า
// ==========================================

function showShopPopup(
    icon,
    title,
    message
) {

    const popup =
        document.getElementById(
            "shopPopup"
        );

    const popupIcon =
        document.getElementById(
            "popupIcon"
        );

    const popupTitle =
        document.getElementById(
            "popupTitle"
        );

    const popupMessage =
        document.getElementById(
            "popupMessage"
        );


    if (!popup) return;


    if (popupIcon) {
        popupIcon.textContent = icon;
    }

    if (popupTitle) {
        popupTitle.textContent = title;
    }

    if (popupMessage) {
        popupMessage.textContent = message;
    }


    popup.classList.add("show-popup");

}


// ==========================================
// ❌ ปิด Popup ร้านค้า
// ==========================================

function closeShopPopup() {

    const popup =
        document.getElementById(
            "shopPopup"
        );

    if (popup) {
        popup.classList.remove("show-popup");
    }

}


// ==========================================
// 🚀 เริ่มระบบเมื่อหน้าเว็บโหลดเสร็จ
// ==========================================

document.addEventListener(
    "DOMContentLoaded",

    function () {

        // อัปเดตเหรียญทุกหน้า
        updateCoinDisplay();


        // ถ้าเป็นหน้าร้านค้า
        if (
            document.getElementById(
                "shopCoins"
            )
        ) {

            loadShop();

        }

    }
);