/* 小岛 · 离线缓存（预缓存 shell；运行时 cache-first + 后台更新） */
var VER = "xd-island-v13";
var SHELL = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png",
             "./icon-maskable-192.png", "./icon-maskable-512.png", "./apple-touch-icon.png"];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(VER).then(function(c){ return c.addAll(SHELL) })
    .then(function(){ return self.skipWaiting() }).catch(function(){}));
});

self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== VER })
      .map(function(k){ return caches.delete(k) }));
  }).then(function(){ return self.clients.claim() }).then(function(){
    // 通知已打开的页面：新版本已就绪（配合页面里的 controllerchange 自动刷新）
    return self.clients.matchAll({includeUncontrolled:true}).then(function(cs){
      cs.forEach(function(c){ try{ c.postMessage({type:"SW_UPDATED",ver:VER}) }catch(err){} });
    });
  }));
});

self.addEventListener("fetch", function(e){
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;          /* API 请求直连，不缓存 */

  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then(function(res){
        var cp = res.clone();
        caches.open(VER).then(function(c){ c.put("./index.html", cp) }).catch(function(){});
        return res;
      }).catch(function(){ return caches.match("./index.html") })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function(hit){
      if (hit) return hit;
      return fetch(req).then(function(res){
        var cp = res.clone();
        caches.open(VER).then(function(c){ c.put(req, cp) }).catch(function(){});
        return res;
      });
    }).catch(function(){ return Response.error() })
  );
});
