import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice =
      /iphone|ipad|ipod/.test(userAgent) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    setIsIOS(isIOSDevice);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

const OFFLINE_IMAGE_ASSETS = [
  '/icon.svg',
  '/logo.png',
  '/wird-logo-cropped.png',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/pwa-maskable-512x512.png',
  '/apple-touch-icon.png',
  '/assets/aistudio/Bold_WIRD_and_____Logo_f0f44247.webp',
  '/assets/aistudio/WIRD_Bubble_Lettering_Logo_11a87a7e.webp',
  '/assets/aistudio/WIRD______Pastel_Logo_4d410fb2.webp',
  '/assets/aistudio/Watercolor_Sunlit_Meadow_60f19dd1.png',
  '/assets/aistudio/Moonlit_Meadow_with_Charcoal_Border_45d34aa6.png',
];

const OFFLINE_FONT_ASSETS = [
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

export function collectLoadedSameOriginUrls(): string[] {
  if (typeof window === 'undefined' || typeof performance === 'undefined') return [];
  try {
    const origin = window.location.origin;
    const entries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
    const urls = new Set<string>();
    for (const entry of entries) {
      if (!entry.name || !entry.name.startsWith(origin)) continue;
      const pathname = new URL(entry.name).pathname;
      if (pathname.startsWith('/api/') || pathname.startsWith('/@vite/client')) continue;
      if (
        pathname.startsWith('/assets/') ||
        pathname.startsWith('/src/') ||
        pathname.startsWith('/fonts/') ||
        pathname.startsWith('/node_modules/.vite/') ||
        pathname === '/manifest.webmanifest'
      ) {
        urls.add(entry.name);
      }
    }
    return Array.from(urls);
  } catch {
    return [];
  }
}

export function useOfflineCapability() {
  const [swReady, setSwReady] = useState(false);
  const [cachedCount, setCachedCount] = useState(0);
  const [warming, setWarming] = useState(false);

  const inspectCaches = useCallback(async () => {
    if (typeof window === 'undefined' || !('caches' in window)) return 0;
    try {
      const names = await caches.keys();
      let total = 0;
      for (const name of names) {
        const cache = await caches.open(name);
        const keys = await cache.keys();
        total += keys.length;
      }
      setCachedCount(total);
      return total;
    } catch {
      return 0;
    }
  }, []);

  useEffect(() => {
    let active = true;
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then(async () => {
          if (!active) return;
          setSwReady(true);
          await inspectCaches();
        })
        .catch(() => {});
    }
    inspectCaches();
    return () => {
      active = false;
    };
  }, [inspectCaches]);

  const warmOfflineCache = useCallback(async () => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      await inspectCaches();
      return cachedCount > 0;
    }
    setWarming(true);
    try {
      const loadedUrls = collectLoadedSameOriginUrls();

      if ('caches' in window) {
        const [shellCache, imgCache, fontCache] = await Promise.all([
          caches.open('wird-offline-shell-v2'),
          caches.open('wird-images-v4'),
          caches.open('wird-fonts-v2'),
        ]);
        await Promise.allSettled([
          ...['/', '/index.html', '/manifest.webmanifest'].map(async (url) => {
            const res = await fetch(url, { cache: 'no-cache' });
            if (res.ok) await shellCache.put(new URL(url, window.location.origin).href, res);
          }),
          ...OFFLINE_IMAGE_ASSETS.map(async (url) => {
            const full = new URL(url, window.location.origin).href;
            if (await imgCache.match(full)) return;
            const res = await fetch(full);
            if (res.ok) await imgCache.put(full, res);
          }),
          ...OFFLINE_FONT_ASSETS.map(async (url) => {
            const full = new URL(url, window.location.origin).href;
            if (await fontCache.match(full)) return;
            const res = await fetch(full);
            if (res.ok) await fontCache.put(full, res);
          }),
        ]);
      }

      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.ready;
        if (reg.active) {
          await new Promise<void>((resolve) => {
            const channel = new MessageChannel();
            const timer = setTimeout(() => resolve(), 5000);
            channel.port1.onmessage = () => {
              clearTimeout(timer);
              resolve();
            };
            reg.active?.postMessage(
              { type: 'WIRD_WARM_OFFLINE', urls: loadedUrls },
              [channel.port2]
            );
          });
          setSwReady(true);
        }
      }

      await inspectCaches();
      return true;
    } catch {
      return false;
    } finally {
      setWarming(false);
    }
  }, [cachedCount, inspectCaches]);

  return {
    swReady,
    cachedCount,
    warming,
    warmOfflineCache,
  };
}
