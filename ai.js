const AI = (() => {
  const HUMAN = 'X';
  const BOT = 'O';

  function getAIMove(board, difficulty) {
    const available = board.map((v, i) => v === '' ? i : -1).filter(i => i >= 0);
    if (available.length === 0) return -1;

    switch (difficulty) {
      case 'easy': return easyMove(available);
      case 'medium': return mediumMove(board, available);
      case 'hard': return hardMove(board, available);
      case 'impossible': return minimaxMove(board);
      default: return mediumMove(board, available);
    }
  }

  function easyMove(available) {
    return available[Math.floor(Math.random() * available.length)];
  }

  function mediumMove(board, available) {
    if (Math.random() < 0.4) return easyMove(board, available);
    return getBestMove(board, available);
  }

  function hardMove(board, available) {
    if (Math.random() < 0.1) return easyMove(board, available);
    return getBestMove(board, available);
  }

  function getBestMove(board, available) {
    for (const sym of [BOT, HUMAN]) {
      for (const i of available) {
        const test = [...board];
        test[i] = sym;
        if (checkWinFor(test, sym)) return i;
        test[i] = '';
      }
    }
    if (available.includes(4)) return 4;
    const corners = [0, 2, 6, 8].filter(i => available.includes(i));
    if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
    return easyMove(available);
  }

  function minimaxMove(board) {
    let bestScore = -Infinity;
    let bestMove = -1;
    const available = board.map((v, i) => v === '' ? i : -1).filter(i => i >= 0);

    for (const i of available) {
      board[i] = BOT;
      const score = minimax(board, 0, false, -Infinity, Infinity);
      board[i] = '';
      if (score > bestScore) {
        bestScore = score;
        bestMove = i;
      }
    }
    return bestMove;
  }

  function minimax(board, depth, isMax, alpha, beta) {
    if (checkWinFor(board, BOT)) return 10 - depth;
    if (checkWinFor(board, HUMAN)) return depth - 10;
    if (board.every(c => c !== '')) return 0;

    const available = board.map((v, i) => v === '' ? i : -1).filter(i => i >= 0);

    if (isMax) {
      let best = -Infinity;
      for (const i of available) {
        board[i] = BOT;
        best = Math.max(best, minimax(board, depth + 1, false, alpha, beta));
        board[i] = '';
        alpha = Math.max(alpha, best);
        if (beta <= alpha) break;
      }
      return best;
    } else {
      let best = Infinity;
      for (const i of available) {
        board[i] = HUMAN;
        best = Math.min(best, minimax(board, depth + 1, true, alpha, beta));
        board[i] = '';
        beta = Math.min(beta, best);
        if (beta <= alpha) break;
      }
      return best;
    }
  }

  function checkWinFor(board, player) {
    const combos = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    return combos.some(([a,b,c]) =>
      board[a] === player && board[b] === player && board[c] === player
    );
  }

  return { getAIMove };
})();
