/// <reference lib="webworker" />
import { clientsClaim } from 'workbox-core';
import { ExpirationPlugin } from 'workbox-expiration';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { precacheAndRoute, cleanupOutdatedCaches, matchPrecache } from 'workbox-precaching';
import { registerRoute, setCatchHandler } from 'workbox-routing';
import { CacheFirst, NetworkFirst } from 'workbox-strategies';

declare const self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<{ url: string; revision: string | null }>;
};

const SHELL_CACHE = 'wird-offline-shell-v2';
const IMAGES_CACHE = 'wird-images-v4';
const FONTS_CACHE = 'wird-fonts-v2';
const CODE_CACHE = 'wird-code-v2';
const PAGES_CACHE = 'wird-pages-v2';
const GOOGLE_FONTS_CACHE = 'wird-arabic-fonts-v1';

const ACTIVE_MANUAL_CACHES = new Set([
  SHELL_CACHE,
  IMAGES_CACHE,
  FONTS_CACHE,
  CODE_CACHE,
  PAGES_CACHE,
  GOOGLE_FONTS_CACHE,
]);

const OFFLINE_SHELL_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
];

const OFFLINE_IMAGE_URLS = [
  '/icon.svg',
  '/logo.png',
  '/wird-logo-cropped.png',
  '/apple-touch-icon.png',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/assets/aistudio/Bold_WIRD_and_____Logo_f0f44247.webp',
  '/assets/aistudio/WIRD_Bubble_Lettering_Logo_11a87a7e.webp',
  '/assets/aistudio/WIRD______Pastel_Logo_4d410fb2.webp',
  '/assets/aistudio/Watercolor_Sunlit_Meadow_60f19dd1.png',
  '/assets/aistudio/Moonlit_Meadow_with_Charcoal_Border_45d34aa6.png',
];

const OFFLINE_FONT_URLS = [
  '/fonts/thmanyah/thmanyah-serif-display-Regular.woff2',
  '/fonts/thmanyah/thmanyah-serif-display-Medium.woff2',
  '/fonts/thmanyah/thmanyah-serif-display-Bold.woff2',
  '/fonts/thmanyah/thmanyah-serif-text-Regular.woff2',
  '/fonts/thmanyah/thmanyah-serif-text-Medium.woff2',
  '/fonts/thmanyah/thmanyah-serif-text-Bold.woff2',
  '/fonts/thmanyah/thmanyah-sans-Regular.woff2',
  '/fonts/thmanyah/thmanyah-sans-Medium.woff2',
  '/fonts/thmanyah/thmanyah-sans-Bold.woff2',
];

async function cacheUrls(cacheName: string, urls: string[], skipIfCached = true): Promise<void> {
  const cache = await caches.open(cacheName);
  await Promise.allSettled(
    urls.map(async (rawUrl) => {
      try {
        const parsed = new URL(rawUrl, self.location.origin);
        if (parsed.origin !== self.location.origin) return;
        if (parsed.pathname.startsWith('/api/') || parsed.pathname.startsWith('/@vite/client')) return;

        if (skipIfCached) {
          const existing = await cache.match(parsed.href);
          if (existing) return;
        }

        const res = await fetch(parsed.href, { cache: skipIfCached ? 'default' : 'no-cache' });
        if (res.ok) {
          await cache.put(parsed.href, res);
        }
      } catch {
        // Ignore single fetch failure when offline
      }
    })
  );
}

async function warmOfflineShellCache(extraUrls: string[] = []): Promise<void> {
  await Promise.allSettled([
    cacheUrls(SHELL_CACHE, OFFLINE_SHELL_URLS, false),
    cacheUrls(IMAGES_CACHE, OFFLINE_IMAGE_URLS, true),
    cacheUrls(FONTS_CACHE, OFFLINE_FONT_URLS, true),
    extraUrls.length > 0 ? cacheUrls(CODE_CACHE, extraUrls.slice(0, 150), true) : Promise.resolve(),
  ]);
}

