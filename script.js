/* ======================================================
   BIRTHDAY QUEST
   SCRIPT.JS
   PART 1 OF 3
======================================================*/

// ======================================================
// ELEMENT REFERENCES
// ======================================================

const welcome = document.getElementById("welcome");
const story = document.getElementById("story");
const balloonGame = document.getElementById("balloonGame");
const giftGame = document.getElementById("giftGame");
const quizGame = document.getElementById("quizGame");
const finalScreen = document.getElementById("finalScreen");

const startBtn = document.getElementById("startBtn");
const continueBtn = document.getElementById("continueBtn");

const storyText = document.getElementById("storyText");

const gameArea = document.getElementById("gameArea");
const scoreElement = document.getElementById("score");

const giftArea = document.getElementById("giftArea");
const basket = document.getElementById("basket");
const giftScoreElement = document.getElementById("giftScore");

// ======================================================
// GAME VARIABLES
// ======================================================

// Balloon Game

let balloonScore = 0;
let balloonsCreated = 0;
let balloonsPopped = 0;
const totalBalloons = 15;

// Gift Game

let giftScore = 0;
let giftsCreated = 0;
let giftsCaught = 0;
const totalGifts = 10;

// ======================================================
// START GAME
// ======================================================

startBtn.addEventListener("click", () => {

    welcome.classList.remove("active");

    story.classList.add("active");

    typeStory();

});

// ======================================================
// STORY
// ======================================================

continueBtn.addEventListener("click", () => {

    story.classList.remove("active");

    balloonGame.classList.add("active");

    startBalloonGame();

});

function typeStory(){

    const text =
    "Today isn't just another day... A magical birthday surprise has been hidden! Complete every challenge to unlock your special birthday gift.";

    storyText.innerHTML = "";

    let i = 0;

    const typing = setInterval(()=>{

        storyText.innerHTML += text.charAt(i);

        i++;

        if(i >= text.length){

            clearInterval(typing);

        }

    },30);

}

// ======================================================
// BALLOON GAME
// ======================================================

function startBalloonGame(){

    balloonScore = 0;

    balloonsCreated = 0;

    balloonsPopped = 0;

    scoreElement.textContent = balloonScore;

    gameArea.innerHTML = "";

    createBalloon();

}

// ======================================================

function createBalloon(){

    if(balloonsCreated >= totalBalloons){

        return;

    }

    balloonsCreated++;

    const balloon = document.createElement("div");

    balloon.className = "balloon";

    balloon.innerHTML = "🎈";

    const startX =
        Math.random() * (gameArea.clientWidth - 80);

    balloon.style.left = startX + "px";

    balloon.style.bottom = "-100px";

    gameArea.appendChild(balloon);

    let bottom = -100;

    let wave = Math.random() * Math.PI * 2;

    const direction =
        Math.random() > 0.5 ? 1 : -1;

    const animation = setInterval(()=>{

        bottom += 2.5;

        wave += 0.05;

        balloon.style.bottom = bottom + "px";

        balloon.style.left =
            startX + Math.sin(wave) * 25 * direction + "px";

        if(bottom > gameArea.clientHeight + 100){

            clearInterval(animation);

            balloon.remove();

            createBalloon();

        }

    },20);

    balloon.addEventListener("click",()=>{

        clearInterval(animation);

        balloon.classList.add("pop");

        balloonScore++;

        balloonsPopped++;

        scoreElement.textContent = balloonScore;

        if(typeof confetti === "function"){

            confetti({

                particleCount:80,

                spread:70,

                origin:{y:0.7}

            });

        }

        setTimeout(()=>{

            balloon.remove();

        },300);

        if(balloonsCreated < totalBalloons){

            createBalloon();

        }

        if(balloonsPopped === totalBalloons){

            setTimeout(()=>{

                finishBalloonLevel();

            },500);

        }

    });

}

// ======================================================

function finishBalloonLevel(){

    if(typeof confetti === "function"){

        confetti({

            particleCount:250,

            spread:180,

            origin:{y:.6}

        });

    }

    balloonGame.classList.remove("active");

    giftGame.classList.add("active");

    startGiftGame();

}

/* ======================================================

END OF PART 1

PART 2 STARTS WITH:

function startGiftGame()

====================================================== */
/* ======================================================
   SCRIPT.JS
   PART 2 OF 3
======================================================*/

// ======================================================
// GIFT GAME
// ======================================================

