const App = (() => {
  let mainContent;
  let currentPage = 'home';
  let navItems;

  function init() {
    mainContent = document.getElementById('mainContent');
    navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        Sound.buttonClick();
        navigate(item.dataset.page);
      });
    });
    Themes.apply(Storage.getSettings().theme);
    navigate('home');
  }

  function navigate(page) {
    currentPage = page;
    navItems.forEach(n => n.classList.toggle('active', n.dataset.page === page));

    switch (page) {
      case 'home': renderHome(); break;
      case 'game': showModeSelector(); return;
      case 'stats': renderStats(); break;
      case 'achievements': renderAchievements(); break;
      case 'leaderboard': renderLeaderboard(); break;
      case 'settings': renderSettings(); break;
      case 'about': renderAbout(); break;
      default: renderHome();
    }
  }

  function renderHome() {
    const profile = Storage.getProfile();
    mainContent.innerHTML = `
      <div class="page home-page">
        <div class="home-hero">
          <div class="logo-container">
            <div class="logo-x">X</div>
            <div class="logo-o">O</div>
          </div>
          <h1 class="home-title">Tic Tac Toe</h1>
          <p class="home-subtitle">Pro Edition</p>
        </div>
        <div class="home-menu">
          <button class="menu-btn primary-btn" id="btnPlay">
            <span class="btn-icon">▶</span>
            <span class="btn-text">Play</span>
          </button>
          <button class="menu-btn" id="btnProfile">
            <span class="btn-icon">👤</span>
            <span class="btn-text">Profile</span>
          </button>
          <button class="menu-btn" id="btnStats">
            <span class="btn-icon">📊</span>
            <span class="btn-text">Statistics</span>
          </button>
          <button class="menu-btn" id="btnAchievements">
            <span class="btn-icon">🏆</span>
            <span class="btn-text">Achievements</span>
          </button>
          <button class="menu-btn" id="btnLeaderboard">
            <span class="btn-icon">🏅</span>
            <span class="btn-text">Leaderboard</span>
          </button>
          <button class="menu-btn" id="btnSettings">
            <span class="btn-icon">⚙️</span>
            <span class="btn-text">Settings</span>
          </button>
          <button class="menu-btn" id="btnAbout">
            <span class="btn-icon">ℹ️</span>
            <span class="btn-text">About</span>
          </button>
        </div>
        <div class="home-footer">
          <span>Welcome, ${escapeHtml(profile.name)}</span>
        </div>
      </div>`;

    Animations.staggerIn(mainContent.querySelectorAll('.menu-btn'), 60);

    document.getElementById('btnPlay').addEventListener('click', () => {
      Sound.buttonClick();
      showModeSelector();
    });
    document.getElementById('btnProfile').addEventListener('click', () => {
      Sound.buttonClick();
      showProfileModal();
    });
    document.getElementById('btnStats').addEventListener('click', () => {
      Sound.buttonClick();
      navigate('stats');
    });
    document.getElementById('btnAchievements').addEventListener('click', () => {
      Sound.buttonClick();
      navigate('achievements');
    });
    document.getElementById('btnLeaderboard').addEventListener('click', () => {
      Sound.buttonClick();
      navigate('leaderboard');
    });
    document.getElementById('btnSettings').addEventListener('click', () => {
      Sound.buttonClick();
      navigate('settings');
    });
    document.getElementById('btnAbout').addEventListener('click', () => {
      Sound.buttonClick();
      navigate('about');
    });
  }

  function showModeSelector() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <h2>Select Mode</h2>
          <button class="modal-close" id="closeModeModal">✕</button>
        </div>
        <div class="modal-body">
          <button class="mode-btn" data-mode="pvp">
            <div class="mode-icon">👥</div>
            <div class="mode-name">Player vs Player</div>
            <div class="mode-desc">Play with a friend</div>
          </button>
          <button class="mode-btn" data-mode="easy">
            <div class="mode-icon">🤖</div>
            <div class="mode-name">Easy AI</div>
            <div class="mode-desc">Beginner friendly</div>
          </button>
          <button class="mode-btn" data-mode="medium">
            <div class="mode-icon">🧠</div>
            <div class="mode-name">Medium AI</div>
            <div class="mode-desc">Balanced challenge</div>
          </button>
          <button class="mode-btn" data-mode="hard">
            <div class="mode-icon">💪</div>
            <div class="mode-name">Hard AI</div>
            <div class="mode-desc">Skilled opponent</div>
          </button>
          <button class="mode-btn" data-mode="impossible">
            <div class="mode-icon">🔥</div>
            <div class="mode-name">Impossible AI</div>
            <div class="mode-desc">Minimax - Can you win?</div>
          </button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    Animations.fadeIn(modal, 200);
    Animations.staggerIn(modal.querySelectorAll('.mode-btn'), 50);

    modal.querySelector('#closeModeModal').addEventListener('click', () => {
      Sound.buttonClick();
      Animations.fadeOut(modal, 200).then(() => modal.remove());
    });
    modal.addEventListener('click', e => {
      if (e.target === modal) {
        Animations.fadeOut(modal, 200).then(() => modal.remove());
      }
    });

    modal.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        Sound.buttonClick();
        const mode = btn.dataset.mode;
        Animations.fadeOut(modal, 200).then(() => {
          modal.remove();
          startGameWithMode(mode);
        });
      });
    });
  }

  function startGameWithMode(mode) {
    currentPage = 'game';
    navItems.forEach(n => n.classList.toggle('active', n.dataset.page === 'game'));
    renderGame();
    setTimeout(() => {
      Game.init();
      Game.startGame(mode);
    }, 50);
  }

  function renderGame() {
    mainContent.innerHTML = `
      <div class="page game-page">
        <div class="game-header">
          <button class="icon-btn" id="homeBtn">🏠</button>
          <div class="scoreboard">
            <div class="score-item">
              <span class="score-label">X</span>
              <span class="score-value" id="scoreX">0</span>
            </div>
            <div class="score-item">
              <span class="score-label">Draw</span>
              <span class="score-value" id="scoreDraw">0</span>
            </div>
            <div class="score-item">
              <span class="score-label">O</span>
              <span class="score-value" id="scoreO">0</span>
            </div>
            <div class="score-item">
              <span class="score-label">🔥</span>
              <span class="score-value" id="scoreStreak">0</span>
            </div>
          </div>
          <button class="icon-btn" id="resetBtn">🔄</button>
        </div>
        <div class="timer-container">
          <div class="timer-bar" id="timerBar"></div>
          <span class="timer-text" id="timerText"></span>
        </div>
        <p class="game-status" id="status">Player X's turn</p>
        <div class="board-container">
          <div class="board" id="board">
            <button class="cell" data-index="0"></button>
            <button class="cell" data-index="1"></button>
            <button class="cell" data-index="2"></button>
            <button class="cell" data-index="3"></button>
            <button class="cell" data-index="4"></button>
            <button class="cell" data-index="5"></button>
            <button class="cell" data-index="6"></button>
            <button class="cell" data-index="7"></button>
            <button class="cell" data-index="8"></button>
          </div>
          <div class="confetti-container" id="confettiContainer"></div>
        </div>
      </div>`;
  }

  function renderStats() {
    const stats = Storage.getStats();
    const sb = Storage.getScoreboard();
    const winRate = stats.totalGames > 0 ? Math.round((stats.wins / stats.totalGames) * 100) : 0;
    const avgTime = stats.totalGames > 0 ? Math.round(stats.totalGameTime / stats.totalGames) : 0;

    mainContent.innerHTML = `
      <div class="page stats-page">
        <div class="page-header">
          <button class="back-btn" id="statsBack">←</button>
          <h2>Statistics</h2>
        </div>
        <div class="stats-grid">
          <div class="stat-card accent">
            <div class="stat-value">${stats.totalGames}</div>
            <div class="stat-label">Total Games</div>
          </div>
          <div class="stat-card success">
            <div class="stat-value">${stats.wins}</div>
            <div class="stat-label">Wins</div>
          </div>
          <div class="stat-card danger">
            <div class="stat-value">${stats.losses}</div>
            <div class="stat-label">Losses</div>
          </div>
          <div class="stat-card muted">
            <div class="stat-value">${stats.draws}</div>
            <div class="stat-label">Draws</div>
          </div>
          <div class="stat-card accent">
            <div class="stat-value">${winRate}%</div>
            <div class="stat-label">Win Rate</div>
          </div>
          <div class="stat-card success">
            <div class="stat-value">${stats.bestStreak}</div>
            <div class="stat-label">Best Streak</div>
          </div>
          <div class="stat-card muted">
            <div class="stat-value">${avgTime}s</div>
            <div class="stat-label">Avg Game Time</div>
          </div>
          <div class="stat-card accent">
            <div class="stat-value">${stats.fastestWin ? stats.fastestWin + 's' : '—'}</div>
            <div class="stat-label">Fastest Win</div>
          </div>
        </div>
      </div>`;

    document.getElementById('statsBack').addEventListener('click', () => {
      Sound.buttonClick();
      navigate('home');
    });
    Animations.staggerIn(mainContent.querySelectorAll('.stat-card'), 60);
  }

  function renderAchievements() {
    const all = Achievements.getAll();
    const unlocked = Achievements.getUnlocked();

    let html = `
      <div class="page achievements-page">
        <div class="page-header">
          <button class="back-btn" id="achBack">←</button>
          <h2>Achievements</h2>
          <span class="ach-count">${unlocked.length}/${all.length}</span>
        </div>
        <div class="achievements-grid">`;

    all.forEach(ach => {
      const isUnlocked = unlocked.includes(ach.id);
      html += `
        <div class="ach-card ${isUnlocked ? 'unlocked' : 'locked'}">
          <div class="ach-icon">${ach.icon}</div>
          <div class="ach-name">${ach.name}</div>
          <div class="ach-desc">${ach.desc}</div>
          ${isUnlocked ? '<div class="ach-badge">✓</div>' : ''}
        </div>`;
    });

    html += `</div></div>`;
    mainContent.innerHTML = html;

    document.getElementById('achBack').addEventListener('click', () => {
      Sound.buttonClick();
      navigate('home');
    });
    Animations.staggerIn(mainContent.querySelectorAll('.ach-card'), 50);
  }

  function renderLeaderboard() {
    mainContent.innerHTML = `
      <div class="page leaderboard-page">
        <div class="page-header">
          <button class="back-btn" id="lbBack">←</button>
          <h2>Leaderboard</h2>
        </div>
        <div class="leaderboard-content" id="lbContent"></div>
      </div>`;

    Leaderboard.render(document.getElementById('lbContent'));
    document.getElementById('lbBack').addEventListener('click', () => {
      Sound.buttonClick();
      navigate('home');
    });
  }

  function renderSettings() {
    mainContent.innerHTML = '';
    Settings.render(mainContent);
  }

  function renderAbout() {
    mainContent.innerHTML = `
      <div class="page about-page">
        <div class="page-header">
          <button class="back-btn" id="aboutBack">←</button>
          <h2>About</h2>
        </div>
        <div class="about-content">
          <div class="about-logo">
            <div class="logo-container small">
              <div class="logo-x">X</div>
              <div class="logo-o">O</div>
            </div>
          </div>
          <h2>Tic Tac Toe Pro</h2>
          <p class="version">Version 2.0.0</p>
          <p class="about-desc">A professional Tic Tac Toe game with AI opponents, multiple themes, achievements, and more.</p>
          <div class="about-features">
            <div class="about-feature">🎮 Multiple Game Modes</div>
            <div class="about-feature">🤖 Smart AI Opponents</div>
            <div class="about-feature">🎨 6 Beautiful Themes</div>
            <div class="about-feature">🏆 Achievement System</div>
            <div class="about-feature">📊 Detailed Statistics</div>
            <div class="about-feature">📱 Installable as App</div>
          </div>
          <p class="copyright">Built with HTML, CSS & JavaScript</p>
        </div>
      </div>`;

    document.getElementById('aboutBack').addEventListener('click', () => {
      Sound.buttonClick();
      navigate('home');
    });
  }

  function showProfileModal() {
    const profile = Storage.getProfile();
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <h2>Player Profile</h2>
          <button class="modal-close" id="closeProfile">✕</button>
        </div>
        <div class="modal-body">
          <div class="profile-form">
            <div class="profile-avatar">
              <span class="avatar-symbol" id="avatarPreview">${profile.symbol}</span>
            </div>
            <div class="profile-field">
              <label>Player Name</label>
              <input type="text" id="profileName" value="${escapeHtml(profile.name)}" maxlength="20" class="text-input">
            </div>
            <div class="profile-field">
              <label>Symbol</label>
              <div class="symbol-picker large">
                <button class="symbol-btn ${profile.symbol === 'X' ? 'active' : ''}" data-sym="X">X</button>
                <button class="symbol-btn ${profile.symbol === 'O' ? 'active' : ''}" data-sym="O">O</button>
              </div>
            </div>
            <button class="menu-btn primary-btn" id="saveProfile">Save Profile</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    Animations.fadeIn(modal, 200);

    modal.querySelector('#closeProfile').addEventListener('click', () => {
      Animations.fadeOut(modal, 200).then(() => modal.remove());
    });

    modal.querySelectorAll('.symbol-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        modal.querySelectorAll('.symbol-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('avatarPreview').textContent = btn.dataset.sym;
        Sound.buttonClick();
      });
    });

    modal.querySelector('#saveProfile').addEventListener('click', () => {
      const name = modal.querySelector('#profileName').value || 'Player';
      const sym = modal.querySelector('.symbol-btn.active')?.dataset.sym || 'X';
      Storage.setProfile({ name, symbol: sym, avatar: sym });
      Sound.click();
      Animations.fadeOut(modal, 200).then(() => {
        modal.remove();
        if (currentPage === 'home') renderHome();
      });
    });

    modal.addEventListener('click', e => {
      if (e.target === modal) Animations.fadeOut(modal, 200).then(() => modal.remove());
    });
  }

  function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  return { init, navigate };
})();

document.addEventListener('DOMContentLoaded', () => {
  App.init();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
  }
});
