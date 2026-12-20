// sw.js : tourne en arrière-plan, à part de la page
self.addEventListener("install", () => {
  console.log("Service worker installé");
  self.skipWaiting(); // remplace l'ancienne version sans attendre
});

self.addEventListener("activate", () => {
  console.log("Service worker actif");
});