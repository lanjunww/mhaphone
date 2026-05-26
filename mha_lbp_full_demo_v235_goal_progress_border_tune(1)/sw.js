// Minimal service worker for PWA install + offline shell
const CACHE = 'mha-plan-v150-mobile-app';
const ASSETS = [
  './',
  './questionnaire2.html',
  './privacy-notice.html',
  './risk-insights.html',
  './assets/dash-questionnaire-koala.png',
  './assets/dash-reminder-koala.png',
  './assets/welcome-koala.png',
  './assets/mobile-app-nav.js',
  './profile.html',
  './get-involved.html',
  './weekly-plan.html',
  './dashboard.html',
  './assets/mha.css',
  './assets/mha-chrome.js',
  './assets/mha-logo.png',
  './assets/mobile-bg.png',
  './manifest.webmanifest'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS).catch(()=>{})));
  self.skipWaiting();
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('./questionnaire2.html'))));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow('./questionnaire2.html');
  }));
});
