// نسخة التجربة: عامل خدمة فارغ حتى ما تختلط صفحة التجربة بنسخة المختبر المحفوظة بالتلفون
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
