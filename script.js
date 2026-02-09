// Game Variables
const colors = ["red", "blue", "green", "yellow"];
const specialCards = ["Skip", "Reverse", "Draw Two"];
const wildCards = ["Wild", "Wild Draw Four"];
let deck = [];
let playerHand = [];
let computerHand = [];
let discardCard;
let currentColor = "";

// DOM Elements
const playerDiv = document.getElementById("playerCards");
const computerCountSpan = document.getElementById("computerCount");
const discardDiv = document.getElementById("discardPile");
const messageDiv = document.getElementById("message");

// --- Create Deck ---
function createDeck() {
    deck = [];
    for (let color of colors) {
        for (let i = 0; i <= 9; i++) deck.push({ color, value: i });
        for (let s of specialCards) deck.push({ color, value: s });
    }
    for (let w of wildCards) deck.push({ color: "black", value: w });
}

// --- Shuffle Deck ---
function shuffleDeck() {
    deck.sort(() => Math.random() - 0.5);
}

// --- Deal Cards ---
function dealCards() {
    playerHand = [];
    computerHand = [];
    for (let i = 0; i < 7; i++) {
        playerHand.push(deck.pop());
        computerHand.push(deck.pop());
    }
    discardCard = deck.pop();
    currentColor = discardCard.color === "black" ? prompt("Choose starting color (red, blue, green, yellow):") : discardCard.color;
}

// --- Render Player Cards ---
function renderPlayerCards() {
    playerDiv.innerHTML = "";
    playerHand.forEach((card, index) => {
        const cardDiv = document.createElement("div");
        cardDiv.className = `card ${card.color}`;
        cardDiv.innerText = card.value;
        cardDiv.onclick = () => playCard(index);
        playerDiv.appendChild(cardDiv);
    });
}

// --- Update Discard Pile ---
function updateDiscard() {
    discardDiv.className = `card ${discardCard.color}`;
    discardDiv.innerText = discardCard.value;
}

// --- Update Computer Count ---
function updateCounts() {
    computerCountSpan.innerText = computerHand.length;
}

// --- Display Message ---
function showMessage(msg) {
    messageDiv.innerText = msg;
}

// --- Check Valid Card ---
function isValidCard(card) {
    return card.color === currentColor || card.value === discardCard.value || card.color === "black";
}

// --- Play Card ---
function playCard(index) {
    const card = playerHand[index];
    if (!isValidCard(card)) {
        showMessage("Invalid card!");
        return;
    }

    // Play card
    discardCard = card;
    playerHand.splice(index, 1);
    currentColor = card.color === "black" ? prompt("Choose color (red, blue, green, yellow):") : card.color;

    renderPlayerCards();
    updateDiscard();
    updateCounts();
    checkWinner();
    setTimeout(computerTurn, 500);
}

// --- Draw Card ---
function drawCard() {
    if (deck.length === 0) {
        alert("Deck empty! Reshuffling discard pile.");
        return;
    }
    const card = deck.pop();
    playerHand.push(card);
    renderPlayerCards();
}

// --- Computer Turn ---
function computerTurn() {
    let played = false;
    for (let i = 0; i < computerHand.length; i++) {
        if (isValidCard(computerHand[i])) {
            const card = computerHand[i];
            discardCard = card;
            computerHand.splice(i, 1);
            currentColor = card.color === "black" ? colors[Math.floor(Math.random()*4)] : card.color;
            showMessage(`Computer played ${card.value} (${currentColor})`);
            played = true;
            break;
        }
    }
    if (!played) {
        const card = deck.pop();
        if (card) computerHand.push(card);
        showMessage("Computer drew a card.");
    }
    updateCounts();
    updateDiscard();
    checkWinner();
}

// --- Check Winner ---
function checkWinner() {
    if (playerHand.length === 0) {
        showMessage("🎉 You win!");
    } else if (computerHand.length === 0) {
        showMessage("💻 Computer wins!");
    }
}

// --- Start Game ---
function startGame() {
    createDeck();
    shuffleDeck();
    dealCards();
    renderPlayerCards();
    updateDiscard();
    updateCounts();
    showMessage("Game started! Your turn.");
}

// Start automatically
startGame();
