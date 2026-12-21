/**
 * Shared lightweight UI helpers for /family/ & app_family_suite.
 * Zero external dependencies, safe escaping, accessible toast/dialog utilities,
 * suite header renderer, and per-user module ordering persistence.
 */

export function el(id) {
  return document.getElementById(id);
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function todayIso(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function nowTimeHm(date = new Date()) {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

export function daysUntil(isoDate) {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}/.test(String(isoDate))) return null;
  const target = new Date(`${String(isoDate).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - now.getTime()) / 86400000);
}

export function formatMoney(amount, currency = 'SGD', decimals = 2) {
  const n = Number(amount || 0);
  const abs = Math.abs(n).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  const sign = n < 0 ? '-' : '';
  return currency ? `${sign}${currency} ${abs}` : `${sign}${abs}`;
}

export function createToastController(elementId = 'toast') {
  let timer = null;
  return function showToast(message, isError = false, durationMs = 2800) {
    const node = typeof elementId === 'string' ? document.getElementById(elementId) : elementId;
    if (!node) return;
    node.textContent = String(message ?? '');
    node.classList.toggle('is-error', Boolean(isError));
    node.classList.toggle('error', Boolean(isError));
    node.classList.remove('hidden', 'fam-hidden');
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      node.classList.add('hidden', 'fam-hidden');
    }, durationMs);
  };
}

export function openDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

export function closeDialog(dialog) {
  if (!dialog) return;
  if (typeof dialog.close === 'function' && dialog.open) {
    dialog.close();
  } else {
    dialog.removeAttribute('open');
  }
}

const ORDER_KEY_PREFIX = 'family-module-order-v1:';

export function loadModuleOrder(member, modules) {
  const fallback = modules.map((m) => m.slug);
  try {
    const raw = JSON.parse(localStorage.getItem(`${ORDER_KEY_PREFIX}${member}`) || '[]');
    if (!Array.isArray(raw)) return fallback;
    const valid = raw.filter((s) => fallback.includes(s));
    for (const s of fallback) {
      if (!valid.includes(s)) valid.push(s);
    }
    return valid;
  } catch {
    return fallback;
  }
}

export function saveModuleOrder(member, order) {
  try {
    localStorage.setItem(`${ORDER_KEY_PREFIX}${member}`, JSON.stringify(order));
    return true;
  } catch {
    return false;
  }
}

export function renderSuiteShellHeader(container, { title, accentText = '', displayName = '', onSync = null, onLock = null, homeHref = '/family/' }) {
  if (!container) return;
  container.className = 'project-shell-bar';
  container.innerHTML = `
    <div class="project-shell-identity">
      <a class="project-shell-home project-shell-action" href="${escapeHtml(homeHref)}" title="返回 Family Space" aria-label="返回 Family Space">←</a>
      <h1 class="project-shell-title">${escapeHtml(title)}${accentText ? ` <b>${escapeHtml(accentText)}</b>` : ''}</h1>
      ${displayName ? `<span class="project-shell-member">${escapeHtml(displayName)}</span>` : ''}
    </div>
    <div class="project-shell-tools">
      <span id="suite-sync-status" class="fam-badge">就绪</span>
      ${onSync ? '<button id="suite-sync-btn" class="project-shell-action" type="button">同步</button>' : ''}
      ${onLock ? '<button id="suite-lock-btn" class="project-shell-action" type="button">锁定</button>' : ''}
    </div>
  `;
  if (onSync) container.querySelector('#suite-sync-btn')?.addEventListener('click', onSync);
  if (onLock) container.querySelector('#suite-lock-btn')?.addEventListener('click', onLock);
}
