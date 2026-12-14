/**
 * theme.js —— 深色 / 浅色 / 跟随系统
 *
 * 必须放在 <head> 里、CSS 之前同步执行，避免刷新时先白后黑的闪烁。
 * 优先级：手动切换存 localStorage > 系统偏好。
 */
const Theme = (function () {
  const KEY = 'blog.theme'; // 'auto' | 'light' | 'dark'
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function stored() {
    try {
      const v = localStorage.getItem(KEY);
      return v === 'light' || v === 'dark' ? v : 'auto';
    } catch (e) {
      return 'auto';
    }
  }

  function resolved(t) {
    if (t === 'light' || t === 'dark') return t;
    return mq && mq.matches ? 'dark' : 'light';
  }

  function paint(t) {
    const el = document.documentElement;
    if (t === 'auto') el.removeAttribute('data-theme');
    else el.setAttribute('data-theme', t);
    el.setAttribute('data-theme-mode', t);
  }

  function current() {
    return stored();
  }

  function set(t) {
    const v = t === 'light' || t === 'dark' ? t : 'auto';
    try {
      if (v === 'auto') localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, v);
    } catch (e) {}
    paint(v);
    notify();
  }

  const listeners = [];
  function notify() {
    listeners.forEach(function (fn) {
      try { fn(current(), resolved(current())); } catch (e) {}
    });
  }

  function onChange(fn) {
    listeners.push(fn);
    return function () {
      const i = listeners.indexOf(fn);
      if (i >= 0) listeners.splice(i, 1);
    };
  }

  /** 顶栏按钮：浅色 → 深色 → 跟随系统 三态循环 */
  function attach(btn) {
    if (!btn) return;
    const icons = { light: '浅色', dark: '深色', auto: '自动' };
    const tips = { light: '当前浅色，点击切深色', dark: '当前深色，点击切跟随系统', auto: '当前跟随系统，点击切浅色' };

    function sync() {
      const t = current();
      btn.textContent = icons[t];
      btn.title = tips[t];
      btn.setAttribute('aria-label', tips[t]);
    }

    btn.onclick = function () {
      const next = { light: 'dark', dark: 'auto', auto: 'light' }[current()];
      set(next);
      sync();
    };

    sync();
    onChange(sync);
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function () {
        if (current() === 'auto') notify();
      });
    }
  }

  // 立即应用，避免闪烁
  paint(stored());

  return { current, set, attach, resolved, onChange };
})();
