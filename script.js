const board = Array(9).fill('');
let currentPlayer = 'X';
let gameRunning = true;

const statusText = document.getElementById('status');
const cells = Array.from(document.querySelectorAll('.cell'));
const resetButton = document.getElementById('resetButton');

const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function updateStatus() {
  statusText.textContent = gameRunning
    ? `Player ${currentPlayer}'s turn`
    : `Game over`;
}

function handleMove(index) {
  if (!gameRunning || board[index] !== '') return;

  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;
  cells[index].disabled = true;

  if (checkWin()) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    gameRunning = false;
    return;
  }

  if (board.every(cell => cell !== '')) {
    statusText.textContent = "It's a tie!";
    gameRunning = false;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  updateStatus();
}

function checkWin() {
  return winningCombinations.some(combination => {
    const [a, b, c] = combination;
    return (
      board[a] !== '' &&
      board[a] === board[b] &&
      board[a] === board[c]
    );
  });
}

function resetGame() {
  board.fill('');
  currentPlayer = 'X';
  gameRunning = true;
  cells.forEach(cell => {
    cell.textContent = '';
    cell.disabled = false;
  });
  updateStatus();
}

cells.forEach((cell, index) => {
  cell.addEventListener('click', () => handleMove(index));
});

resetButton.addEventListener('click', resetGame);
updateStatus();
