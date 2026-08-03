const Achievements = (() => {
  const DEFS = [
    { id: 'first_win', name: 'First Win', desc: 'Win your first game', icon: '🏆', check: s => s.wins >= 1 },
    { id: 'win_10', name: 'Rising Star', desc: 'Win 10 games', icon: '⭐', check: s => s.wins >= 10 },
    { id: 'win_50', name: 'Champion', desc: 'Win 50 games', icon: '👑', check: s => s.wins >= 50 },
    { id: 'win_100', name: 'Legend', desc: 'Win 100 games', icon: '🏅', check: s => s.wins >= 100 },
    { id: 'streak_5', name: 'Hot Streak', desc: '5 wins in a row', icon: '🔥', check: s => s.bestStreak >= 5 },
    { id: 'streak_10', name: 'On Fire', desc: '10 wins in a row', icon: '💥', check: s => s.bestStreak >= 10 },
    { id: 'streak_25', name: 'Unbeatable', desc: '25 wins in a row', icon: '🛡️', check: s => s.bestStreak >= 25 },
    { id: 'games_10', name: 'Regular', desc: 'Play 10 games', icon: '🎮', check: s => s.totalGames >= 10 },
    { id: 'games_50', name: 'Dedicated', desc: 'Play 50 games', icon: '🎯', check: s => s.totalGames >= 50 },
    { id: 'games_100', name: 'Addicted', desc: 'Play 100 games', icon: '💎', check: s => s.totalGames >= 100 },
    { id: 'no_draw_10', name: 'Decisive', desc: 'Win 10 games without a draw', icon: '⚔️', check: s => s.wins >= 10 && s.draws === 0 },
    { id: 'fast_win', name: 'Speedster', desc: 'Win a game in under 10 seconds', icon: '⚡', check: s => s.fastestWin !== null && s.fastestWin < 10 },
    { id: 'ai_master', name: 'AI Master', desc: 'Beat Impossible AI', icon: '🤖', check: () => false, custom: true },
    { id: 'perfect', name: 'Perfectionist', desc: 'Win 5 games without losing', icon: '✨', check: s => s.wins >= 5 && s.losses === 0 },
    { id: 'draw_master', name: 'Diplomat', desc: 'Draw 10 games', icon: '🤝', check: s => s.draws >= 10 }
  ];

  function check(stats) {
    const unlocked = Storage.getAchievements();
    let newAchievement = null;
    for (const def of DEFS) {
      if (unlocked.includes(def.id)) continue;
      if (def.check(stats)) {
        unlocked.push(def.id);
        newAchievement = def;
      }
    }
    if (newAchievement) {
      Storage.setAchievements(unlocked);
      showNotification(newAchievement);
      Sound.achievement();
    }
  }

  function unlock(id) {
    const unlocked = Storage.getAchievements();
    if (!unlocked.includes(id)) {
      unlocked.push(id);
      Storage.setAchievements(unlocked);
      const def = DEFS.find(d => d.id === id);
      if (def) {
        showNotification(def);
        Sound.achievement();
      }
    }
  }

  function showNotification(achievement) {
    const existing = document.querySelector('.achievement-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'achievement-toast';
    toast.innerHTML = `
      <div class="achievement-icon">${achievement.icon}</div>
      <div class="achievement-info">
        <div class="achievement-label">Achievement Unlocked!</div>
        <div class="achievement-name">${achievement.name}</div>
        <div class="achievement-desc">${achievement.desc}</div>
      </div>`;
    document.body.appendChild(toast);
    Animations.slideUp(toast, 400);
    setTimeout(() => {
      Animations.fadeOut(toast, 400).then(() => toast.remove());
    }, 3500);
  }

  function getAll() { return DEFS; }
  function getUnlocked() { return Storage.getAchievements(); }

  return { check, unlock, getAll, getUnlocked, showNotification };
})();
