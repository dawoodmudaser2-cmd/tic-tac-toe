const Themes = (() => {
  const themeVars = {
    classic: {
      '--bg-primary': '#121212',
      '--bg-secondary': '#1a1a2e',
      '--bg-card': 'rgba(16, 16, 16, 0.95)',
      '--accent': '#6c5ce7',
      '--accent-secondary': '#a29bfe',
      '--danger': '#ef5350',
      '--success': '#00b894',
      '--text-primary': '#f0f0f0',
      '--text-secondary': '#b2bec3',
      '--cell-bg': 'linear-gradient(180deg, #263238, #111827)',
      '--cell-hover': 'linear-gradient(180deg, #324148, #15202b)',
      '--glow': 'rgba(108, 92, 231, 0.3)',
      '--gradient-hero': 'radial-gradient(circle at top, #283593 0%, #121212 70%)',
      '--glass-bg': 'rgba(20, 20, 40, 0.85)',
      '--glass-border': 'rgba(108, 92, 231, 0.2)'
    },
    neon: {
      '--bg-primary': '#0a0a0a',
      '--bg-secondary': '#111111',
      '--bg-card': 'rgba(10, 10, 10, 0.95)',
      '--accent': '#00ff88',
      '--accent-secondary': '#00cc6a',
      '--danger': '#ff0055',
      '--success': '#00ff88',
      '--text-primary': '#e0ffe0',
      '--text-secondary': '#88aa88',
      '--cell-bg': 'linear-gradient(180deg, #0a1a0a, #050f05)',
      '--cell-hover': 'linear-gradient(180deg, #152a15, #0a1a0a)',
      '--glow': 'rgba(0, 255, 136, 0.4)',
      '--gradient-hero': 'radial-gradient(circle at top, #003322 0%, #0a0a0a 70%)',
      '--glass-bg': 'rgba(0, 20, 10, 0.85)',
      '--glass-border': 'rgba(0, 255, 136, 0.3)'
    },
    cyberpunk: {
      '--bg-primary': '#0d0221',
      '--bg-secondary': '#150530',
      '--bg-card': 'rgba(13, 2, 33, 0.95)',
      '--accent': '#ff2a6d',
      '--accent-secondary': '#05d9e8',
      '--danger': '#ff2a6d',
      '--success': '#05d9e8',
      '--text-primary': '#f0e6ff',
      '--text-secondary': '#a080c0',
      '--cell-bg': 'linear-gradient(180deg, #1a0540, #0d0221)',
      '--cell-hover': 'linear-gradient(180deg, #2a0860, #150530)',
      '--glow': 'rgba(255, 42, 109, 0.4)',
      '--gradient-hero': 'radial-gradient(circle at top, #1a0044 0%, #0d0221 70%)',
      '--glass-bg': 'rgba(20, 5, 50, 0.85)',
      '--glass-border': 'rgba(255, 42, 109, 0.3)'
    },
    space: {
      '--bg-primary': '#0b0e17',
      '--bg-secondary': '#111627',
      '--bg-card': 'rgba(11, 14, 23, 0.95)',
      '--accent': '#4a9eff',
      '--accent-secondary': '#7ec8e3',
      '--danger': '#ff6b6b',
      '--success': '#51cf66',
      '--text-primary': '#e8f0ff',
      '--text-secondary': '#7a8faa',
      '--cell-bg': 'linear-gradient(180deg, #161d30, #0b0e17)',
      '--cell-hover': 'linear-gradient(180deg, #1e2840, #111627)',
      '--glow': 'rgba(74, 158, 255, 0.3)',
      '--gradient-hero': 'radial-gradient(circle at top, #0f1a3a 0%, #0b0e17 70%)',
      '--glass-bg': 'rgba(15, 20, 35, 0.85)',
      '--glass-border': 'rgba(74, 158, 255, 0.2)'
    },
    retro: {
      '--bg-primary': '#1a1a00',
      '--bg-secondary': '#2a2a00',
      '--bg-card': 'rgba(20, 20, 0, 0.95)',
      '--accent': '#ffcc00',
      '--accent-secondary': '#ff8800',
      '--danger': '#ff4444',
      '--success': '#44ff44',
      '--text-primary': '#ffffcc',
      '--text-secondary': '#aaaa44',
      '--cell-bg': 'linear-gradient(180deg, #333300, #1a1a00)',
      '--cell-hover': 'linear-gradient(180deg, #444400, #2a2a00)',
      '--glow': 'rgba(255, 204, 0, 0.3)',
      '--gradient-hero': 'radial-gradient(circle at top, #333300 0%, #1a1a00 70%)',
      '--glass-bg': 'rgba(30, 30, 0, 0.85)',
      '--glass-border': 'rgba(255, 204, 0, 0.3)'
    },
    minimal: {
      '--bg-primary': '#fafafa',
      '--bg-secondary': '#f0f0f0',
      '--bg-card': 'rgba(255, 255, 255, 0.95)',
      '--accent': '#333333',
      '--accent-secondary': '#666666',
      '--danger': '#cc0000',
      '--success': '#008800',
      '--text-primary': '#222222',
      '--text-secondary': '#888888',
      '--cell-bg': 'linear-gradient(180deg, #e8e8e8, #d8d8d8)',
      '--cell-hover': 'linear-gradient(180deg, #d8d8d8, #c8c8c8)',
      '--glow': 'rgba(0, 0, 0, 0.1)',
      '--gradient-hero': 'linear-gradient(180deg, #e8e8e8, #fafafa)',
      '--glass-bg': 'rgba(255, 255, 255, 0.9)',
      '--glass-border': 'rgba(0, 0, 0, 0.1)'
    }
  };

  function apply(themeName) {
    const settings = Storage.getSettings();
    let vars = { ...themeVars[themeName] || themeVars.classic };

    if (!settings.darkMode && themeName !== 'minimal') {
      vars['--bg-primary'] = '#e8e8e8';
      vars['--bg-secondary'] = '#d0d0d0';
      vars['--text-primary'] = '#222222';
      vars['--text-secondary'] = '#555555';
      vars['--glass-bg'] = 'rgba(255, 255, 255, 0.85)';
    }

    const root = document.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));

    document.body.setAttribute('data-theme', themeName);
  }

  function getThemes() {
    return Object.keys(themeVars).map(k => ({
      id: k,
      name: k.charAt(0).toUpperCase() + k.slice(1).replace('retro', 'Retro Arcade').replace('minimal', 'Minimal'),
      preview: themeVars[k]['--accent']
    }));
  }

  return { apply, getThemes };
})();
