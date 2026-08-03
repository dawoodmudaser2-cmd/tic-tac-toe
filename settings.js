const Settings = (() => {
  function render(container) {
    const s = Storage.getSettings();
    container.innerHTML = `
      <div class="settings-page">
        <div class="page-header">
          <button class="back-btn" id="settingsBack">←</button>
          <h2>Settings</h2>
        </div>

        <div class="settings-group">
          <h3>Appearance</h3>
          <div class="setting-item">
            <label>Theme</label>
            <select id="setTheme">
              <option value="classic" ${s.theme === 'classic' ? 'selected' : ''}>Classic</option>
              <option value="neon" ${s.theme === 'neon' ? 'selected' : ''}>Neon</option>
              <option value="cyberpunk" ${s.theme === 'cyberpunk' ? 'selected' : ''}>Cyberpunk</option>
              <option value="space" ${s.theme === 'space' ? 'selected' : ''}>Space</option>
              <option value="retro" ${s.theme === 'retro' ? 'selected' : ''}>Retro Arcade</option>
              <option value="minimal" ${s.theme === 'minimal' ? 'selected' : ''}>Minimal</option>
            </select>
          </div>
          <div class="setting-item">
            <label>Dark Mode</label>
            <label class="toggle">
              <input type="checkbox" id="setDarkMode" ${s.darkMode ? 'checked' : ''}>
              <span class="toggle-slider"></span>
            </label>
          </div>
        </div>

        <div class="settings-group">
          <h3>Audio</h3>
          <div class="setting-item">
            <label>Sound Effects</label>
            <label class="toggle">
              <input type="checkbox" id="setSound" ${s.soundEnabled ? 'checked' : ''}>
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="setting-item">
            <label>Background Music</label>
            <label class="toggle">
              <input type="checkbox" id="setMusic" ${s.musicEnabled ? 'checked' : ''}>
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="setting-item">
            <label>Sound Volume</label>
            <input type="range" id="setSoundVol" min="0" max="100" value="${Math.round(s.soundVolume * 100)}" class="range-slider">
          </div>
          <div class="setting-item">
            <label>Music Volume</label>
            <input type="range" id="setMusicVol" min="0" max="100" value="${Math.round(s.musicVolume * 100)}" class="range-slider">
          </div>
        </div>

        <div class="settings-group">
          <h3>Gameplay</h3>
          <div class="setting-item">
            <label>AI Difficulty</label>
            <select id="setDifficulty">
              <option value="easy" ${s.difficulty === 'easy' ? 'selected' : ''}>Easy</option>
              <option value="medium" ${s.difficulty === 'medium' ? 'selected' : ''}>Medium</option>
              <option value="hard" ${s.difficulty === 'hard' ? 'selected' : ''}>Hard</option>
              <option value="impossible" ${s.difficulty === 'impossible' ? 'selected' : ''}>Impossible</option>
            </select>
          </div>
          <div class="setting-item">
            <label>Timer</label>
            <select id="setTimer">
              <option value="0" ${s.timerDuration === 0 ? 'selected' : ''}>Off</option>
              <option value="10" ${s.timerDuration === 10 ? 'selected' : ''}>10 seconds</option>
              <option value="20" ${s.timerDuration === 20 ? 'selected' : ''}>20 seconds</option>
              <option value="30" ${s.timerDuration === 30 ? 'selected' : ''}>30 seconds</option>
            </select>
          </div>
        </div>

        <div class="settings-group">
          <h3>Player Profile</h3>
          <div class="setting-item">
            <label>Player Name</label>
            <input type="text" id="setPlayerName" value="${escapeHtml(Storage.getProfile().name)}" maxlength="20" class="text-input">
          </div>
          <div class="setting-item">
            <label>Choose Symbol</label>
            <div class="symbol-picker">
              <button class="symbol-btn ${Storage.getProfile().symbol === 'X' ? 'active' : ''}" data-sym="X">X</button>
              <button class="symbol-btn ${Storage.getProfile().symbol === 'O' ? 'active' : ''}" data-sym="O">O</button>
            </div>
          </div>
        </div>

        <div class="settings-group">
          <h3>Data</h3>
          <button class="danger-btn" id="setResetStats">Reset Statistics</button>
          <button class="danger-btn" id="setResetAll">Reset All Data</button>
        </div>
      </div>`;

    bindEvents(container, s);
  }

  function bindEvents(container, currentSettings) {
    const s = { ...currentSettings };

    container.querySelector('#settingsBack').addEventListener('click', () => {
      Sound.buttonClick();
      App.navigate('home');
    });

    container.querySelector('#setTheme').addEventListener('change', e => {
      s.theme = e.target.value;
      Storage.setSettings(s);
      Themes.apply(s.theme);
      Sound.buttonClick();
    });

    container.querySelector('#setDarkMode').addEventListener('change', e => {
      s.darkMode = e.target.checked;
      Storage.setSettings(s);
      Themes.apply(s.theme);
    });

    container.querySelector('#setSound').addEventListener('change', e => {
      s.soundEnabled = e.target.checked;
      Storage.setSettings(s);
      Sound.reload();
    });

    container.querySelector('#setMusic').addEventListener('change', e => {
      s.musicEnabled = e.target.checked;
      Storage.setSettings(s);
    });

    container.querySelector('#setSoundVol').addEventListener('input', e => {
      s.soundVolume = parseInt(e.target.value) / 100;
      Storage.setSettings(s);
      Sound.reload();
    });

    container.querySelector('#setMusicVol').addEventListener('input', e => {
      s.musicVolume = parseInt(e.target.value) / 100;
      Storage.setSettings(s);
    });

    container.querySelector('#setDifficulty').addEventListener('change', e => {
      s.difficulty = e.target.value;
      Storage.setSettings(s);
    });

    container.querySelector('#setTimer').addEventListener('change', e => {
      s.timerDuration = parseInt(e.target.value);
      Storage.setSettings(s);
    });

    container.querySelector('#setPlayerName').addEventListener('change', e => {
      const p = Storage.getProfile();
      p.name = e.target.value || 'Player';
      Storage.setProfile(p);
    });

    container.querySelectorAll('.symbol-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.symbol-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const p = Storage.getProfile();
        p.symbol = btn.dataset.sym;
        Storage.setProfile(p);
        Sound.buttonClick();
      });
    });

    container.querySelector('#setResetStats').addEventListener('click', () => {
      if (confirm('Reset all statistics? This cannot be undone.')) {
        Storage.resetStats();
        Sound.buttonClick();
        alert('Statistics reset!');
      }
    });

    container.querySelector('#setResetAll').addEventListener('click', () => {
      if (confirm('Reset ALL data including settings, stats, and achievements? This cannot be undone.')) {
        Storage.resetAll();
        location.reload();
      }
    });
  }

  function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  return { render };
})();
