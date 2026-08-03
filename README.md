# Tic Tac Toe Pro

Professional Tic Tac Toe game with AI opponents, themes, achievements, and more.

## Features

- 5 Game Modes (PvP, Easy/Medium/Hard/Impossible AI)
- Minimax Algorithm for Impossible AI
- 6 Themes (Classic, Neon, Cyberpunk, Space, Retro Arcade, Minimal)
- Sound Effects & Background Music
- Countdown Timer
- Statistics Tracking
- Achievement System
- Leaderboard
- Player Profiles
- Confetti & Animations
- PWA Support (Installable)
- Responsive Design (Mobile, Tablet, Desktop)

## Usage

Open `index.html` in a browser to start the game.

## Project Structure

```
├── index.html          # SPA entry point
├── manifest.json       # PWA manifest
├── service-worker.js   # Service worker for offline support
├── css/
│   ├── style.css       # Main styles
│   ├── animations.css  # Animation keyframes
│   ├── themes.css      # Theme overrides
│   └── responsive.css  # Media queries
├── js/
│   ├── app.js          # Router & page rendering
│   ├── game.js         # Core game engine
│   ├── ai.js           # AI with Minimax
│   ├── timer.js        # Countdown timer
│   ├── sound.js        # Sound system
│   ├── storage.js      # LocalStorage manager
│   ├── settings.js     # Settings page
│   ├── themes.js       # Theme definitions
│   ├── statistics.js   # Stats tracker
│   ├── achievements.js # Achievement system
│   ├── leaderboard.js  # Leaderboard
│   └── animations.js   # Animation helpers
├── style.css           # Legacy (original game)
└── script.js           # Legacy (original game)
```
