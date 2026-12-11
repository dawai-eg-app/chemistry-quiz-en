/* Offline cache for the English chemistry app.
   All the dawai-eg-app sites share one origin, so the cache is named with the
   chem-en- prefix and cleanup only touches that prefix: a chemistry update
   must never delete the biology, physics, medicine or Quran caches.
   Files are cached one by one so a single missing file cannot stop the update. */
var P="chem-en-";
var C=P+"v4-offline";
var F=["./","./index.html","./manifest.webmanifest","./icon.svg","./icon-atom-192.png","./icon-atom-512.png","./essay-mode-en.js","./essen.js","./img3-en.js","./q1-en.js","./q2-en.js","./q3-en.js","./q4-en.js","./q4b-en.js","./q5-en.js","./q5b-en.js"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return Promise.all(F.map(function(u){
      return fetch(new Request(u,{cache:"reload"})).then(function(r){
        if(r&&r.ok){return c.put(u,r)}
      }).catch(function(){});
    }));
  }).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(x){return x!==C&&x.indexOf(P)===0}).map(function(x){return caches.delete(x)}));
  }).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  var u=new URL(e.request.url);
  if(u.origin!==location.origin)return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(m){
    var net=fetch(e.request).then(function(r){
      if(r&&r.status===200){var c2=r.clone();caches.open(C).then(function(c){c.put(e.request,c2)})}
      return r;
    }).catch(function(){return null});
    if(m){e.waitUntil(net);return m}
    return net.then(function(r){return r||caches.match("./index.html")});
  }));
});
