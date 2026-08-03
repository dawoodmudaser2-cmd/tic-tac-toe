const Animations = (() => {
  function fadeIn(el, duration = 300) {
    el.style.opacity = '0';
    el.style.display = '';
    el.style.transition = `opacity ${duration}ms ease`;
    requestAnimationFrame(() => { el.style.opacity = '1'; });
  }

  function fadeOut(el, duration = 300) {
    return new Promise(resolve => {
      el.style.transition = `opacity ${duration}ms ease`;
      el.style.opacity = '0';
      setTimeout(() => {
        el.style.display = 'none';
        resolve();
      }, duration);
    });
  }

  function slideUp(el, duration = 400) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
    el.style.display = '';
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  }

  function slideDown(el, duration = 400) {
    return new Promise(resolve => {
      el.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      setTimeout(() => {
        el.style.display = 'none';
        resolve();
      }, duration);
    });
  }

  function scaleIn(el, duration = 300) {
    el.style.opacity = '0';
    el.style.transform = 'scale(0.8)';
    el.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
    el.style.display = '';
    requestAnimationFrame(() => {
      el.style.opacity = '1';
      el.style.transform = 'scale(1)';
    });
  }

  function pulse(el, duration = 200) {
    el.style.transition = `transform ${duration}ms ease`;
    el.style.transform = 'scale(1.1)';
    setTimeout(() => {
      el.style.transform = 'scale(1)';
    }, duration);
  }

  function glow(el, color = '#6c5ce7') {
    el.style.transition = 'box-shadow 0.3s ease';
    el.style.boxShadow = `0 0 20px ${color}, 0 0 40px ${color}`;
    setTimeout(() => { el.style.boxShadow = ''; }, 1000);
  }

  function shake(el) {
    el.style.animation = 'shake 0.5s ease';
    setTimeout(() => { el.style.animation = ''; }, 500);
  }

  function winLine(cells) {
    cells.forEach((c, i) => {
      setTimeout(() => {
        c.classList.add('win-cell');
        pulse(c, 300);
      }, i * 150);
    });
  }

  function confetti(container) {
    const colors = ['#6c5ce7', '#00cec9', '#fd79a8', '#fdcb6e', '#e17055', '#00b894'];
    for (let i = 0; i < 50; i++) {
      const particle = document.createElement('div');
      particle.className = 'confetti-particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.animationDuration = (Math.random() * 2 + 1) + 's';
      particle.style.animationDelay = (Math.random() * 0.5) + 's';
      container.appendChild(particle);
      setTimeout(() => particle.remove(), 3500);
    }
  }

  function ripple(el, x, y) {
    const r = document.createElement('span');
    r.className = 'ripple-effect';
    const rect = el.getBoundingClientRect();
    r.style.left = (x - rect.left) + 'px';
    r.style.top = (y - rect.top) + 'px';
    el.appendChild(r);
    setTimeout(() => r.remove(), 600);
  }

  function staggerIn(elements, delay = 80) {
    elements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      setTimeout(() => {
        el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * delay);
    });
  }

  function loadingScreen() {
    return new Promise(resolve => {
      const overlay = document.createElement('div');
      overlay.className = 'loading-overlay';
      overlay.innerHTML = `
        <div class="loading-content">
          <div class="loading-logo">Tic Tac Toe</div>
          <div class="loading-spinner"></div>
          <div class="loading-text">Loading...</div>
        </div>`;
      document.body.appendChild(overlay);
      fadeIn(overlay, 200);
      setTimeout(() => {
        fadeOut(overlay, 400).then(() => { overlay.remove(); resolve(); });
      }, 1200);
    });
  }

  return {
    fadeIn, fadeOut, slideUp, slideDown, scaleIn, pulse, glow, shake,
    winLine, confetti, ripple, staggerIn, loadingScreen
  };
})();
