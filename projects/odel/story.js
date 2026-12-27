'use strict';

document.addEventListener('DOMContentLoaded', function () {
  var getLang = window.CaseStudy.getLang;
  var deskMode = 'new';

  function renderDeskVisual() {
    var lang = getLang();
    var el = document.getElementById('deskVisual');
    var bOld = document.getElementById('btnDeskOld');
    var bNew = document.getElementById('btnDeskNew');
    if (!el || !bOld || !bNew) return;

    bOld.className = 'art-toggle-btn' + (deskMode === 'old' ? ' active-bad' : '');
    bNew.className = 'art-toggle-btn' + (deskMode === 'new' ? ' active-good' : '');

    if (deskMode === 'old') {
      var oldCopy = lang === 'zh'
        ? {
            title: '旧习惯：把所有问题全堆到月底大扫除',
            leftTitle: '平时 22 天：每天 0 分钟',
            leftSub1: '脏碗越攒越多，全部堆在水槽里',
            leftSub2: '不到报送截止日没人看源数据',
            rightNum: '6 天',
            rightSub1: '月底关账危机',
            rightSub2: '熬夜救火排雷',
            bottom: '月中看似省事——结果每个月底准时引爆。'
          }
        : {
            title: 'OLD HABIT: BATCH EVERYTHING TO MONTH-END',
            leftTitle: 'Days 1 – 22: 0 min/day',
            leftSub1: 'Dirty dishes pile up in the sink',
            leftSub2: 'Nobody looks until the deadline',
            rightNum: '6 Days',
            rightSub1: 'Month-End Crisis',
            rightSub2: 'Late-night panic',
            bottom: 'Feels easier mid-month — explodes every single close.'
          };
      el.innerHTML =
        '<svg viewBox="0 0 440 245" xmlns="http://www.w3.org/2000/svg" font-family="\'Plus Jakarta Sans\',\'Inter\',\'Noto Sans SC\',sans-serif">' +
          '<rect width="440" height="245" rx="12" fill="#fff1f2" stroke="#fda4af"/>' +
          '<text x="220" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9f1239">' + oldCopy.title + '</text>' +
          '<rect x="24" y="54" width="240" height="106" rx="9" fill="#ffffff" stroke="#fecdd3"/>' +
          '<text x="144" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">' + oldCopy.leftTitle + '</text>' +
          '<text x="144" y="112" text-anchor="middle" font-size="10.5" fill="#be123c">' + oldCopy.leftSub1 + '</text>' +
          '<text x="144" y="134" text-anchor="middle" font-size="10" fill="#e11d48">' + oldCopy.leftSub2 + '</text>' +
          '<rect x="280" y="54" width="136" height="106" rx="9" fill="#e11d48"/>' +
          '<text x="348" y="98" text-anchor="middle" font-size="24" font-weight="800" fill="#ffffff">' + oldCopy.rightNum + '</text>' +
          '<text x="348" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffe4e6">' + oldCopy.rightSub1 + '</text>' +
          '<text x="348" y="142" text-anchor="middle" font-size="9.5" fill="#fecdd3">' + oldCopy.rightSub2 + '</text>' +
          '<text x="220" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">' + oldCopy.bottom + '</text>' +
        '</svg>';
    } else {
      var newCopy = lang === 'zh'
        ? {
            title: '新习惯：每天早上 5 分钟数据卫生',
            leftTitle: '每个工作日早上 · ~5 分钟',
            chip: '5分',
            leftSub: '异常 24 小时内当场抓出，零心理压力',
            rightNum: '30 分钟',
            rightSub1: '一键关账出表',
            rightSub2: '5 套报表 + 底稿就绪',
            bottom: '连续 13 个月底零突发意外、零熬夜救火。'
          }
        : {
            title: 'NEW HABIT: 5-MINUTE DAILY HYGIENE',
            leftTitle: 'Every Morning · ~5 min',
            chip: '5m',
            leftSub: 'Typos caught in 24h, zero pressure',
            rightNum: '30 Min',
            rightSub1: '1-Click Close',
            rightSub2: '5 Reports + WP Ready',
            bottom: '0 month-end surprises across 13 consecutive months.'
          };
      el.innerHTML =
        '<svg viewBox="0 0 440 245" xmlns="http://www.w3.org/2000/svg" font-family="\'Plus Jakarta Sans\',\'Inter\',\'Noto Sans SC\',sans-serif">' +
          '<rect width="440" height="245" rx="12" fill="#ecfdf5" stroke="#6ee7b7"/>' +
          '<text x="220" y="34" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">' + newCopy.title + '</text>' +
          '<rect x="24" y="54" width="240" height="106" rx="9" fill="#ffffff" stroke="#a7f3d0"/>' +
          '<text x="144" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">' + newCopy.leftTitle + '</text>' +
          '<rect x="42" y="96" width="34" height="24" rx="5" fill="#d1fae5"/><text x="59" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">' + newCopy.chip + '</text>' +
          '<rect x="84" y="96" width="34" height="24" rx="5" fill="#d1fae5"/><text x="101" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">' + newCopy.chip + '</text>' +
          '<rect x="126" y="96" width="34" height="24" rx="5" fill="#d1fae5"/><text x="143" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">' + newCopy.chip + '</text>' +
          '<rect x="168" y="96" width="34" height="24" rx="5" fill="#d1fae5"/><text x="185" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">' + newCopy.chip + '</text>' +
          '<rect x="210" y="96" width="36" height="24" rx="5" fill="#d1fae5"/><text x="228" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">...</text>' +
          '<text x="144" y="144" text-anchor="middle" font-size="9.8" fill="#059669">' + newCopy.leftSub + '</text>' +
          '<rect x="280" y="54" width="136" height="106" rx="9" fill="#2563eb"/>' +
          '<text x="348" y="98" text-anchor="middle" font-size="22" font-weight="800" fill="#ffffff">' + newCopy.rightNum + '</text>' +
          '<text x="348" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dbeafe">' + newCopy.rightSub1 + '</text>' +
          '<text x="348" y="142" text-anchor="middle" font-size="9.5" fill="#bfdbfe">' + newCopy.rightSub2 + '</text>' +
          '<text x="220" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">' + newCopy.bottom + '</text>' +
        '</svg>';
    }
  }

  window.CaseStudy.bindLangToggle(renderDeskVisual);
  window.CaseStudy.initReveal();
  renderDeskVisual();

  document.getElementById('btnDeskOld').addEventListener('click', function () {
    deskMode = 'old';
    renderDeskVisual();
  });
  document.getElementById('btnDeskNew').addEventListener('click', function () {
    deskMode = 'new';
    renderDeskVisual();
  });
});