async function resolveOfflineHtml(): Promise<Response> {
  const precached =
    (await matchPrecache('/index.html')) ||
    (await matchPrecache('index.html'));
  if (precached) return precached;

  const cachedIndex =
    (await caches.match('/index.html', { ignoreSearch: true })) ||
    (await caches.match('/', { ignoreSearch: true }));
  if (cachedIndex) return cachedIndex;

  return new Response(
    '<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>وِرد — وضع عدم الاتصال</title><body style="font-family:-apple-system,sans-serif;text-align:center;padding:3rem 1.5rem;margin:0;background:#fff;color:#000"><h1>وِرد</h1><p>يرجى فتح التطبيق مرة واحدة أثناء الاتصال بالإنترنت لحفظ الأذكار للعمل بدون نت.</p><button onclick="location.reload()" style="margin-top:1rem;padding:0.75rem 1.5rem;border:0;border-radius:999px;background:#000;color:#fff;font-size:14px">إعادة المحاولة</button></body></html>',
    { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

self.addEventListener('install', (event: ExtendableEvent) => {
  self.skipWaiting();
  event.waitUntil(warmOfflineShellCache());
});

self.addEventListener('activate', (event: ExtendableEvent) => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => name.startsWith('wird-') && !ACTIVE_MANUAL_CACHES.has(name))
          .map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

clientsClaim();
cleanupOutdatedCaches();

// Deduplicate precache manifest entries and allow query params like ?session=morning
const rawManifest = self.__WB_MANIFEST || [];
const dedupedManifest = Array.from(
  new Map(rawManifest.map((entry) => [typeof entry === 'string' ? entry : entry.url, entry])).values()
);

precacheAndRoute(dedupedManifest, {
  directoryIndex: 'index.html',
  ignoreURLParametersMatching: [/^utm_/, /^fbclid$/, /^session$/],
});

// Cache Google Fonts stylesheets & font files for full offline Arabic typography
registerRoute(
  ({ url }) => url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com',
  new CacheFirst({
    cacheName: GOOGLE_FONTS_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 365 }),
    ],
  })
);

// Cache local bundled fonts with CacheFirst for instant offline Arabic rendering
registerRoute(
  ({ request, url }) =>
    url.origin === self.location.origin &&
    (request.destination === 'font' || url.pathname.startsWith('/fonts/')),
  new CacheFirst({
    cacheName: FONTS_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 }),
    ],
  })
);

// Cache same-origin images (logo, icons, morning/evening watercolor windows) with CacheFirst
registerRoute(
  ({ request, url }) =>
    url.origin === self.location.origin &&
    !url.pathname.startsWith('/api/') &&
    (request.destination === 'image' ||
      url.pathname.startsWith('/assets/aistudio/') ||
      /\.(?:png|webp|svg|ico|jpe?g)$/i.test(url.pathname)),
  new CacheFirst({
    cacheName: IMAGES_CACHE,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 180 }),
    ],
  })
);

// Cache same-origin scripts, stylesheets, modules, and manifest (works offline in both prod & preview)
registerRoute(
  ({ request, url }) =>
    request.method === 'GET' &&
    url.origin === self.location.origin &&
    !url.pathname.startsWith('/api/') &&
    !url.pathname.startsWith('/@vite/client') &&
    (request.destination === 'script' ||
      request.destination === 'style' ||
      request.destination === 'manifest' ||
      url.pathname.startsWith('/assets/') ||
      url.pathname.startsWith('/src/') ||
      url.pathname.startsWith('/node_modules/.vite/')),
  new NetworkFirst({
    cacheName: CODE_CACHE,
    networkTimeoutSeconds: 2,
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 }),
    ],
  })
);

// Navigation fallback: quick NetworkFirst with reliable precache & shell fallback when offline
const navStrategy = new NetworkFirst({
  cacheName: PAGES_CACHE,
  networkTimeoutSeconds: 2,
  plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })],
});

registerRoute(
  ({ request, url }) => request.mode === 'navigate' && !url.pathname.startsWith('/api/'),
  async ({ event, request, url }) => {
    try {
      const response = await navStrategy.handle({ event, request, url });
      if (response && response.ok) {
        return response;
      }
    } catch {
      // Fall through to offline fallbacks
    }
    return resolveOfflineHtml();
  }
);

