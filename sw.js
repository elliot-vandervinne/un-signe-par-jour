// sw.js : tourne en arrière-plan, à part de la page
const RESERVE = "signe-v7";
const FICHIERS = ["./", "js/app.js", "icons/icone-192.png", "icons/icone-512.png", "manifest.webmanifest", "css/style.css", "fonts/fira-code.woff2"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(RESERVE).then((cache) => cache.addAll(FICHIERS.map((fichier) => new Request(fichier, { cache: "reload" }))))  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.delete("signe-v3"));
  event.waitUntil(caches.delete("signe-v4"));
  event.waitUntil(caches.delete("signe-v5"));
  event.waitUntil(caches.delete("signe-v6"));
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
const adresse = event.request.url;
const aGarder = adresse.includes("api/carnet.php") || adresse.includes(  "https://opensheet.elk.sh/1Sq59GOMNevGhye0TBewLwvP-P3LQoI5QBkAu-P_yBM0/signe") || adresse.includes("https://fr.wikipedia.org/api/rest_v1/page/summary/");

if (event.request.method === "GET" && aGarder) {  event.respondWith(
    fetch(event.request)
      .then((reponse) => {
        if (reponse.ok) {
          const copie = reponse.clone();
          caches.open(RESERVE).then((cache) => cache.put(event.request, copie));
        }
        if (reponse.ok) {
          return reponse;
        }
        return caches.match(event.request).then((gardee) => gardee || reponse);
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

