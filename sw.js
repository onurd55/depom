var C='donati-v16';
var F=['./','./index.html','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
// Dosyalar tek tek önbelleğe alınır; biri eksik olsa bile kurulum bozulmaz
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('donati-')===0&&x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
// Önce ağdan al (güncel sürüm), internet yoksa önbellekten aç
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'}).then(function(res){
      var cp=res.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return res;
    }).catch(function(){
      return caches.match(e.request).then(function(r){return r||caches.match('./index.html')});
    })
  );
});
