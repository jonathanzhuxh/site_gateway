'use strict';

/**
 * Shared runtime for public bilingual case studies (CRRA, OD/EL, Life OS).
 * Loaded in <head> to apply persisted language before first paint, then exposes shared UI helpers.
 */
(function initCaseStudyRuntime() {
  var LANG_KEY = 'jz-lang';
  var lang = 'en';
  try {
    lang = localStorage.getItem(LANG_KEY) || 'en';
  } catch (_) {}
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

  function getLang() {
    return document.documentElement.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';
  }

  function updateLangButton() {
    var btn = document.getElementById('langToggle');
    if (!btn) return;
    var current = getLang();
    btn.textContent = current === 'zh' ? 'EN' : '中文';
    btn.setAttribute('aria-label', current === 'zh' ? 'Switch to English' : '切换到中文');
  }

  function bindLangToggle(onChange) {
    updateLangButton();
    var btn = document.getElementById('langToggle');
    if (!btn || btn.dataset.langBound === '1') return;
    btn.dataset.langBound = '1';
    btn.addEventListener('click', function () {
      var next = getLang() === 'zh' ? 'en' : 'zh';
      document.documentElement.setAttribute('data-lang', next);
      document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
      try {
        localStorage.setItem(LANG_KEY, next);
      } catch (_) {}
      updateLangButton();
      if (typeof onChange === 'function') onChange(next);
    });
  }

  function initReveal() {
    var targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach(function (el) { obs.observe(el); });
  }

  function initMobileSubnav() {
    var mobileSubnav = document.getElementById('mobileSubnav');
    if (!mobileSubnav || mobileSubnav.dataset.caseStudyInit === '1') return;
    mobileSubnav.dataset.caseStudyInit = '1';

    var subnavPills = Array.from(mobileSubnav.querySelectorAll('.subnav-pill[href^="#"]'));
    var pillById = new Map();
    var spyTargets = [];

    subnavPills.forEach(function (pill) {
      var id = pill.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      if (target) {
        pillById.set(id, pill);
        spyTargets.push(target);
      }
    });

    var currentActiveId = null;
    var spyReady = false;
    var visibleIds = new Set();

    function setActivePill(id, shouldScroll) {
      if (!id || id === currentActiveId) return;
      currentActiveId = id;
      subnavPills.forEach(function (p) {
        var isMatch = p.getAttribute('href') === '#' + id;
        p.classList.toggle('active', isMatch);
        if (isMatch) p.setAttribute('aria-current', 'location');
        else p.removeAttribute('aria-current');
      });
      if (shouldScroll && window.innerWidth <= 820) {
        var el = pillById.get(id);
        if (el) {
          el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
        }
      }
    }

    mobileSubnav.addEventListener('click', function (event) {
      var link = event.target.closest('a.subnav-pill[href^="#"]');
      if (!link) return;
      setActivePill(link.getAttribute('href').slice(1), true);
    });

    if (spyTargets.length && 'IntersectionObserver' in window) {
      var spyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visibleIds.add(entry.target.id);
          else visibleIds.delete(entry.target.id);
        });
        var activeTarget = spyTargets.find(function (el) { return visibleIds.has(el.id); });
        if (activeTarget) {
          setActivePill(activeTarget.id, spyReady);
        } else if (!spyReady && window.scrollY < 120) {
          setActivePill(spyTargets[0].id, false);
        }
        spyReady = true;
      }, { rootMargin: '-140px 0px -45% 0px', threshold: 0 });

      spyTargets.forEach(function (target) { spyObserver.observe(target); });
    }
  }

  window.CaseStudy = {
    getLang: getLang,
    updateLangButton: updateLangButton,
    bindLangToggle: bindLangToggle,
    initReveal: initReveal,
    initMobileSubnav: initMobileSubnav
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileSubnav);
  } else {
    initMobileSubnav();
  }
})();