function startGiftGame() {

    giftScore = 0;
    giftsCreated = 0;
    giftsCaught = 0;

    giftScoreElement.textContent = giftScore;

    // Remove any old gifts
    document.querySelectorAll(".gift").forEach(g => g.remove());

    // Basket starting position
    basket.style.left = (giftArea.clientWidth / 2 - 35) + "px";

    // Mouse Control
    giftArea.onmousemove = function (e) {

        const rect = giftArea.getBoundingClientRect();

        let x = e.clientX - rect.left - 35;

        if (x < 0) x = 0;

        if (x > giftArea.clientWidth - 70)
            x = giftArea.clientWidth - 70;

        basket.style.left = x + "px";

    };

    createGift();

}

// ======================================================
// CREATE GIFT
// ======================================================

function createGift() {

    if (giftsCreated >= totalGifts) {
        return;
    }

    giftsCreated++;

    const gift = document.createElement("div");

    gift.className = "gift";

    const icons = [
        "🎁",
        "🎀",
        "🎁",
        "🎁",
        "🎀"
    ];

    gift.innerHTML =
        icons[Math.floor(Math.random() * icons.length)];

    const startX =
        Math.random() * (giftArea.clientWidth - 60);

    gift.style.left = startX + "px";
    gift.style.top = "-60px";

    giftArea.appendChild(gift);

    let topPos = -60;

    const fall = setInterval(() => {

        topPos += 4;

        gift.style.top = topPos + "px";

        const giftRect = gift.getBoundingClientRect();
        const basketRect = basket.getBoundingClientRect();

        // Gift caught
        if (

            giftRect.bottom >= basketRect.top &&
            giftRect.left < basketRect.right &&
            giftRect.right > basketRect.left

        ) {

            clearInterval(fall);

            gift.remove();

            giftScore++;
            giftsCaught++;

            giftScoreElement.textContent = giftScore;

            if (typeof confetti === "function") {

                confetti({
                    particleCount: 40,
                    spread: 60,
                    origin: { y: 0.8 }
                });

            }

            if (giftsCreated < totalGifts) {

                createGift();

            }

            if (giftsCaught === totalGifts) {

                setTimeout(() => {

                    finishGiftLevel();

                }, 500);

            }

        }

        // Missed gift
        if (topPos > giftArea.clientHeight) {

            clearInterval(fall);

            gift.remove();

            if (giftsCreated < totalGifts) {

                createGift();

            }

        }

    }, 20);

}

// ======================================================
// GIFT LEVEL COMPLETE
// ======================================================

function finishGiftLevel() {

    if (typeof confetti === "function") {

        confetti({

            particleCount: 300,
            spread: 180,
            origin: { y: 0.6 }

        });

    }

    giftGame.classList.remove("active");

    quizGame.classList.add("active");

    loadQuiz();

}

// ======================================================
// QUIZ
// ======================================================

function loadQuiz() {

    quizGame.innerHTML = `

        <h2>🧠 Birthday Quiz</h2>

        <p style="margin-bottom:25px;">
            What is Megha's favourite colour?
        </p>

        <button onclick="correctAnswer()">
            Pink 💖
        </button>

        <br><br>

        <button onclick="wrongAnswer()">
            Blue
        </button>

        <br><br>

        <button onclick="wrongAnswer()">
            Black
        </button>

        <br><br>

        <button onclick="wrongAnswer()">
            Green
        </button>

    `;

}

function wrongAnswer() {

    alert("❌ Oops! Try Again.");

}

function correctAnswer() {

    quizGame.classList.remove("active");

    finalScreen.classList.add("active");

    showFinalMessage();

}

/* ======================================================

END OF PART 2

PART 3 STARTS WITH:

function showFinalMessage()

====================================================== */
/* ======================================================
   SCRIPT.JS
   PART 3 OF 3
======================================================*/

// ======================================================
// FINAL MESSAGE
// ======================================================

