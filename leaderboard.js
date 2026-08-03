const Leaderboard = (() => {
  function render(container) {
    const data = Storage.getLeaderboard();
    if (data.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📊</div>
          <h3>No Data Yet</h3>
          <p>Play some games to see the leaderboard!</p>
        </div>`;
      return;
    }

    let html = `<div class="leaderboard-list">`;
    data.forEach((entry, i) => {
      const medals = ['🥇', '🥈', '🥉'];
      const medal = i < 3 ? medals[i] : `<span class="rank-num">${i + 1}</span>`;
      html += `
        <div class="leaderboard-entry" style="animation-delay: ${i * 60}ms">
          <div class="lb-rank">${medal}</div>
          <div class="lb-info">
            <div class="lb-name">${escapeHtml(entry.name)}</div>
            <div class="lb-meta">${entry.games} games played</div>
          </div>
          <div class="lb-stats">
            <div class="lb-win-pct">${entry.winPct}%</div>
            <div class="lb-detail">${entry.wins}W / ${entry.games - entry.wins}L</div>
            <div class="lb-streak">Best: ${entry.bestStreak}</div>
          </div>
        </div>`;
    });
    html += `</div>`;
    container.innerHTML = html;
  }

  function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  return { render };
})();
