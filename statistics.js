const Statistics = (() => {
  function update(gameResult) {
    const stats = Storage.getStats();
    stats.totalGames++;
    stats.gamesPlayed++;

    if (gameResult === 'win') {
      stats.wins++;
      stats.winStreak++;
      if (stats.winStreak > stats.bestStreak) stats.bestStreak = stats.winStreak;
    } else if (gameResult === 'loss') {
      stats.losses++;
      stats.winStreak = 0;
    } else {
      stats.draws++;
      stats.winStreak = 0;
    }

    const profile = Storage.getProfile();
    if (profile.symbol) stats.mostUsedSymbol[profile.symbol]++;

    Storage.setStats(stats);
    checkAchievements(stats);
  }

  function updateGameTime(seconds) {
    const stats = Storage.getStats();
    stats.totalGameTime += seconds;
    Storage.setStats(stats);
  }

  function updateFastestWin(seconds) {
    const stats = Storage.getStats();
    if (!stats.fastestWin || seconds < stats.fastestWin) {
      stats.fastestWin = seconds;
    }
    Storage.setStats(stats);
  }

  function getWinRate() {
    const stats = Storage.getStats();
    if (stats.totalGames === 0) return 0;
    return Math.round((stats.wins / stats.totalGames) * 100);
  }

  function getAvgGameTime() {
    const stats = Storage.getStats();
    if (stats.totalGames === 0) return 0;
    return Math.round(stats.totalGameTime / stats.totalGames);
  }

  function getMostUsedSymbol() {
    const stats = Storage.getStats();
    return stats.mostUsedSymbol.X >= stats.mostUsedSymbol.O ? 'X' : 'O';
  }

  function updateScoreboard(result, isAI) {
    const sb = Storage.getScoreboard();
    sb.currentMatch++;
    if (result === 'win') {
      sb.xWins++;
      sb.winningStreak++;
    } else if (result === 'loss') {
      if (isAI) sb.aiWins++;
      else sb.oWins++;
      sb.winningStreak = 0;
    } else {
      sb.draws++;
      sb.winningStreak = 0;
    }
    Storage.setScoreboard(sb);
  }

  function updateLeaderboard(name, result) {
    const lb = Storage.getLeaderboard();
    let entry = lb.find(e => e.name === name);
    if (!entry) {
      entry = { name, wins: 0, games: 0, streak: 0, bestStreak: 0, winPct: 0 };
      lb.push(entry);
    }
    entry.games++;
    if (result === 'win') {
      entry.wins++;
      entry.streak++;
      if (entry.streak > entry.bestStreak) entry.bestStreak = entry.streak;
    } else {
      entry.streak = 0;
    }
    entry.winPct = entry.games > 0 ? Math.round((entry.wins / entry.games) * 100) : 0;
    lb.sort((a, b) => b.wins - a.wins || b.winPct - a.winPct);
    Storage.setLeaderboard(lb.slice(0, 20));
  }

  function checkAchievements(stats) {
    Achievements.check(stats);
  }

  return {
    update, updateGameTime, updateFastestWin, getWinRate, getAvgGameTime,
    getMostUsedSymbol, updateScoreboard, updateLeaderboard
  };
})();
