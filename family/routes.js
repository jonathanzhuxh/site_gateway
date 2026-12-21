import { createRouter } from '/shared/routes-core.js?v=1';

export const FAMILY_MODULES = Object.freeze([
  { slug: 'vault', title: 'Vault', subtitle: '证件与银行卡管理', path: '/app_family_suite/vault/', childAllowed: false },
  { slug: 'finance', title: 'Finance', subtitle: '家庭账本与小小存钱罐', path: '/app_family_suite/finance/', childAllowed: true },
  { slug: 'storage', title: 'Storage', subtitle: '家庭日用品库存余量', path: '/app_family_suite/storage/', childAllowed: false },
  { slug: 'weather', title: 'Weather', subtitle: '家庭晴雨表与改过销案', path: '/app_family_suite/weather/', childAllowed: true },
  { slug: 'tasks', title: 'Tasks', subtitle: '家庭待办与库存、证件、疫苗联动', path: '/app_family_suite/tasks/', childAllowed: false },
  { slug: 'wishlist', title: 'Wishlist', subtitle: '想吃想玩想买心愿单', path: '/app_family_suite/wishlist/', childAllowed: true },
  { slug: 'journal', title: 'Journal', subtitle: '家庭生活与成长日志', path: '/app_family_suite/journal/', childAllowed: true },
  { slug: 'health', title: 'Health', subtitle: '身高体重、疫苗接种与就医记录', path: '/app_family_suite/health/', childAllowed: false },
  { slug: 'orbit', title: 'Orbit', subtitle: '上海 · 新加坡双城备份预案', path: '/app_family_suite/orbit/', childAllowed: false },
]);

export const FAMILY_SYSTEM_CARDS = Object.freeze([
  { slug: 'account', title: '账号管理', subtitle: '修改登录密码与家庭成员账号', path: '/family/settings/?tab=account', childAllowed: true },
  { slug: 'security', title: '安全设置', subtitle: '通行密钥、加密档案与设备锁定', path: '/family/settings/?tab=security', childAllowed: true },
  { slug: 'sync', title: '数据同步', subtitle: '回写令牌、同步缓存与全量备份导出', path: '/family/settings/?tab=sync', childAllowed: false },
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
