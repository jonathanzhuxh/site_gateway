'use strict';

document.addEventListener('DOMContentLoaded', function () {
  var getLang = window.CaseStudy.getLang;
  var shockMode = 'calm';

  function renderShockVisual() {
    var lang = getLang();
    var el = document.getElementById('shockVisual');
    var bCalm = document.getElementById('btnShockCalm');
    var bHit = document.getElementById('btnShockHit');
    if (!el || !bCalm || !bHit) return;

    bCalm.className = 'art-toggle-btn' + (shockMode === 'calm' ? ' active-calm' : '');
    bHit.className = 'art-toggle-btn' + (shockMode === 'hit' ? ' active-shock' : '');

    if (shockMode === 'calm') {
      var copy = lang === 'zh'
        ? {
            topTitle: '下游：低代码自动化套件（50+ 流水线）',
            topSub: '业务团队自掌 · 承接所有高频变动的监管报表逻辑',
            midBadge: '清晰解耦防震层',
            botTitle: '数仓模型层：3 张模型表 + 6 张调整表',
            botSub: '稳定业务事实 + 预留字段（财务与业务数出同源）',
            botStatus: '状态：稳定且口径统一 ✓'
          }
        : {
            topTitle: 'Downstream: Low-Code Automation Suite (50+ Pipelines)',
            topSub: 'Business-owned · Holds all fast-changing regulatory logic',
            midBadge: 'CLEAN DECOUPLING',
            botTitle: 'Data Model Layer: 3 Core + 6 Amend Tables',
            botSub: 'Stable business facts + reserved fields (1 source for Finance & Ops)',
            botStatus: 'Status: Stable & Unified ✓'
          };
      el.innerHTML =
        '<svg viewBox="0 0 440 245" xmlns="http://www.w3.org/2000/svg" font-family="\'Plus Jakarta Sans\',\'Inter\',\'Noto Sans SC\',sans-serif">' +
          '<rect width="440" height="245" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
          '<rect x="24" y="22" width="392" height="72" rx="10" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.5"/>' +
          '<text x="220" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">' + copy.topTitle + '</text>' +
          '<text x="220" y="72" text-anchor="middle" font-size="10.2" fill="#2563eb">' + copy.topSub + '</text>' +
          '<line x1="48" y1="112" x2="392" y2="112" stroke="#94a3b8" stroke-dasharray="5 4"/>' +
          '<rect x="142" y="101" width="156" height="22" rx="11" fill="#ffffff" stroke="#cbd5e1"/>' +
          '<text x="220" y="116" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">' + copy.midBadge + '</text>' +
          '<rect x="24" y="132" width="392" height="88" rx="10" fill="#ecfdf5" stroke="#34d399" stroke-width="1.6"/>' +
          '<text x="220" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">' + copy.botTitle + '</text>' +
          '<text x="220" y="182" text-anchor="middle" font-size="10.2" fill="#047857">' + copy.botSub + '</text>' +
          '<text x="220" y="203" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">' + copy.botStatus + '</text>' +
        '</svg>';
    } else {
      var hitCopy = lang === 'zh'
        ? {
            topTitle: '⚡ 冲击已被自动化套件直接吸收！',
            topSub1: '在模型覆盖范围内？微调低代码套件 → 极速上线（0 IT 排队）',
            topSub2: '遇到全新陌生字段？预留字段秒级顶上充当手工临时桥梁',
            midBadge: '0 次底层数仓重建 ✓',
            botTitle: '数仓数据模型层（3+6）—— 纹丝不动',
            botSub: 'IT 不用紧急救火 · 预留字段兜住罕见新口径缺口',
            botStatus: '地基连晃都没晃一下 ✓'
          }
        : {
            topTitle: '⚡ ABSORBED BY AUTOMATION SUITE!',
            topSub1: 'In model scope? Tweak Low-Code Suite → Live fast (0 IT wait)',
            topSub2: 'Brand-new field? Reserved fields act as instant manual workaround',
            midBadge: '0 WAREHOUSE REBUILDS ✓',
            botTitle: 'Data Model Layer (3+6) — ROCK SOLID',
            botSub: "Tech doesn't scramble · Reserved fields bridge any rare gap",
            botStatus: 'Foundation never even shook ✓'
          };
      el.innerHTML =
        '<svg viewBox="0 0 440 245" xmlns="http://www.w3.org/2000/svg" font-family="\'Plus Jakarta Sans\',\'Inter\',\'Noto Sans SC\',sans-serif">' +
          '<rect width="440" height="245" rx="12" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>' +
          '<rect x="24" y="20" width="392" height="78" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>' +
          '<text x="220" y="45" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">' + hitCopy.topTitle + '</text>' +
          '<text x="220" y="66" text-anchor="middle" font-size="10.3" font-weight="700" fill="#b45309">' + hitCopy.topSub1 + '</text>' +
          '<text x="220" y="84" text-anchor="middle" font-size="9.5" fill="#92400e">' + hitCopy.topSub2 + '</text>' +
          '<line x1="48" y1="114" x2="392" y2="114" stroke="#059669" stroke-width="2" stroke-dasharray="5 4"/>' +
          '<rect x="132" y="103" width="176" height="22" rx="11" fill="#ecfdf5" stroke="#34d399"/>' +
          '<text x="220" y="118" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065f46">' + hitCopy.midBadge + '</text>' +
          '<rect x="24" y="134" width="392" height="86" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>' +
          '<text x="220" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#065f46">' + hitCopy.botTitle + '</text>' +
          '<text x="220" y="184" text-anchor="middle" font-size="10.2" fill="#047857">' + hitCopy.botSub + '</text>' +
          '<text x="220" y="204" text-anchor="middle" font-size="9.5" font-weight="700" fill="#059669">' + hitCopy.botStatus + '</text>' +
        '</svg>';
    }
  }

  window.CaseStudy.bindLangToggle(renderShockVisual);
  window.CaseStudy.initReveal();
  renderShockVisual();

  document.getElementById('btnShockCalm').addEventListener('click', function () {
    shockMode = 'calm';
    renderShockVisual();
  });
  document.getElementById('btnShockHit').addEventListener('click', function () {
    shockMode = 'hit';
    renderShockVisual();
  });
});
