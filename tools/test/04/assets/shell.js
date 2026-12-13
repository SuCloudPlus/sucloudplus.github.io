/**
 * shell.js —— 全站统一的顶栏与面包屑
 *
 * 目的：四个页面的导航不再各写一份，跳转关系只在这里定义一次。
 *   Shell.mount({ current: 'index' | 'read' | 'edit', search: true })
 *   Shell.crumbs([{ t: '首页', href: 'index.html' }, { t: '第一卷' }])
 */
const Shell = (function () {
  const $ = (id) => document.getElementById(id);

  function siteTitle() {
    const s = window.SITE || {};
    return (s.site && s.site.title) || '我的博客';
  }

  function nextParam() {
    return encodeURIComponent(location.pathname + location.search);
  }

  /** 顶栏右侧：登录态 / 登录入口 */
  function renderAuth(el) {
    if (typeof Auth === 'undefined') {
      el.innerHTML = '';
      return;
    }
    if (Auth.isLoggedIn()) {
      const name = Auth.user() || '已登录';
      el.innerHTML =
        '<span class="userchip"><span class="u">' + UI.esc(name) + '</span>' +
        '<button class="x" id="btn-logout" title="退出登录">退出</button></span>';
      $('btn-logout').onclick = async function () {
        await Auth.logout();
        location.reload();
      };
    } else {
      el.innerHTML = '<a class="btn btn-sm" href="login.html?next=' + nextParam() + '">登录</a>';
    }
  }

  /**
   * @param {{current?:string, search?:boolean|string, onSearch?:Function, actions?:string}} opt
   */
  function mount(opt) {
    const o = opt || {};
    const host = $('shell');
    if (!host) return;

    const navItems = [
      { key: 'index', t: '首页', href: 'index.html' },
      { key: 'edit', t: '写文章', href: 'edit.html' }
    ];

    let html = '<div class="shell-inner">';
    html +=
      '<a class="brand" href="index.html" title="' + UI.esc(siteTitle()) + '">' +
      '<span class="brand-dot"></span><span id="brand-name">' + UI.esc(siteTitle()) + '</span></a>';
    html += '<nav class="nav">';
    navItems.forEach(function (it) {
      html += '<a class="navlink' + (o.current === it.key ? ' on' : '') + '" href="' + it.href + '">' +
        it.t + '</a>';
    });
    html += '</nav>';
    html += '<span class="grow"></span>';

    if (o.search) {
      html += '<input class="search" id="q" type="search" placeholder="' +
        UI.esc(typeof o.search === 'string' ? o.search : '搜索标题 / 标签 / 摘要') + '">';
    }
    if (o.actions) html += o.actions;
    html += '<span id="auth-area"></span>';
    html += '</div>';

    host.innerHTML = html;
    renderAuth($('auth-area'));

    if (o.search && $('q')) {
      const input = $('q');
      if (o.onSearch) input.addEventListener('input', function () { o.onSearch(input.value); });
    }

    if (o.current !== 'index') document.title = siteTitle();
  }

  function setTitle(t) {
    if (!t) return;
    const b = $('brand-name');
    if (b) b.textContent = t;
    document.title = t;
  }

  /** @param {Array<{t:string, href?:string}>} items */
  function crumbs(items) {
    if (!items || !items.length) return '';
    let html = '<nav class="crumbs" aria-label="面包屑">';
    items.forEach(function (it, i) {
      if (i) html += '<span class="sep">/</span>';
      html += it.href
        ? '<a href="' + it.href + '">' + UI.esc(it.t) + '</a>'
        : '<span class="now" title="' + UI.esc(it.t) + '">' + UI.esc(it.t) + '</span>';
    });
    html += '</nav>';
    return html;
  }

  function setCrumbs(items) {
    const el = $('crumbs');
    if (el) el.innerHTML = crumbs(items);
  }

  return { mount, setTitle, crumbs, setCrumbs, siteTitle };
})();
