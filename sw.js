// Islam Noor Academy service worker: lets the installed app open without a connection.
// Online, the newest files are always used. The saved copies are only a fallback.
// Edits to index.html and data/*.js appear without changing anything here.
// Raise VERSION when you add or remove a file in SHELL.
const VERSION = "v2";
const PREFIX = "ina-shell-"; // other sites on the same github.io address keep their own caches
const CACHE = PREFIX + VERSION;
const SHELL = ["./", "index.html", "manifest.json", "data/lessons.js", "data/quizzes.js", "data/azkar.js", "data/community.js",
  "icons/icon-192.png", "icons/apple-touch-icon.png"];
const SHELL_URLS = new Set(SHELL.map((path) => new URL(path, self.registration.scope).href));
const WAIT_MS = 5000; // on a very slow connection, use the saved copy after this long

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE)
    .then((cache) => cache.addAll(SHELL.map((path) => new Request(path, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then((names) => Promise.all(names.filter((n) => n.startsWith(PREFIX) && n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const { request } = event, url = new URL(request.url);
  // Only the app's own files are handled. Supabase, fonts, YouTube, APIs and every other request go straight to the network.
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const isPage = request.mode === "navigate", plain = url.origin + url.pathname;
  if (!SHELL_URLS.has(plain)) return;

  // Addresses with a query, such as sign-in links, are never saved.
  const fresh = fetch(request, { cache: "no-cache" }).then(async (response) => {
    if (response.ok && !url.search) await caches.open(CACHE).then((cache) => cache.put(plain, response.clone())).catch(() => {});
    return response;
  });
  const saved = () => caches.open(CACHE).then(async (cache) => (await cache.match(plain)) || (isPage ? cache.match(new URL("./", self.registration.scope).href) : undefined));

  event.waitUntil(fresh.catch(() => {}));
  event.respondWith((async () => {
    const slow = new Promise((resolve) => setTimeout(resolve, WAIT_MS));
    const first = await Promise.race([fresh.catch(() => null), slow]);
    if (first && (first.ok || first.type === "opaqueredirect")) return first;
    return (await saved()) || first || fresh;
  })());
});
