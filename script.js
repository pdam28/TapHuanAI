const gameContainer = document.querySelector('.memory-game');
const movesSpan = document.getElementById('moves');
const resetButton = document.getElementById('reset-btn');

const items = [
    { name: 'piano', content: '🎹' },
    { name: 'piano', content: 'Piano' },
    { name: 'guitar', content: '🎸' },
    { name: 'guitar', content: 'Guitar' },
    { name: 'microphone', content: '🎤' },
    { name: 'microphone', content: 'Mic' },
    { name: 'camera', content: '📷' },
    { name: 'camera', content: 'Camera' },
    { name: 'painting', content: '🖼️' },
    { name: 'painting', content: 'Painting' },
    { name: 'violin', content: '🎻' },
    { name: 'violin', content: 'Violin' },
    { name: 'palette', content: '🎨' },
    { name: 'palette', content: 'Palette' },
    { name: 'trumpet', content: '🎺' },
    { name: 'trumpet', content: 'Trumpet' },
];

// Tải các tệp âm thanh
const flipSound = new Audio('flip.mp3');
const matchSound = new Audio('correct.mp3');
const winSound = new Audio('win.mp3');

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let moves = 0;
let matchedPairs = 0;

function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
}

function createBoard() {
    shuffle(items);
    gameContainer.innerHTML = '';
    moves = 0;
    movesSpan.textContent = moves;
    matchedPairs = 0;
    resetBoard();

    items.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('memory-card');
        card.dataset.name = item.name;

        card.innerHTML = `
            <div class="front-face">?</div>
            <div class="back-face">${item.content}</div>
        `;

        card.addEventListener('click', flipCard);
        gameContainer.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flip');
    flipSound.play(); // Phát âm thanh lật thẻ

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    moves++;
    movesSpan.textContent = moves;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.name === secondCard.dataset.name;
    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    matchSound.play(); // Phát âm thanh ghép đúng
    
    matchedPairs++;
    resetBoard();
    
    if (matchedPairs === items.length / 2) {
        setTimeout(() => {
            winSound.play(); // Phát âm thanh chiến thắng
            alert(`Chúc mừng! Bạn đã thắng sau ${moves} lượt!`);
        }, 500);
    }
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetBoard();
    }, 1200);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

resetButton.addEventListener('click', createBoard);

// Khởi tạo trò chơi
createBoard();