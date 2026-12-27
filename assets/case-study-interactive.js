'use strict';

/**
 * Shared interactive engine for case-study deep-dive pages.
 * Driven by declarative window.CASE_STUDY_CONFIG defined in each page's deep-dive-data.js.
 */
(function initInteractiveDeepDive() {
  document.addEventListener('DOMContentLoaded', function () {
    var cfg = window.CASE_STUDY_CONFIG;
    if (!cfg || !window.CaseStudy) return;

    var getLang = window.CaseStudy.getLang;
    var currentScenario = cfg.initialScenario;
    var currentTrace = 'all';
    var currentNode = cfg.initialNode;
    var currentTable = cfg.initialTable;
    var currentStress = 'base';

    function renderCalendars() {
      var beforeEl = document.getElementById('calBefore');
      var afterEl = document.getElementById('calAfter');
      if (!beforeEl || !afterEl) return;
      var bHtml = '';
      var aHtml = '';
      for (var d = 1; d <= 22; d++) {
        bHtml += '<div class="cal-cell idle" title="Day ' + d + ': untouched">' + d + '</div>';
        aHtml += '<div class="cal-cell hygiene" title="Day ' + d + ': ~5 min daily hygiene">5m</div>';
      }
      bHtml += '<div class="cal-divider"></div>';
      aHtml += '<div class="cal-divider"></div>';
      for (var c = 1; c <= 6; c++) {
        bHtml += '<div class="cal-cell panic" title="Close Day ' + c + ': full-day scramble">D' + c + '</div>';
        if (c === 1) {
          aHtml += '<div class="cal-cell close-ok" title="Close Day 1: 30 min automated close">30m</div>';
        } else {
          aHtml += '<div class="cal-cell free" title="Day ' + c + ': freed up">✓</div>';
        }
      }
      beforeEl.innerHTML = bHtml;
      afterEl.innerHTML = aHtml;
    }

    function renderBA() {
      var container = document.getElementById('baContainer');
      if (!container || !cfg.baData) return;
      var lang = getLang();
      var d = cfg.baData[currentScenario];
      container.innerHTML = ['before', 'after'].map(function (side) {
        var s = d[side];
        var items = s.steps[lang].map(function (txt, i) {
          return '<li><span class="ba-step-idx">' + (i + 1) + '</span><span>' + txt + '</span></li>';
        }).join('');
        return (
          '<div class="ba-card ' + side + '">' +
            '<div class="ba-head">' +
              '<span class="ba-pill">' + s.pill[lang] + '</span>' +
              '<span class="ba-time">' + s.time[lang] + '</span>' +
            '</div>' +
            '<ul class="ba-steps">' + items + '</ul>' +
            '<div class="ba-verdict">' + s.verdict[lang] + '</div>' +
          '</div>'
        );
      }).join('');
    }

    function renderInspector() {
      var el = document.getElementById('nodeInspector');
      if (!el || !cfg.nodeData) return;
      var lang = getLang();
      var n = cfg.nodeData[currentNode];
      var plainTitle = cfg.inspectorLabels.plain[lang];
      var deepTitle = cfg.inspectorLabels.deep[lang];

      el.innerHTML =
        '<div class="inspector-kicker">' +
          '<span class="inspector-tag">' + n.tag[lang] + '</span>' +
        '</div>' +
        '<div class="inspector-title">' + n.title[lang] + '</div>' +
        '<div class="layer-card plain">' +
          '<div class="layer-card-label">' + plainTitle + '</div>' +
          '<p>' + n.plain[lang] + '</p>' +
        '</div>' +
        '<div class="layer-card deep">' +
          '<div class="layer-card-label">' + deepTitle + '</div>' +
          '<p>' + n.deep[lang] + '</p>' +
        '</div>' +
        '<div class="code-snippet-label">' + n.snippetLabel[lang] + '</div>' +
        '<div class="code-snippet">' + n.snippet + '</div>';
    }

    function syncNodeSelection() {
      document.querySelectorAll('.svg-node, .mt-card').forEach(function (n) {
        n.classList.toggle('selected', n.dataset.node === currentNode);
      });
    }

    function renderMobileTopo() {
      var container = document.getElementById('mobileTopo');
      if (!container || !cfg.mobileTopoLayers) return;
      var lang = getLang();
      var allowed = cfg.traceNodesMap[currentTrace] || [];
      container.classList.toggle('dim-mode', currentTrace !== 'all');
      container.innerHTML = cfg.mobileTopoLayers.map(function (layer) {
        var cards = layer.items.map(function (item) {
          var inTrace = currentTrace !== 'all' && allowed.indexOf(item.id) !== -1 ? ' in-trace' : '';
          var selected = currentNode === item.id ? ' selected' : '';
          return (
            '<button type="button" class="mt-card ' + item.tone + inTrace + selected + '" data-node="' + item.id + '">' +
              '<span class="mt-card-title">' + item.title[lang] + '</span>' +
              '<span class="mt-card-sub">' + item.sub[lang] + '</span>' +
            '</button>'
          );
        }).join('');
        return (
          '<div class="mt-layer">' +
            '<div class="mt-layer-label">' + layer.label[lang] + '</div>' +
            cards +
          '</div>'
        );
      }).join('');

      container.querySelectorAll('.mt-card').forEach(function (card) {
        card.addEventListener('click', function () {
          currentNode = card.dataset.node;
          syncNodeSelection();
          renderInspector();
          var inspector = document.getElementById('nodeInspector');
          if (inspector && window.innerWidth <= 960) {
            inspector.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      });
    }

    function applyTrace() {
      var stage = document.getElementById('svgStage');
      var mobileTopo = document.getElementById('mobileTopo');
      var banner = document.getElementById('traceBanner');
      if (!stage || !banner || !cfg.traceInfo) return;
      var lang = getLang();
      var info = cfg.traceInfo[currentTrace];

      banner.className = 'trace-banner ' + info.cls;
      banner.textContent = lang === 'zh' ? info.zh : info.en;

      var nodes = stage.querySelectorAll('.svg-node');
      var flows = stage.querySelectorAll('.svg-flow');

      if (currentTrace === 'all') {
        stage.classList.remove('dim-mode');
        nodes.forEach(function (el) { el.classList.remove('in-trace'); });
        flows.forEach(function (el) { el.classList.remove('in-trace', 'animated-flow'); });
        if (mobileTopo) {
          mobileTopo.classList.remove('dim-mode');
          mobileTopo.querySelectorAll('.mt-card').forEach(function (el) { el.classList.remove('in-trace'); });
        }
      } else {
        stage.classList.add('dim-mode');
        var allowed = cfg.traceNodesMap[currentTrace] || [];
        nodes.forEach(function (el) {
          el.classList.toggle('in-trace', allowed.indexOf(el.dataset.node) !== -1);
        });
        flows.forEach(function (el) {
          var match = el.dataset.flow === currentTrace;
          el.classList.toggle('in-trace', match);
          el.classList.toggle('animated-flow', match);
        });
        if (mobileTopo) {
          mobileTopo.classList.add('dim-mode');
          mobileTopo.querySelectorAll('.mt-card').forEach(function (el) {
            el.classList.toggle('in-trace', allowed.indexOf(el.dataset.node) !== -1);
          });
        }
      }
    }

    function renderModelDetail() {
      var detail = document.getElementById('modelDetail');
      if (!detail || !cfg.modelData) return;
      var lang = getLang();
      var m = cfg.modelData[currentTable];

      if (cfg.modelMode === 'snippet') {
        var label = cfg.sampleTitle[lang];
        detail.innerHTML =
          '<div class="md-header">' +
            '<div class="md-title">' + m.name + '</div>' +
            '<span class="md-pill ' + m.cat + '">' + m.badge[lang] + '</span>' +
          '</div>' +
          '<p class="md-desc">' + m.desc[lang] + '</p>' +
          '<div class="md-why">' + m.why[lang] + '</div>' +
          '<div class="code-snippet-label code-snippet-label--flush">' + label + '</div>' +
          '<div class="code-snippet">' + m.snippet + '</div>';
        return;
      }

      var sampleTitle = cfg.sampleTitle[lang];
      var ths = m.cols.map(function (c) {
        var badge = c.tag === 'PK' ? '<span class="pk-tag">PK</span>' : c.tag === 'FK' ? '<span class="fk-tag">FK</span>' : '';
        return '<th>' + c.k + badge + '</th>';
      }).join('');
      var trs = m.rows.map(function (r) {
        return '<tr>' + r.map(function (v) { return '<td>' + v + '</td>'; }).join('') + '</tr>';
      }).join('');
      var pillClass = m.layer || m.cls || '';
      var pillText = (m.badge || m.pill)[lang];

      detail.innerHTML =
        '<div class="md-header">' +
          '<div class="md-title">' + m.name + '</div>' +
          '<span class="md-pill ' + pillClass + '">' + pillText + '</span>' +
        '</div>' +
        '<p class="md-desc">' + m.desc[lang] + '</p>' +
        '<div class="md-why">' + m.why[lang] + '</div>' +
        '<div class="code-snippet-label code-snippet-label--flush">' + sampleTitle + '</div>' +
        '<div class="sample-table-wrap">' +
          '<table class="sample-table">' +
            '<thead><tr>' + ths + '</tr></thead>' +
            '<tbody>' + trs + '</tbody>' +
          '</table>' +
        '</div>';
    }

    function applyStress() {
      if (!cfg.stressData) return;
      var lang = getLang();
      var s = cfg.stressData[currentStress];
      var callout = document.getElementById('stressCallout');
      if (callout) {
        if (currentStress === 'base') {
          callout.classList.remove('visible');
        } else {
          callout.textContent = s.text[lang];
          callout.classList.add('visible');
        }
      }
      document.querySelectorAll('#tablePicker .tbl-btn').forEach(function (btn) {
        var id = btn.dataset.table;
        btn.classList.toggle('highlight-impact', s.impact.indexOf(id) !== -1);
        btn.classList.toggle('highlight-safe', s.safe.indexOf(id) !== -1);
      });
    }

    function initSteps() {
      if (!cfg.stepSelector) return;
      var steps = document.querySelectorAll(cfg.stepSelector);
      if (!steps.length) return;

      function toggleStep(el) {
        var isOpen = el.classList.contains('open');
        steps.forEach(function (s) {
          s.classList.remove('open');
          s.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          el.classList.add('open');
          el.setAttribute('aria-expanded', 'true');
        }
      }

      steps.forEach(function (step) {
        step.setAttribute('role', 'button');
        step.setAttribute('tabindex', '0');
        step.setAttribute('aria-expanded', step.classList.contains('open') ? 'true' : 'false');
        step.addEventListener('click', function () {
          toggleStep(step);
        });
        step.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggleStep(step);
          }
        });
      });
    }

    function renderAllDynamic() {
      renderBA();
      renderMobileTopo();
      renderInspector();
      applyTrace();
      renderModelDetail();
      applyStress();
    }

    renderCalendars();
    initSteps();
    window.CaseStudy.bindLangToggle(renderAllDynamic);

    document.querySelectorAll('#baTabs .tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#baTabs .tab-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        currentScenario = btn.dataset.scenario;
        renderBA();
      });
    });

    document.querySelectorAll('#traceBtns .trace-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#traceBtns .trace-btn').forEach(function (b) {
          Array.from(b.classList).forEach(function (cls) {
            if (cls.indexOf('active-') === 0) b.classList.remove(cls);
          });
        });
        currentTrace = btn.dataset.trace;
        btn.classList.add('active-' + currentTrace);
        if (cfg.traceDefaultNode && cfg.traceDefaultNode[currentTrace]) {
          currentNode = cfg.traceDefaultNode[currentTrace];
        }
        syncNodeSelection();
        applyTrace();
        renderInspector();
      });
    });

    document.querySelectorAll('.svg-node').forEach(function (node) {
      var selectNode = function () {
        currentNode = node.dataset.node;
        syncNodeSelection();
        renderInspector();
      };
      node.setAttribute('role', 'button');
      node.setAttribute('tabindex', '0');
      node.addEventListener('click', selectNode);
      node.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectNode();
        }
      });
    });

    document.querySelectorAll('#tablePicker .tbl-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#tablePicker .tbl-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        currentTable = btn.dataset.table;
        renderModelDetail();
      });
    });

    if (cfg.stressData) {
      document.querySelectorAll('#stressBtns .stress-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          document.querySelectorAll('#stressBtns .stress-btn').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          currentStress = btn.dataset.stress;
          var focus = cfg.stressData[currentStress].focus;
          if (focus) {
            currentTable = focus;
            document.querySelectorAll('#tablePicker .tbl-btn').forEach(function (b) {
              b.classList.toggle('active', b.dataset.table === focus);
            });
            renderModelDetail();
          }
          applyStress();
        });
      });
    }

    document.querySelectorAll('#insightTabs .tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.dataset.pane;
        document.querySelectorAll('#insightTabs .tab-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        document.querySelectorAll('#insightShell .insight-pane').forEach(function (p) {
          p.classList.toggle('active', p.dataset.pane === target);
        });
      });
    });

    renderAllDynamic();
  });
})();
