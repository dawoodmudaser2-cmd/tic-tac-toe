const Storage = (() => {
  const PREFIX = 'ttt_pro_';

  const defaults = {
    settings: {
      theme: 'classic',
      soundEnabled: true,
      musicEnabled: true,
      soundVolume: 0.7,
      musicVolume: 0.3,
      difficulty: 'medium',
      timerDuration: 30,
      language: 'en',
      darkMode: true
    },
    profile: {
      name: 'Player',
      avatar: 'X',
      symbol: 'X'
    },
    stats: {
      totalGames: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      winStreak: 0,
      bestStreak: 0,
      fastestWin: null,
      totalGameTime: 0,
      gamesPlayed: 0,
      mostUsedSymbol: { X: 0, O: 0 }
    },
    scoreboard: {
      xWins: 0,
      oWins: 0,
      aiWins: 0,
      draws: 0,
      currentMatch: 0,
      winningStreak: 0
    },
    achievements: [],
    leaderboard: []
  };

  function get(key) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw ? JSON.parse(raw) : structuredClone(defaults[key] || null);
    } catch {
      return structuredClone(defaults[key] || null);
    }
  }

  function set(key, value) {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch (e) {
      console.warn('Storage write failed:', e);
    }
  }

  function getSettings() { return get('settings'); }
  function setSettings(s) { set('settings', s); }
  function getProfile() { return get('profile'); }
  function setProfile(p) { set('profile', p); }
  function getStats() { return get('stats'); }
  function setStats(s) { set('stats', s); }
  function getScoreboard() { return get('scoreboard'); }
  function setScoreboard(s) { set('scoreboard', s); }
  function getAchievements() { return get('achievements') || []; }
  function setAchievements(a) { set('achievements', a); }
  function getLeaderboard() { return get('leaderboard') || []; }
  function setLeaderboard(l) { set('leaderboard', l); }

  function resetAll() {
    Object.keys(defaults).forEach(k => {
      localStorage.removeItem(PREFIX + k);
    });
  }

  function resetStats() {
    set('stats', structuredClone(defaults.stats));
    set('scoreboard', structuredClone(defaults.scoreboard));
  }

  return {
    get, set, getSettings, setSettings, getProfile, setProfile,
    getStats, setStats, getScoreboard, setScoreboard,
    getAchievements, setAchievements, getLeaderboard, setLeaderboard,
    resetAll, resetStats, defaults
  };
})();
