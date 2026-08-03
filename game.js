const Game = (() => {
  const WINNING_COMBOS = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  let state = {
    board: Array(9).fill(''),
    currentPlayer: 'X',
    running: false,
    mode: 'pvp',
    difficulty: 'medium',
    playerX: 'Player X',
    playerO: 'Player O',
    startTime: 0,
    moveCount: 0
  };

  let ui = {};
  let initialized = false;

  function init() {
    ui.board = document.getElementById('board');
    ui.status = document.getElementById('status');
    ui.cells = Array.from(document.querySelectorAll('.cell'));
    ui.resetBtn = document.getElementById('resetBtn');
    ui.homeBtn = document.getElementById('homeBtn');
    ui.scoreX = document.getElementById('scoreX');
    ui.scoreO = document.getElementById('scoreO');
    ui.scoreD = document.getElementById('scoreDraw');
    ui.scoreStreak = document.getElementById('scoreStreak');
    ui.timerBar = document.getElementById('timerBar');
    ui.timerText = document.getElementById('timerText');
    ui.confettiContainer = document.getElementById('confettiContainer');

    if (!initialized) {
      ui.cells.forEach((cell, i) => {
        cell.addEventListener('click', (e) => {
          Animations.ripple(cell, e.clientX, e.clientY);
          handleMove(i);
        });
      });

      ui.resetBtn.addEventListener('click', () => {
        Sound.buttonClick();
        resetGame();
      });

      ui.homeBtn.addEventListener('click', () => {
        Sound.buttonClick();
        Timer.stop();
        App.navigate('home');
      });

      initialized = true;
    }

    loadSettings();
    refreshScoreboard();
  }

  function loadSettings() {
    const s = Storage.getSettings();
    const modeDifficulty = { easy: 'easy', medium: 'medium', hard: 'hard', impossible: 'impossible' };
    state.difficulty = modeDifficulty[state.mode] || s.difficulty;
  }

  function startGame(mode) {
    state.mode = mode;
    state.board = Array(9).fill('');
    state.currentPlayer = 'X';
    state.running = true;
    state.startTime = Date.now();
    state.moveCount = 0;

    const profile = Storage.getProfile();
    state.playerX = (profile.symbol === 'X') ? (profile.name || 'Player') : 'Player X';
    state.playerO = (profile.symbol === 'O') ? (profile.name || 'Player') : 'Player O';

    if (mode === 'pvp') {
      state.playerO = state.playerO === 'Player X' ? 'Player O' : state.playerO;
    }

    loadSettings();

    ui.cells.forEach(cell => {
      cell.textContent = '';
      cell.disabled = false;
      cell.className = 'cell';
    });

    updateStatus();
    updateScoreDisplay();
    startTimer();
  }

  function handleMove(index) {
    if (!state.running || state.board[index] !== '') return;

    Sound.move();
    state.board[index] = state.currentPlayer;
    state.moveCount++;
    ui.cells[index].textContent = state.currentPlayer;
    ui.cells[index].classList.add('placed');
    ui.cells[index].disabled = true;

    const winCombo = getWinCombo();
    if (winCombo) {
      endGame('win', winCombo);
      return;
    }

    if (state.board.every(c => c !== '')) {
      endGame('draw');
      return;
    }

    state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
    updateStatus();
    startTimer();

    if (isAIMove()) {
      ui.cells.forEach(c => c.disabled = true);
      setTimeout(() => {
        const move = AI.getAIMove(state.board, state.difficulty);
        if (move >= 0) {
          Sound.move();
          state.board[move] = state.currentPlayer;
          state.moveCount++;
          ui.cells[move].textContent = state.currentPlayer;
          ui.cells[move].classList.add('placed');
          ui.cells[move].disabled = true;

          const wc = getWinCombo();
          if (wc) { endGame('win', wc); return; }
          if (state.board.every(c => c !== '')) { endGame('draw'); return; }

          state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
          updateStatus();
          startTimer();
          ui.cells.forEach((c, i) => {
            if (state.board[i] === '') c.disabled = false;
          });
        }
      }, 350);
    }
  }

  function isAIMove() {
    return state.mode !== 'pvp' && state.currentPlayer === 'O';
  }

  function getWinCombo() {
    return WINNING_COMBOS.find(([a,b,c]) =>
      state.board[a] !== '' &&
      state.board[a] === state.board[b] &&
      state.board[a] === state.board[c]
    );
  }

  function endGame(result, winCombo) {
    state.running = false;
    Timer.stop();

    const elapsed = Math.round((Date.now() - state.startTime) / 1000);
    Statistics.updateGameTime(elapsed);

    if (winCombo) {
      winCombo.forEach(i => ui.cells[i].classList.add('win-cell'));
      Animations.winLine(winCombo.map(i => ui.cells[i]));

      const winner = state.currentPlayer;
      if (result === 'win') {
        const isAI = state.mode !== 'pvp' && winner === 'O';
        let statusResult;
        if (isAI) {
          statusResult = 'loss';
        } else {
          statusResult = 'win';
          Statistics.updateFastestWin(elapsed);
        }
        Statistics.update(statusResult);
        Statistics.updateScoreboard(statusResult, isAI);
        Statistics.updateLeaderboard(state.playerX, statusResult);

        if (winner === 'X') Sound.win();
        else Sound.lose();

        const name = winner === 'X' ? state.playerX : state.playerO;
        ui.status.textContent = `${name} wins! 🎉`;

        if (!isAI && winner === 'X') {
          Animations.confetti(ui.confettiContainer);
        }
      }
    } else {
      Statistics.update('draw');
      Statistics.updateScoreboard('draw', false);
      Statistics.updateLeaderboard(state.playerX, 'draw');
      Sound.draw();
      ui.status.textContent = "It's a draw! 🤝";
    }

    ui.cells.forEach(c => c.disabled = true);
    updateScoreDisplay();
  }

  function updateStatus() {
    if (!state.running) return;
    const name = state.currentPlayer === 'X' ? state.playerX : state.playerO;
    ui.status.textContent = `${name}'s turn (${state.currentPlayer})`;
  }

  function updateScoreDisplay() {
    const sb = Storage.getScoreboard();
    if (ui.scoreX) ui.scoreX.textContent = sb.xWins;
    if (ui.scoreO) ui.scoreO.textContent = sb.oWins + sb.aiWins;
    if (ui.scoreD) ui.scoreD.textContent = sb.draws;
    if (ui.scoreStreak) ui.scoreStreak.textContent = sb.winningStreak;
  }

  function refreshScoreboard() {
    updateScoreDisplay();
  }

  function startTimer() {
    const settings = Storage.getSettings();
    if (!settings.timerDuration || settings.timerDuration <= 0) {
      if (ui.timerBar) ui.timerBar.style.width = '0%';
      if (ui.timerText) ui.timerText.textContent = '';
      return;
    }

    Timer.start(settings.timerDuration, (remaining, total) => {
      const pct = (remaining / total) * 100;
      if (ui.timerBar) {
        ui.timerBar.style.width = pct + '%';
        ui.timerBar.classList.toggle('timer-warning', remaining <= 5);
        ui.timerBar.classList.toggle('timer-critical', remaining <= 3);
      }
      if (ui.timerText) ui.timerText.textContent = remaining + 's';
    }, () => {
      if (!state.running) return;
      state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
      updateStatus();
      startTimer();
      if (isAIMove()) {
        ui.cells.forEach(c => c.disabled = true);
        setTimeout(() => handleMove(AI.getAIMove(state.board, state.difficulty)), 200);
      }
    });
  }

  function resetGame() {
    Timer.stop();
    startGame(state.mode);
  }

  return { init, startGame, resetGame, refreshScoreboard };
})();
