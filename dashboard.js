/* ==========================================
   LumiLingua
   Dashboard
========================================== */


/* =========================
   USER
========================= */

const user = {

    name: "Nhựt",

    xp: 1240,

    streak: 7

};


/* =========================
   LOAD USER
========================= */

function loadUser() {

    const xp =
        document.getElementById("xp");

    const streak =
        document.getElementById("streak");


    if (xp) {

        xp.textContent =
            user.xp.toLocaleString("en-US");

    }


    if (streak) {

        streak.textContent =
            user.streak;

    }

}


/* =========================
   CONTINUE
========================= */

function continueLearning() {

    alert(
        "🌸 LumiLingua\n\n" +
        "Chúng ta sẽ bắt đầu hành trình học " +
        "tiếng Trung HSK 5!"
    );

}


/* =========================
   HSK
========================= */

function openHSK() {

    alert(
        "🇨🇳 Tiếng Trung\n\n" +
        "HSK 1 → HSK 6\n\n" +
        "Trang HSK sẽ được kết nối ở bước tiếp theo."
    );

}


/* =========================
   ENGLISH
========================= */

function openEnglish() {

    alert(
        "🇬🇧 English\n\n" +
        "Beginner → Advanced\n\n" +
        "Trang English sẽ được xây dựng tiếp theo."
    );

}


/* =========================
   TOEIC
========================= */

function openTOEIC() {

    alert(
        "🎯 TOEIC\n\n" +
        "Vocabulary · Grammar · Listening · Reading\n\n" +
        "Trang TOEIC sẽ được xây dựng tiếp theo."
    );

}


/* =========================
   START
========================= */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadUser();

    }
);