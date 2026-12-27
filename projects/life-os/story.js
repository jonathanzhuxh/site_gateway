'use strict';

document.addEventListener('DOMContentLoaded', function () {
  var getLang = window.CaseStudy.getLang;
  var domainMode = 'private';

  function renderDomainVisual() {
    var lang = getLang();
    var el = document.getElementById('domainVisual');
    var bPriv = document.getElementById('btnDomPrivate');
    var bFam = document.getElementById('btnDomFamily');
    if (!el || !bPriv || !bFam) return;

    bPriv.className = 'art-toggle-btn' + (domainMode === 'private' ? ' active-teal' : '');
    bFam.className = 'art-toggle-btn' + (domainMode === 'family' ? ' active-amber' : '');

    if (domainMode === 'private') {
      var privCopy = lang === 'zh'
        ? {
            title: 'Private Suite · 独立个人子域（个人空间）',
            sub: '只给自己用 · 6 个个人模块 · 界面与数据彻底分开',
            apps: 'Accounts · Memory · Resume · Career · Newspaper · Sandbox',
            dataTitle: '怎么做到不乱也不混',
            data1: '• 账号与记忆：分散的账号邮箱台账和过往记忆各归其位',
            data2: '• 底稿与求职拆开：Resume 稳住事实底稿，Career 灵活改投递',
            data3: '• 简报与沙盒：每日自动化简报过滤噪音，外加独立沙盒工作台'
          }
        : {
            title: 'Private Suite · Dedicated Private Subdomain (Personal)',
            sub: 'Solo space · 6 modules · UI separated from data',
            apps: 'Accounts · Memory · Resume · Career · Newspaper · Sandbox',
            dataTitle: 'How Each Module Stays Focused',
            data1: '• Accounts & Memory: Logins, aliases, and life notes in one place',
            data2: '• Career Split: Stable Resume baseline separate from daily job prep',
            data3: '• Brief & Sandbox: Automated noise-free brief plus interactive sandbox'
          };
      el.innerHTML =
        '<svg viewBox="0 0 440 245" xmlns="http://www.w3.org/2000/svg" font-family="\'Plus Jakarta Sans\',\'Inter\',\'Noto Sans SC\',sans-serif">' +
          '<rect width="440" height="245" rx="12" fill="#f0fdfa" stroke="#5eead4" stroke-width="1.5"/>' +
          '<rect x="22" y="20" width="396" height="68" rx="10" fill="#ffffff" stroke="#99f6e4"/>' +
          '<text x="220" y="45" text-anchor="middle" font-size="11.6" font-weight="800" fill="#0f766e">' + privCopy.title + '</text>' +
          '<text x="220" y="64" text-anchor="middle" font-size="9.8" fill="#115e59">' + privCopy.sub + '</text>' +
          '<text x="220" y="79" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f766e">' + privCopy.apps + '</text>' +
          '<rect x="22" y="104" width="396" height="120" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
          '<text x="40" y="129" font-size="11.5" font-weight="800" fill="#0f172a">' + privCopy.dataTitle + '</text>' +
          '<text x="40" y="154" font-size="9.8" fill="#334155">' + privCopy.data1 + '</text>' +
          '<text x="40" y="177" font-size="9.8" fill="#334155">' + privCopy.data2 + '</text>' +
          '<text x="40" y="200" font-size="9.8" font-weight="600" fill="#0f766e">' + privCopy.data3 + '</text>' +
        '</svg>';
    } else {
      var famCopy = lang === 'zh'
        ? {
            title: 'Family Suite · 独立家庭子域（家庭空间）',
            sub: '3 个账号分权（家长 / 孩子）· 9 个平权家庭模块',
            apps: 'Finance · Storage · Weather · Tasks · Wishlist · Journal · Vault · Contact · Health',
            dataTitle: '怎么做到一家人顺手共用',
            data1: '• 各做各的事：找电话进 Contact，看证件进 Vault，不再每次翻保险柜',
            data2: '• 轻重分明：买菜库存、两地疫苗与心愿单随时查；升学规划并回 Tasks',
            data3: '• 权限清楚：大人管账本与证件，孩子看天气、写日记、加心愿'
          }
        : {
            title: 'Family Suite · Dedicated Family Subdomain (Household)',
            sub: '3 accounts (parent / child) · 9 equal everyday modules',
            apps: 'Finance · Storage · Weather · Tasks · Wishlist · Journal · Vault · Contact · Health',
            dataTitle: 'How the Household Shares Cleanly',
            data1: '• One Job Each: Phone lookup (Contact) split cleanly from IDs (Vault)',
            data2: '• Light Footprint: Groceries, dual-city vaccines & wishlists; schooling in Tasks',
            data3: '• Clear Roles: Parents manage bills & IDs; child sees weather, journal & wishes'
          };
      el.innerHTML =
        '<svg viewBox="0 0 440 245" xmlns="http://www.w3.org/2000/svg" font-family="\'Plus Jakarta Sans\',\'Inter\',\'Noto Sans SC\',sans-serif">' +
          '<rect width="440" height="245" rx="12" fill="#fffbeb" stroke="#fbbf24" stroke-width="1.5"/>' +
          '<rect x="22" y="20" width="396" height="68" rx="10" fill="#ffffff" stroke="#fde68a"/>' +
          '<text x="220" y="45" text-anchor="middle" font-size="11.6" font-weight="800" fill="#b45309">' + famCopy.title + '</text>' +
          '<text x="220" y="64" text-anchor="middle" font-size="9.8" fill="#92400e">' + famCopy.sub + '</text>' +
          '<text x="220" y="79" text-anchor="middle" font-size="8.0" font-weight="700" fill="#b45309">' + famCopy.apps + '</text>' +
          '<rect x="22" y="104" width="396" height="120" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
          '<text x="40" y="129" font-size="11.5" font-weight="800" fill="#0f172a">' + famCopy.dataTitle + '</text>' +
          '<text x="40" y="154" font-size="9.6" fill="#334155">' + famCopy.data1 + '</text>' +
          '<text x="40" y="177" font-size="9.6" fill="#334155">' + famCopy.data2 + '</text>' +
          '<text x="40" y="200" font-size="9.6" font-weight="600" fill="#b45309">' + famCopy.data3 + '</text>' +
        '</svg>';
    }
  }

  window.CaseStudy.bindLangToggle(renderDomainVisual);
  window.CaseStudy.initReveal();
  renderDomainVisual();

  document.getElementById('btnDomPrivate').addEventListener('click', function () {
    domainMode = 'private';
    renderDomainVisual();
  });
  document.getElementById('btnDomFamily').addEventListener('click', function () {
    domainMode = 'family';
    renderDomainVisual();
  });
});
