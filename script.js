
const GRID_SIZE = 20;
const INIT_POS = { x: GRID_SIZE / 2, y: GRID_SIZE / 2 };
const gameContainer = document.getElementById('game-container');
const HEAD = 'X';
const FOOD = 'o';
const INIT_PLAYER = {
    x: INIT_POS.x,
    y: INIT_POS.y,
    direction: 'right'
};

let score = 0;
let totalFood = 0;

let player = INIT_PLAYER;

const initGame = () => {
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const newBox = document.createElement('div');
            newBox.className = 'box';
    
            newBox.dataset.x = col;
            newBox.dataset.y = row;
    
            newBox.id = `box-${col}-${row}`;
            
            if (Math.random() > 0.95) {
                newBox.innerText = FOOD;
                totalFood++;
            }
            
            gameContainer.appendChild(newBox);
        }
    }

    updateGameState();
}

const endGame = () => {
    gameContainer.style.display = 'none';
    document.getElementById('end-screen').style.display = 'block';

}

function increaseScore() {
    score++;
    document.getElementById('score').innerText = `Score: ${score}`;
}

function resetScore() {
    score = 0
    document.getElementById('score').innerText = `Score: ${score}`;
}

const updateGameState = () => {
    // move player
    if (player.direction === 'right') {
        player.x = (player.x + 1) % GRID_SIZE;
    } else if (player.direction === 'left') {
        player.x = (player.x + GRID_SIZE - 1) % GRID_SIZE;
    } else if (player.direction === 'up') {
        player.y = (player.y + GRID_SIZE - 1) % GRID_SIZE;
    } else if (player.direction === 'down') {
        player.y = (player.y + 1) % GRID_SIZE;
    }

    document.querySelectorAll('.box').forEach(box => {
        // render box based on game state
        if (box.innerText === FOOD) {
            if (box.dataset.x == player.x && box.dataset.y == player.y) {
                // player has landed on food
                increaseScore();
                box.innerText = 'X';
                totalFood--;

                if (totalFood <= 0) {
                    endGame();
                }
            }
        } else if (box.dataset.x == player.x && box.dataset.y == player.y) {
            box.innerText = HEAD;
        } else {
            box.innerText = '';
        } 
    });
}

function changeDirection(newDirection) {
    player.direction = newDirection;
}

// arrow movement
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
        changeDirection('right');
    } else if (e.key === 'ArrowLeft') {
        changeDirection('left');
    } else if (e.key === 'ArrowDown') {
        changeDirection('down');
    } else if (e.key === 'ArrowUp') {
        changeDirection('up');
    }
});

// restart game button
document.getElementById('restart-button').addEventListener('click', () => {
    gameContainer.replaceChildren();
    player = INIT_PLAYER;
    
    resetScore();
    totalFood = 0;

    gameContainer.style.display = 'grid';
    document.getElementById('end-screen').style.display = 'none';

    initGame();
});

initGame();

setInterval(() => {
    updateGameState();
}, 200);