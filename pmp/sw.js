// Service worker mínimo de PMP: permite mostrar avisos en Android y abrir la app al tocarlos.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const c = cs.find(c => c.url.includes('/pmp/'));
    if (c) return c.focus();
    return self.clients.openWindow('/pmp/');
  })());
});
