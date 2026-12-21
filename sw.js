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
  if (event.request.method === "GET" && event.request.url.includes("api/carnet.php")) {
  event.respondWith(
    fetch(event.request)
      .then((reponse) => {
        if (reponse.ok) {
          const copie = reponse.clone();
          caches.open(RESERVE).then((cache) => cache.put(event.request, copie));
        }
        return reponse;
      })
      .catch(() => caches.match(event.request))
  );
  return;
}
  event.respondWith(
    caches.match(event.request).then((trouve) => {
      if (!trouve) {
        console.log("Fichier non trouvé dans le cache :", event.request.url);
      }
      return trouve || fetch(event.request);
    })
  );
});