function showFinalMessage() {

    finalScreen.innerHTML = `

    <h1>🎉 HAPPY BIRTHDAY, MEGHA! ❤️</h1>

    <div style="
        max-width:850px;
        margin:30px auto;
        padding:35px;
        background:rgba(255,255,255,.10);
        border-radius:25px;
        backdrop-filter:blur(12px);
        border:2px solid rgba(255,255,255,.15);
        line-height:2;
        font-size:20px;
        text-align:left;
        overflow-y:auto;
        max-height:70vh;
        box-shadow:0 10px 40px rgba(0,0,0,.35);
    ">

        <p><strong>Sabse pehle... Happy Birthday, Megha! 🥳🎂</strong></p>

        <p>
        Chhota sa jeevan hai... aur usme ek saal aur badh gaya. 😄
        Matlab jeevan thoda aur chhota ho gaya!
        Isliye har din ko khul ke jeena, har pal ko enjoy karna aur kabhi bhi khush rehna mat chhodna.
        </p>

        <p>
        Abhi toh bahut saari masti, mazaak aur adventures baaki hain.
        Tumhare andar jo chhota sa bachcha hai na, uski baat hamesha sunna.
        Log kya bolte hain uski tension kabhi mat lena.
        Bas wahi karna jo tumhe khush rakhe.
        </p>

        <p>
        Aur ek baat...
        <span style="color:#FFD700;font-weight:bold;">
        Tum haste hue bahut acchi lagti ho.
        </span>
        Isliye hamesha isi tarah muskuraati rehna,
        khush rehna aur apni smile se sabka din bana dena. ❤️
        </p>

        <p>
        Aur haan... ek mast si <strong>birthday party</strong> bhi de dena,
        taaki mujhe bhi is chhote se jeevan mein thoda sa mazaa mil jaaye. 😄
        Zyada kuch nahi chahiye...
        <strong>Bas 10–11 din ka khana khila dena</strong>,
        phir maza hi aa jayega! 😂
        </p>

        <p>
        Aane wale saare birthdays bhi isi tarah hasi, khushi aur dher saari yaadon ke saath manana.
        Bhagwan kare tumhari zindagi hamesha pyaar, khushiyon,
        success aur achhi health se bhari rahe.
        </p>

        <p>
        Aur haan...
        <span style="color:#FFD700;font-weight:bold;">
        Lakshu ki wife ban ke uske saath mast ghoomna,
        naye naye memories banana aur life ko full enjoy karna.
        </span> ❤️
        </p>

        <p>
        <strong>Dadi Amma ka thoda sa torture bhi haste haste jhel lena</strong>,
        unki baatein sunna aur unke saath bhi hamesha muskuraate rehna. 😄
        </p>

        <p>
        Bas meri dua hai ki tumhari zindagi mein kabhi bhi hasi ki kami na ho.
        Tum hamesha isi tarah khush raho,
        muskuraati raho aur apne aas paas ke sab logon ko bhi khush rakho.
        </p>

        <h2 style="
            text-align:center;
            color:#FFD700;
            margin-top:35px;
        ">
            ❤️ Once Again... ❤️
            <br><br>
            🎂 HAPPY BIRTHDAY, MEGHA! 🎉
        </h2>

        <p style="
            text-align:center;
            font-size:24px;
            font-weight:bold;
            color:#ffb6d9;
        ">
            Stay Happy ❤️<br>
            Stay Crazy 😄<br>
            Stay Blessed 🌸<br><br>

            Never Stop Smiling...<br>
            Because Your Smile Is The Most Beautiful Thing About You.
        </p>

        <p style="
            text-align:center;
            margin-top:35px;
            font-size:22px;
        ">
            With lots of good wishes ❤️
            <br><br>
            <strong>— Pratul</strong>
        </p>

    </div>

    <br>

    <button onclick="restartGame()">
        🔄 Play Again
    </button>

    `;

    startFireworks();

}

// ======================================================
// FIREWORKS
// ======================================================

function startFireworks() {

    if (typeof confetti !== "function") return;

    const duration = 7000;
    const end = Date.now() + duration;

    (function frame() {

        confetti({
            particleCount: 5,
            angle: 60,
            spread: 70,
            origin: { x: 0 }
        });

        confetti({
            particleCount: 5,
            angle: 120,
            spread: 70,
            origin: { x: 1 }
        });

        confetti({
            particleCount: 8,
            spread: 120,
            origin: {
                x: Math.random(),
                y: Math.random() * 0.6
            }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }

    })();

}

// ======================================================
// RESTART GAME
// ======================================================

function restartGame() {

    finalScreen.classList.remove("active");

    welcome.classList.add("active");

    storyText.innerHTML = "";

    balloonScore = 0;
    balloonsCreated = 0;
    balloonsPopped = 0;

    giftScore = 0;
    giftsCreated = 0;
    giftsCaught = 0;

    scoreElement.textContent = "0";
    giftScoreElement.textContent = "0";

    gameArea.innerHTML = "";

    document.querySelectorAll(".gift").forEach(gift => gift.remove());

}

/* ======================================================
   END OF SCRIPT.JS
======================================================*/