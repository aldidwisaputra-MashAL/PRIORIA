/* Only notification delivery/click handling; no cache or background scheduler. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil((async()=>{
  const url=new URL('./?view=notifications',self.registration.scope).href;
  const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  const existing=clients.find(c=>c.url.startsWith(self.registration.scope));
  if(existing){await existing.navigate(url);return existing.focus()}
  return self.clients.openWindow(url);
 })());
});
