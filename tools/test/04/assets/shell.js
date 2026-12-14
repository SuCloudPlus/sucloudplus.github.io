/**
 * shell.js —— 全站统一的顶栏、主题开关、面包屑
 *
 * 目的：所有页面的导航只在这里定义一次，跳转关系不会各处走样。
 *   Shell.mount({ current: 'index' | 'loose' | 'books' | 'read' | 'edit', search: true })
 *   Shell.setCrumbs([{ t:'首页', href:'index.html' }, { t:'长篇小说' }])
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

  function renderAuth(el) {
    if (typeof Auth === 'undefined') { el.innerHTML = ''; return; }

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
   * @param {{current?:string, search?:boolean|string, onSearch?:Function, actions?:string,
   *          crumbs?:Array}} opt
   */
  function mount(opt) {
    const o = opt || {};
    const host = $('shell');
    if (!host) return;

    const nav = [
      { key: 'index', t: '全部文章', href: 'index.html' },
      { key: 'loose', t: '散章', href: 'loose.html' },
      { key: 'books', t: '文集', href: 'books.html' }
    ];

    let html = '<div class="shell-inner">';
    html +=
      '<a class="brand" href="index.html" title="' + UI.esc(siteTitle()) + '">' +
      '<span class="brand-dot"></span><span id="brand-name">' + UI.esc(siteTitle()) + '</span></a>';
    html += '<nav class="nav">';
    nav.forEach(function (it) {
      html += '<a class="navlink' + (o.current === it.key ? ' on' : '') + '" href="' + it.href + '">' +
        it.t + '</a>';
    });
    // 「写文章」只在登录后出现，读者不会看到一个点进去要求登录的按钮
    if (typeof Auth !== 'undefined' && Auth.isLoggedIn()) {
      html += '<a class="navlink' + (o.current === 'edit' ? ' on' : '') + '" href="edit.html">写文章</a>';
    }
    html += '</nav>';
    html += '<span class="grow"></span>';

    if (o.search) {
      html += '<input class="search" id="q" type="search" placeholder="' +
        UI.esc(typeof o.search === 'string' ? o.search : '搜索标题 / 标签 / 摘要') + '">';
    }
    if (o.actions) html += o.actions;
    html += '<button class="btn btn-sm btn-ghost theme-btn" id="btn-theme" type="button"></button>';
    html += '<span id="auth-area"></span>';
    html += '</div>';

    host.innerHTML = html;
    renderAuth($('auth-area'));
    if (typeof Theme !== 'undefined') Theme.attach($('btn-theme'));

    if (o.search && $('q') && o.onSearch) {
      const input = $('q');
      input.addEventListener('input', function () { o.onSearch(input.value); });
    }

    if (typeof o.crumbs !== 'undefined') setCrumbs(o.crumbs);
  }

  function setTitle(t) {
    if (!t) return;
    const b = $('brand-name');
    if (b) b.textContent = t;
  }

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
    if (el) el.innerHTML = items ? crumbs(items) : '';
  }

  return { mount, setTitle, crumbs, setCrumbs, siteTitle };
})();
