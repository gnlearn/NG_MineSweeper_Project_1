let allCells;
let gameState = 'notPlaying';
let firstClick = true;
let flags = 3;
let flag_dict = {};
let exampleModal;
let winModal;
let seconds = 0;
document.getElementById("output").innerHTML = seconds;
let timer;
document.getElementById("flags").innerHTML = flags;

//create board, cells, cell elements, and checkerboard styling
function createBoard() {
    const boardElement = document.getElementById('board');
    boardElement.innerHTML = ''; 
    let color_swap = true;

    for (let i = 0; i < 16; i++) {
        const cell = document.createElement('div');
        cell.className = 'cell';

        if (color_swap) {
            cell.classList.add('dark');
        }
        
        if (i%4 !== 3) {color_swap = !color_swap};

        cell.addEventListener('mousedown', (event) => handleClick(i, event));
        cell.addEventListener('contextmenu', (event) => handleRightClick(i, event));
        boardElement.appendChild(cell);
    }
}

//place bombs, calculate cell numbers, and store in 2D array
function initGame() {
    allCells = document.querySelectorAll('.cell');
    let randomNum;
    let bombList = [];
    
    //Copilot helped make 2D array
    let numGrid = Array.from({ length: 4 }, () => new Array(4).fill(0));

    //randomize bombs
    for (let i = 0; i < 3; i++) {
        randomNum = Math.floor(Math.random() * 16);

        while (bombList.includes(randomNum)) {
            randomNum = Math.floor(Math.random() * 16);
        }
        bombList.push(randomNum);
        
        //copilot told me how to generate a random number
        const randCol = Math.floor(randomNum / 4);
        const randRow = randomNum % 4;
        numGrid[randCol][randRow] = '💣';
        allCells[randomNum].textContent = '💣';
    }
    
    //calculate adjacent bombs
    for (let y = 0; y < 4; y++) {
        for (let x = 0; x < 4; x++) {
            if (numGrid[y][x] === '💣') {
                if (y + 1 < 4) {
                    if (numGrid[y + 1][x] !== '💣') {
                        numGrid[y + 1][x]++;
                    }
                    
                    if (x-1 > -1) {
                        if (numGrid[y + 1][x - 1] !== '💣') { 
                                numGrid[y + 1][x - 1]++;
                        }
                    }

                    if (x+1 < 4) {
                        if (numGrid[y + 1][x + 1] !== '💣') { 
                                numGrid[y + 1][x + 1]++;
                        }
                    }  

                }

                if (y - 1 > -1) {
                    if (numGrid[y - 1][x] !== '💣'){ 
                            numGrid[y - 1][x]++;
                    }
                    
                    if (x-1 > -1) {
                        if (numGrid[y - 1][x - 1] !== '💣') { 
                                numGrid[y - 1][x - 1]++;
                        }
                    }
                    if (x+1 < 4) {
                        if (numGrid[y - 1][x + 1] !== '💣') { 
                                numGrid[y - 1][x + 1]++;
                        }
                    }  
                }

                if (x - 1 > -1) {
                    if (numGrid[y][x - 1] !== '💣'){ 
                            numGrid[y][x - 1]++;
                    }
                }

                if (x + 1 < 4) {
                    if (numGrid[y][x + 1] !== '💣'){ 
                            numGrid[y][x + 1]++;
                    }
                }
            }
        }
    }

    //display numbers in cells
    for (let y = 0; y < 4; y++) {
        for (let x = 0; x < 4; x++) {
            if (numGrid[y][x] !== 0) {
                const position = y * 4 + x;
                allCells[position].textContent = numGrid[y][x];
            }
        }    
    }
    
}

//reveal tile when left clicked
function handleClick(index, event) {
    if (gameState === 'playing' || firstClick) {    
        const cell = allCells[index];
        gameState = 'playing';
        
        if (event.button === 0) {
            if (firstClick) {
                clearInterval(timer);
                timer = null;
                startTimer();}
            firstClick = false;
            
            if (cell.classList.contains('flagged')) {
                cell.classList.remove('flagged');
                cell.textContent = flag_dict[index];
                flags++;
                document.getElementById("flags").innerHTML = flags;
            }
            cell.classList.add('revealed');
            
            if (cell.textContent === '💣') {
                gameState = 'notPlaying';
                clearInterval(timer);
                
                exampleModal.show();  
            }
            else if (cell.textContent === '1') {
                cell.style.color = 'blue';
            }
            else if (cell.textContent === '2') {
                cell.style.color = 'red';
            }
            else if (cell.textContent === '3') {
                cell.style.color = 'green';
            }
        }
        winCheck();
    }
}

//flag tile when right clicked
function handleRightClick(index, event) {
    event.preventDefault();
    if (gameState === 'playing' || firstClick) {
        if (firstClick) {
            clearInterval(timer);
            timer = null;
            startTimer();
        }

        firstClick = false;
        gameState = 'playing';
        const cell = allCells[index];

        if (! cell.classList.contains('revealed')) {
            if (cell.classList.contains('flagged')) {
                cell.classList.remove('flagged');
                cell.textContent = flag_dict[index];
                flags++;
                document.getElementById("flags").innerHTML = flags;
                
            } else {
                flag_dict[index] = cell.textContent;
                cell.textContent = '🚩';
                cell.classList.add('flagged');
                flags--;
                document.getElementById("flags").innerHTML = flags; 
            }
        }
    }
}

//check for win condition
function winCheck() {
    let counter = 0;

    for (let i=0; i<16; i++) {
        const cell = allCells[i];
        
        if (cell.classList.contains('revealed')) {
            counter++;    
        }
    }
    
    if (counter === 13) {
        gameState = 'notPlaying';
        
        document.getElementById("modal-output").innerHTML = seconds;
        winModal.show();
    }
}

//reset game when play again or reset buttons are clicked
function reset() {
    createBoard();
    initGame();
   
    seconds = 0;
    document.getElementById("output").innerHTML = seconds;
    
    clearInterval(timer);
    timer = null;
    startTimer();
    firstClick = true;
    gameState = 'notPlaying';
    flags = 3;
    document.getElementById("flags").innerHTML = flags;
    exampleModal.hide();
    winModal.hide();
}

//close pop up for x button or play again for win and lose modals
function closeModal(modalName) {
    modalName.hide();
}

//create and start timer
function startTimer() {
    timer = setInterval(() => {
        if (gameState === 'playing') {
        seconds ++;
        document.getElementById("output").innerHTML = seconds;
        }
        
        else document.getElementById("output").innerHTML = seconds;

    }, 1000);
}

//initializes game (board, numbers logic, and modals) when the page loads
document.addEventListener('DOMContentLoaded', () => {
    createBoard();
    initGame();

    let modalEl = document.getElementById('exampleModal');
    if (modalEl) {
        exampleModal = bootstrap.Modal.getOrCreateInstance(modalEl);
    }

    modalEl = document.getElementById('winModal');
    if (modalEl) {
        winModal = bootstrap.Modal.getOrCreateInstance(modalEl);
    }
});
