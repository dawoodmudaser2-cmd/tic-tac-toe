const Timer = (() => {
  let interval = null;
  let remaining = 0;
  let duration = 30;
  let onTick = null;
  let onExpire = null;
  let paused = false;

  function start(dur, tickCb, expireCb) {
    stop();
    duration = dur || 30;
    remaining = duration;
    onTick = tickCb;
    onExpire = expireCb;
    paused = false;
    if (onTick) onTick(remaining, duration);
    interval = setInterval(() => {
      if (paused) return;
      remaining--;
      if (onTick) onTick(remaining, duration);
      if (remaining <= 0) {
        stop();
        if (onExpire) onExpire();
      }
    }, 1000);
  }

  function stop() {
    if (interval) clearInterval(interval);
    interval = null;
  }

  function pause() { paused = true; }
  function resume() { paused = false; }
  function reset() { start(duration, onTick, onExpire); }
  function getRemaining() { return remaining; }
  function isPaused() { return paused; }

  return { start, stop, pause, resume, reset, getRemaining, isPaused };
})();
