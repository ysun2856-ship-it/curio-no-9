
// HTML Elements
const redCard = document.getElementById("redCard");
const blackCard = document.getElementById("blackCard");
const drawBtn = document.getElementById("drawBtn");
const revealBtn = document.getElementById("revealBtn");
const resetBtn = document.getElementById("resetBtn");
const roundText = document.getElementById("round");
const itemImage = document.getElementById("itemImage");
const itemName = document.getElementById("itemName");
const itemColor = document.getElementById("itemColor");
const itemValue = document.getElementById("itemValue");
const itemSection = document.querySelector(".item-section");
const timerDisplay = document.getElementById("timer");
const timerMessage = document.getElementById("timerMessage");
const gameOver = document.getElementById("gameOver");

// Card Decks
const values = [
    "A", "2", "3", "4", "5", "6", "7",
    "8", "9", "10", "J", "Q", "K"
];

let redDeck = [];
let blackDeck = [];

function buildDecks() {
    redDeck = [];
    blackDeck = [];

    for (let value of values) {
        redDeck.push(value + " ♥", value + " ♦");
        blackDeck.push(value + " ♠", value + " ♣");
    }
}

buildDecks();

// Auction Items

const auctionItems = [
    {
        name: "The Jade Moth",
        color: "green",
        image: "images/jade-moth-auction.png"
    },
    {
        name: "The Moonstone Blue Poppy",
        color: "blue",
        image: "images/blue-poppy-auction.png"
    },
    {
        name: "The Porcelain Hand",
        color: "red",
        image: "images/porcelain-hand-auction.png"
    },
    {
        name: "The Nameless Painting",
        color: "blue",
        image: "images/nameless-auction.png"
    },
    {
        name: "The Two-Headed Raven",
        color: "blue",
        image: "images/raven-auction.png"
    },
    {
        name: "The Beating Ruby",
        color: "red",
        image: "images/ruby-auction.png"
    },
    {
        name: "The Gilded Silver Signet",
        color: "red",
        image: "images/signet-auction.png"
    },
    {
        name: "The Phantom Opera Glasses",
        color: "green",
        image: "images/opera-glasses-auction.png"
    },
    {
        name: "The Verdigris Bell",
        color: "green",
        image: "images/bell-auction.png"
    }
];

// Game State
let remainingItems = [...auctionItems];
let round = 0;
let hiddenCard = null;
let currentRedCard = null;
let revealed = true;
let timeLeft = 20;
let timerInterval = null;

// Random Selection Without Replacement
function drawRandom(array) {
    const index = Math.floor(Math.random() * array.length);
    return array.splice(index, 1)[0];
}

// Draw Auction Item
function drawAuctionItem() {
    const item = drawRandom(remainingItems);

    itemImage.src = item.image;
    itemImage.style.display = "inline-block";

    itemName.textContent = item.name;
    itemColor.textContent = "◆ " + item.color.toUpperCase();
    itemColor.className = item.color;
    itemSection.dataset.color = item.color;
}

// Card Value
function getCardValue(card) {
    const rank = card.split(" ")[0];

    if (rank === "A") return 1;
    if (rank === "J") return 11;
    if (rank === "Q") return 12;
    if (rank === "K") return 13;

    return Number(rank);
}

// Countdown Timer
function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function startTimer() {
    stopTimer();

    timeLeft = 20;
    timerDisplay.textContent = "00:20";
    timerDisplay.classList.remove("warning");
    timerMessage.textContent = "Auction in progress...";

    timerInterval = setInterval(function() {
        timeLeft--;

        timerDisplay.textContent =
            "00:" + String(timeLeft).padStart(2, "0");

        if (timeLeft <= 5) {
            timerDisplay.classList.add("warning");
        }

        if (timeLeft <= 0) {
            stopTimer();
            timerMessage.textContent = "Time's up!";
        }
    }, 1000);
}

// Draw Cards
drawBtn.addEventListener("click", function() {
    if (!revealed) {
        alert("Reveal the black card first!");
        return;
    }

    if (round >= 9) {
        gameOver.style.display = "flex";
        return;
    }

    round++;

    currentRedCard = drawRandom(redDeck);
    hiddenCard = drawRandom(blackDeck);

    redCard.textContent = currentRedCard;
    blackCard.textContent = "✦";
    blackCard.classList.add("card-back");
    itemValue.textContent = "?";

    revealed = false;
    roundText.textContent = "Round " + round + " / 9";

    drawAuctionItem();
    startTimer();
});

// Reveal Black Card
revealBtn.addEventListener("click", function() {
    if (hiddenCard === null || revealed) {
        return;
    }

    blackCard.textContent = hiddenCard;
    blackCard.classList.remove("card-back");
    revealed = true;

    stopTimer();
    timerDisplay.classList.remove("warning");
    timerMessage.textContent = "Auction complete.";

    itemValue.textContent =
        getCardValue(currentRedCard) + getCardValue(hiddenCard);

    if (round === 9) {
        drawBtn.textContent = "Conclude Auction";
    }
});

// Reset Game
resetBtn.addEventListener("click", function() {
    if (!confirm("Are you sure you want to restart the game?")) {
        return;
    }

    stopTimer();
    buildDecks();

    // Reset Game State
    round = 0;
    timeLeft = 20;
    hiddenCard = null;
    currentRedCard = null;
    revealed = true;
    remainingItems = [...auctionItems];

    // Reset Timer
    timerDisplay.textContent = "00:20";
    timerDisplay.classList.remove("warning");
    timerMessage.textContent = "Waiting for next auction...";

    // Reset Cards
    roundText.textContent = "Round 1 / 9";
    redCard.textContent = "Red Card";
    blackCard.textContent = "Black Card";
    blackCard.classList.remove("card-back");
    itemValue.textContent = "?";

    // Reset Auction Item
    itemImage.src = "";
    itemImage.style.display = "none";
    itemName.textContent = "Waiting for auction...";
    itemColor.textContent = "";
    itemColor.className = "";
    itemSection.removeAttribute("data-color");

    // Reset Button
    drawBtn.textContent = "Draw Cards";
});
