'use strict';

importScripts('/shared/sw-core.js?v=1');

self.initShellServiceWorker({
  cacheName: 'family-hub-shell-v12',
  cachePrefix: 'family-hub-shell-',
  allowPrefixes: ['/family/', '/shared/', '/app_family_suite/'],
  denyFamilyPrefix: false,
  immutablePrefixes: ['/family/vendor/'],
  fallbackToRoot: false,
  shellUrls: [
    './',
    './index.html',
    './style.css',
    './family-shell.css',
    './family-ui.css',
    './family-ui.js',
    './app.js',
    './routes.js',
    './vault.js',
    './session.js',
    './vault-store.js',
    './write-token.js',
    './family-db.js',
    './family-export.js',
    './vendor/sql-wasm.js',
    './vendor/sql-wasm.wasm',
    './manifest.webmanifest',
    './assets/family-icon.svg',
  ],
});