// Global offline catch handler across all caches
setCatchHandler(async ({ request }) => {
  if (request.mode === 'navigate' || request.destination === 'document') {
    return resolveOfflineHtml();
  }
  const exactMatch = await caches.match(request);
  if (exactMatch) return exactMatch;

  const looseMatch = await caches.match(request, { ignoreSearch: true });
  if (looseMatch) return looseMatch;

  return Response.error();
});

// Handle on-demand offline pre-warming & native local notifications from the app UI
self.addEventListener('message', (event: ExtendableMessageEvent) => {
  const data = event.data as
    | {
        type?: string;
        urls?: string[];
        title?: string;
        body?: string;
        url?: string;
        period?: 'morning' | 'evening';
        tag?: string;
      }
    | undefined;

  if (data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data?.type === 'WIRD_WARM_OFFLINE') {
    const extraUrls = Array.isArray(data.urls)
      ? data.urls.filter((u): u is string => typeof u === 'string')
      : [];
    event.waitUntil(
      warmOfflineShellCache(extraUrls).then(() => {
        event.ports?.[0]?.postMessage({ ok: true });
      })
    );
    return;
  }

  if (data?.type === 'WIRD_SHOW_NOTIFICATION') {
    const targetUrl = data.url || (data.period ? `/?session=${data.period}` : '/');
    event.waitUntil(
      self.registration.showNotification(data.title || 'WIRD | وِرد', {
        body: data.body || 'حان وقت أذكارك حفظك الله',
        icon: '/pwa-192x192.png',
        badge: '/pwa-192x192.png',
        dir: 'rtl',
        lang: 'ar',
        tag: data.tag || `wird-${data.period || 'general'}`,
        data: {
          url: targetUrl,
          period: data.period || null,
        },
      })
    );
  }
});

interface PushPayload {
  title?: string;
  body?: string;
  url?: string;
  period?: 'morning' | 'evening';
  tag?: string;
}

self.addEventListener('push', (event: PushEvent) => {
  let payload: PushPayload = {
    title: 'WIRD | وِرد',
    body: 'حان وقت أذكارك حفظك الله',
    url: '/',
    tag: 'wird-reminder',
  };

  if (event.data) {
    try {
      const parsed = event.data.json() as PushPayload;
      payload = { ...payload, ...parsed };
    } catch {
      const text = event.data.text();
      if (text) {
        payload.body = text;
      }
    }
  }

  const targetUrl = payload.url || (payload.period ? `/?session=${payload.period}` : '/');

  event.waitUntil(
    self.registration.showNotification(payload.title || 'WIRD | وِرد', {
      body: payload.body || 'حان وقت أذكارك حفظك الله',
      icon: '/pwa-192x192.png',
      badge: '/pwa-192x192.png',
      dir: 'rtl',
      lang: 'ar',
      tag: payload.tag || `wird-${payload.period || 'general'}`,
      renotify: true,
      data: {
        url: targetUrl,
        period: payload.period || null,
      },
    } as NotificationOptions & { renotify?: boolean })
  );
});

self.addEventListener('notificationclick', (event: NotificationEvent) => {
  event.notification.close();
  const data = (event.notification.data || {}) as { url?: string; period?: string };
  const relativeTarget = data.url || (data.period ? `/?session=${data.period}` : '/');
  const targetUrl = new URL(relativeTarget, self.location.origin).href;

  event.waitUntil(
    (async () => {
      const windowClients = await self.clients.matchAll({
        type: 'window',
        includeUncontrolled: true,
      });

      for (const client of windowClients) {
        if ('focus' in client) {
          await client.focus();
          if ('navigate' in client && client.url !== targetUrl) {
            try {
              await client.navigate(targetUrl);
            } catch {
              client.postMessage({ type: 'WIRD_NAVIGATE', url: relativeTarget, period: data.period });
            }
          } else {
            client.postMessage({ type: 'WIRD_NAVIGATE', url: relativeTarget, period: data.period });
          }
          return;
        }
      }

      if (self.clients.openWindow) {
        await self.clients.openWindow(targetUrl);
      }
    })()
  );
});
