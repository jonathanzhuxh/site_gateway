import { isChildMember, memberDisplayName, unlockWithContentKey } from './vault.js?v=1';
import { accessPath, FAMILY_APPS, FAMILY_MODULES, safeRoute } from './routes.js?v=1';
import { clearSession, readSession } from './session.js?v=2';
import { fingerprint as archiveFingerprint, readLocalVault, readPublishedVault, saveLocalVault } from './vault-store.js?v=1';
import { escapeHtml, loadModuleOrder, saveModuleOrder } from './family-ui.js?v=1';

const el = (id) => document.getElementById(id);
let vault = null;
let publishedVault = null;
let vaultBase = null;
let checkingPublication = false;
let session = null;
let expiryTimer = null;
let ready = false;
let generation = 0;
let reordering = false;
let overviewStats = null;

function legacyRoute() {
  return safeRoute(location.hash.slice(1));
}

function hasLocalChanges() {
  return Boolean(vault && archiveFingerprint(vault) !== vaultBase);
}

function getVisibleModules() {
  if (!session) return [];
  const child = isChildMember(session.member);
  const allowed = child ? FAMILY_MODULES.filter((m) => m.childAllowed) : [...FAMILY_MODULES];
  const order = loadModuleOrder(session.member, allowed);
  const bySlug = new Map(allowed.map((m) => [m.slug, m]));
  return order.map((s) => bySlug.get(s)).filter(Boolean);
}

function renderOverview() {
  const wrap = el('overview-kpis');
  if (!wrap || !session) return;
  const child = isChildMember(session.member);
  const cards = child
    ? [
        { label: '我的晴天星星', value: overviewStats?.childStars ?? '—', sub: 'Family Weather' },
        { label: '我的待实现心愿', value: overviewStats?.childWishes ?? '—', sub: 'Family Wishlist' },
        { label: '小小存钱罐余额', value: overviewStats?.childBalance ?? '—', sub: 'Family Finance' },
      ]
    : [
        { label: '30 天到期雷达', value: overviewStats?.radarCount ?? '—', sub: 'Tasks · Vault · Health · Finance' },
        { label: '本周晴雨记录', value: overviewStats?.weatherSummary ?? '—', sub: 'Family Weather' },
        { label: '待拔草心愿', value: overviewStats?.openWishes ?? '—', sub: 'Family Wishlist' },
        { label: '待办任务', value: overviewStats?.openTasks ?? '—', sub: 'Family Tasks' },
      ];
  wrap.innerHTML = cards
    .map(
      (c) => `
      <div class="fam-kpi-card">
        <div class="fam-kpi-label">${escapeHtml(c.label)}</div>
        <div class="fam-kpi-value">${escapeHtml(c.value)}</div>
        <div class="fam-kpi-sub">${escapeHtml(c.sub)}</div>
      </div>`,
    )
    .join('');
}

function moveModule(slug, delta) {
  if (!session) return;
  const list = getVisibleModules().map((m) => m.slug);
  const idx = list.indexOf(slug);
  const next = idx + delta;
  if (idx < 0 || next < 0 || next >= list.length) return;
  [list[idx], list[next]] = [list[next], list[idx]];
  saveModuleOrder(session.member, list);
  renderModules();
}

function renderModules() {
  const grid = el('module-grid');
  if (!grid || !session) return;
  const modules = getVisibleModules();
  const child = isChildMember(session.member);

  grid.innerHTML = modules
    .map((m, idx) => {
      const subtitle = child && m.slug === 'finance' ? '我的小小存钱罐' : m.subtitle;
      const reorderControls = reordering
        ? `<div class="fam-reorder-bar">
             <button class="fam-btn fam-btn-sm" type="button" data-move="-1" data-slug="${m.slug}" ${idx === 0 ? 'disabled' : ''}>← 前移</button>
             <button class="fam-btn fam-btn-sm" type="button" data-move="1" data-slug="${m.slug}" ${idx === modules.length - 1 ? 'disabled' : ''}>后移 →</button>
           </div>`
        : '';
      return `
        <div class="proj-card fam-module-card ${reordering ? 'is-reordering' : ''}">
          <a href="${escapeHtml(m.path)}" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;flex:1;">
            <div class="proj-body">
              <h3 class="proj-title">${escapeHtml(m.title)}</h3>
              <p class="proj-desc">${escapeHtml(subtitle)}</p>
            </div>
            <div class="proj-footer"><span class="proj-fullname">打开 ${escapeHtml(m.title)}</span><span class="proj-arrow" aria-hidden="true">→</span></div>
          </a>
          ${reorderControls}
        </div>`;
    })
    .join('');

  if (reordering) {
    grid.querySelectorAll('button[data-move]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        moveModule(btn.dataset.slug, Number(btn.dataset.move));
      });
    });
  }
  const toggleBtn = el('toggle-reorder');
  if (toggleBtn) toggleBtn.textContent = reordering ? '完成排序' : '调整顺序';
}

