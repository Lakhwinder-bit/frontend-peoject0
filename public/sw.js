const CACHE_NAME = "kapoor-travel-v1";

self.addEventListener("install", (event) => {
  console.log("PWA Service Worker Installing");

  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  console.log("PWA Service Worker Activated");

  event.waitUntil(self.clients.claim());
});