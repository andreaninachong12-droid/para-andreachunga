// ========================================
// IR A UNA SECCIÓN
// ========================================

function goTo(id) {

    const section = document.getElementById(id);

    if (section) {

        section.scrollIntoView({
            behavior: "smooth"
        });

    }

}


// ========================================
// ABRIR CANCIÓN
// ========================================

function openSong() {

    window.open(
        "https://www.youtube.com/watch?v=ooCnP_s0K6s",
        "_blank"
    );

}


// ========================================
// CREAR CORAZÓN
// ========================================

function createHeart() {

    const container =
        document.getElementById("hearts");

    if (!container) return;

    const heart =
        document.createElement("div");

    heart.className = "heart";

    const emojis = [
        "❤️",
        "🤎",
        "💕",
        "💗",
        "♥️"
    ];

    heart.innerHTML =
        emojis[
            Math.floor(
                Math.random() * emojis.length
            )
        ];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (3 + Math.random() * 3) + "s";

    container.appendChild(heart);

    setTimeout(function () {

        heart.remove();

    }, 6000);

}


// ========================================
// MUCHOS CORAZONES
// ========================================

function createHearts() {

    for (let i = 0; i < 30; i++) {

        setTimeout(function () {

            createHeart();

        }, i * 80);

    }

}


// ========================================
// JUEGO
// ========================================

let score = 0;


function moveHeart() {

    const game =
        document.getElementById("game");

    const heart =
        document.getElementById("heartGame");

    if (!game || !heart) return;


    const maxX =
        game.clientWidth - 70;

    const maxY =
        game.clientHeight - 70;


    const x =
        Math.random() * maxX;

    const y =
        Math.random() * maxY;


    heart.style.left =
        x + "px";

    heart.style.top =
        y + "px";

    heart.style.transform =
        "none";

}


// ========================================
// ATRAPAR CORAZÓN
// ========================================

function catchHeart() {

    score++;


    const scoreText =
        document.getElementById("score");

    const heart =
        document.getElementById("heartGame");

    const message =
        document.getElementById("gameMessage");


    if (scoreText) {

        scoreText.textContent =
            score;

    }


    createHeart();


    if (score < 10) {

        moveHeart();

        return;

    }


    // ==========================
    // GANÓ
    // ==========================

    if (heart) {

        heart.style.display =
            "none";

    }


    if (message) {

        message.innerHTML = `
            ❤️ ¡LO LOGRASTE! ❤️
            <br><br>
            Al parecer sí sabes atrapar corazones...
            <br>
            aunque el mío ya lo tienes
            desde hace tiempo. 😌
        `;

    }


    createHearts();

}


// ========================================
// BOTÓN FINAL
// ========================================

function yesAnswer() {

    const answer =
        document.getElementById("answer");

    if (!answer) return;


    answer.innerHTML = `
        💗
        <br><br>
        Entonces queda decidido...
        <br><br>
        <strong>
            Andrea + Andrea
            <br>
            por mucho tiempo.
        </strong>
        <br><br>
        💗
    `;


    createHearts();

}


// ========================================
// CORAZONES AUTOMÁTICOS
// ========================================

setInterval(function () {

    createHeart();

}, 3000);