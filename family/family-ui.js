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

export function renderSuiteShellHeader(container, { title, displayName = '', homeHref = '/family/' }) {
  if (!container) return;
  container.className = 'project-shell-bar';
  container.innerHTML = `
    <div class="project-shell-identity">
      <a class="project-shell-home project-shell-action" href="${escapeHtml(homeHref)}" title="返回 Family Space" aria-label="返回 Family Space">
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/>
          <path d="M9 21v-7h6v7"/>
        </svg>
      </a>
      <h1 class="project-shell-title"><b>${escapeHtml(title)}</b></h1>
    </div>
    <div class="project-shell-tools">
      ${displayName ? `<span class="project-shell-member">${escapeHtml(displayName)}</span>` : ''}
    </div>
  `;
}

export function renderSettingsTab(container, { moduleName, syncText = '就绪', onSync = null, onLock = null }) {
  if (!container) return;
  container.innerHTML = `
    <div class="fam-list">
      <div class="fam-row-card">
        <div class="fam-row-main">
          <div class="fam-row-title">数据同步（${escapeHtml(moduleName)}）</div>
          <div class="fam-row-meta"><span>状态：</span><span id="settings-sync-status" class="fam-badge fam-badge-accent">${escapeHtml(syncText)}</span></div>
        </div>
        <div class="fam-row-actions">
          ${onSync ? '<button id="settings-sync-btn" class="fam-btn fam-btn-primary fam-btn-sm" type="button">立即同步</button>' : ''}
        </div>
      </div>
      <div class="fam-row-card">
        <div class="fam-row-main">
          <div class="fam-row-title">账户与会话</div>
          <div class="fam-row-meta"><span>管理成员密码、通行密钥与回写令牌，或立即锁定当前设备</span></div>
        </div>
        <div class="fam-row-actions">
          <a class="fam-btn fam-btn-sm" href="/family/settings/">用户管理</a>
          ${onLock ? '<button id="settings-lock-btn" class="fam-btn fam-btn-danger fam-btn-sm" type="button">锁定</button>' : ''}
        </div>
      </div>
    </div>
  `;
  if (onSync) container.querySelector('#settings-sync-btn')?.addEventListener('click', onSync);
  if (onLock) container.querySelector('#settings-lock-btn')?.addEventListener('click', onLock);
}
