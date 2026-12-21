import { createRouter } from '/shared/routes-core.js?v=1';

export const FAMILY_MODULES = Object.freeze([
  { slug: 'finance', title: 'Family Finance', subtitle: '家庭账本与小小存钱罐', path: '/app_family_suite/finance/', childAllowed: true },
  { slug: 'storage', title: 'Family Storage', subtitle: '家庭日用品库存余量', path: '/app_family_suite/storage/', childAllowed: false },
  { slug: 'weather', title: 'Family Weather', subtitle: '家庭晴雨表与改过销案', path: '/app_family_suite/weather/', childAllowed: true },
  { slug: 'wishlist', title: 'Family Wishlist', subtitle: '想吃想玩想买心愿单', path: '/app_family_suite/wishlist/', childAllowed: true },
  { slug: 'tasks', title: 'Family Tasks', subtitle: '家庭待办与 30 天雷达', path: '/app_family_suite/tasks/', childAllowed: false },
  { slug: 'journal', title: 'Family Journal', subtitle: '全家与孩子成长日志', path: '/app_family_suite/journal/', childAllowed: true },
  { slug: 'health', title: 'Family Health', subtitle: '身高体重、疫苗与就医', path: '/app_family_suite/health/', childAllowed: false },
  { slug: 'vault', title: 'Family Vault', subtitle: '证照、保单与银行卡包', path: '/app_family_suite/vault/', childAllowed: false },
  { slug: 'orbit', title: 'Family Orbit', subtitle: '升学路线与疫苗决策看板', path: '/app_family_suite/orbit/', childAllowed: false },
]);

export const FAMILY_APPS = new Map(FAMILY_MODULES.map((m) => [m.slug, m.path]));

// Legacy route aliases for backward compatibility
FAMILY_APPS.set('family-finance', '/app_family_suite/finance/');
FAMILY_APPS.set('family-storage', '/app_family_suite/storage/');
FAMILY_APPS.set('little-orbit', '/app_family_suite/orbit/');

export const { safeRoute, accessPath, continueTo } = createRouter({
  apps: FAMILY_APPS,
  basePath: '/family/',
  loginPath: '/family/login/',
  recoveryPath: '/family/recovery/',
  settingsPath: '/family/settings/',
});
