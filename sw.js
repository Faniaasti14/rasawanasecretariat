
const CACHE_NAME = "rasawana-secretariat-v3";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/logo.png",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-192-maskable.png",
  "./icons/icon-512-maskable.png"
];

/* INSTALL */

self.addEventListener("install", (event) => {

  event.waitUntil(

    caches.open(CACHE_NAME)

      .then((cache) => {

        const requests = APP_SHELL.map(
          (url) => new Request(url, {
            cache: "reload"
          })
        );

        return cache.addAll(requests);

      })

      .then(() => self.skipWaiting())

  );

});

/* ACTIVATE */

self.addEventListener("activate", (event) => {

  event.waitUntil(

    caches.keys()

      .then((keys) => Promise.all(

        keys

          .filter((key) =>
            key.startsWith("rasawana-secretariat-") &&
            key !== CACHE_NAME
          )

          .map((key) => caches.delete(key))

      ))

      .then(() => self.clients.claim())

  );

});

/* FETCH - NETWORK FIRST */

self.addEventListener("fetch", (event) => {

  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith(

    (async () => {

      const cache = await caches.open(CACHE_NAME);

      try {

        const response = await fetch(request);

        if (response.ok) {

          await cache.put(
            request,
            response.clone()
          );

        }

        return response;

      } catch (error) {

        const cached = await cache.match(
          request,
          { ignoreSearch: true }
        );

        if (cached) {
          return cached;
        }

        if (request.mode === "navigate") {

          const fallback =
            await cache.match("./index.html");

          if (fallback) {
            return fallback;
          }

        }

        return new Response(
          "Tidak ada koneksi internet.",
          { status: 503 }
        );

      }

    })()

  );

});
