// sw.js : tourne en arrière-plan, à part de la page
const RESERVE = "signe-v1";
const FICHIERS = ["./", "js/app.js", "icons/icone-192.png", "icons/icone-512.png", "manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(RESERVE).then((cache) => cache.addAll(FICHIERS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", () => {
  console.log("Service worker actif");
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});