function render() {
  const unlocked = Boolean(session);
  el('space-loading').hidden = unlocked;
  el('space-header').hidden = !unlocked;
  el('space-footer').hidden = !unlocked;
  el('family-nav').hidden = !unlocked;
  el('dashboard').hidden = !unlocked;
  el('pending-changes').hidden = !unlocked || !hasLocalChanges();
  if (unlocked) {
    const displayName = memberDisplayName(session.contents, session.member);
    if (el('member-badge')) {
      el('member-badge').textContent = `当前成员：${displayName}`;
    }
    renderOverview();
    renderModules();
  }
}

function conceal() {
  clearTimeout(expiryTimer);
  generation += 1;
  session?.rawKey.fill(0);
  session = null;
  render();
}

function lock() {
  clearSession();
  conceal();
  location.replace(accessPath(''));
}

async function checkPublication() {
  if (!ready || checkingPublication || document.hidden) return;
  checkingPublication = true;
  try {
    const latest = await readPublishedVault();
    if (!latest) return;
    const fp = archiveFingerprint(latest);
    if (fp === archiveFingerprint(publishedVault)) return;
    publishedVault = latest;
    if (fp === archiveFingerprint(vault)) {
      vaultBase = fp;
      saveLocalVault(vault, vaultBase);
      render();
    }
  } catch {
    // Keep current state until next check succeeds.
  } finally {
    checkingPublication = false;
  }
}

async function init() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/family/sw.js', { scope: '/' }).catch(() => {});
  }
  const route = legacyRoute();
  if (route === 'settings') {
    location.replace('/family/settings/');
    return;
  }
  const saved = await readSession();
  if (!saved) {
    location.replace(accessPath(route));
    return;
  }
  if (FAMILY_APPS.has(route)) {
    saved.rawKey.fill(0);
    location.replace(FAMILY_APPS.get(route));
    return;
  }
  const local = readLocalVault();
  try {
    publishedVault = await readPublishedVault();
    ready = true;
    vaultBase = archiveFingerprint(publishedVault);
    vault = local && local.base === vaultBase ? local.vault : publishedVault;
  } catch {
    vault = local?.vault ?? null;
    vaultBase = local?.base ?? null;
  }
  const started = generation;
  try {
    if (!vault) throw new Error('Missing family vault');
    const opened = await unlockWithContentKey(vault, saved.rawKey, saved.member);
    if (started !== generation) {
      opened.rawKey.fill(0);
      return;
    }
    session = opened;
    const remaining = Math.max(0, saved.expires - Date.now());
    if (remaining < 2147483647) {
      expiryTimer = setTimeout(lock, remaining);
    }
    render();
  } catch {
    saved.rawKey.fill(0);
    clearSession();
    location.replace(accessPath(''));
  }
}

el('lock')?.addEventListener('click', lock);
el('toggle-reorder')?.addEventListener('click', () => {
  reordering = !reordering;
  renderModules();
});
window.addEventListener('hashchange', () => {
  const route = legacyRoute();
  if (route === 'settings') location.replace('/family/settings/');
  else if (FAMILY_APPS.has(route)) location.replace(FAMILY_APPS.get(route));
});
window.addEventListener('pagehide', conceal);
window.addEventListener('pageshow', (event) => {
  if (event.persisted && !session) location.reload();
});
window.addEventListener('focus', checkPublication);
document.addEventListener('visibilitychange', checkPublication);

init();
