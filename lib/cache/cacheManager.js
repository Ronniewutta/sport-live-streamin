const cache = new Map();

export function getCacheManager() {
  return {
    async swr(key, fetcher, ttlSeconds = 30) {
      const now = Date.now();
      const entry = cache.get(key);

      if (entry && now < entry.expires) {
        return entry.data;
      }

      if (entry && entry.stale) {
        fetcher().then(fresh => {
          cache.set(key, { data: fresh, expires: now + ttlSeconds * 1000, stale: false });
        }).catch(() => {});
        return entry.data;
      }

      try {
        const data = await fetcher();
        cache.set(key, { data, expires: now + ttlSeconds * 1000, stale: true });
        return data;
      } catch (err) {
        if (entry) return entry.data;
        throw err;
      }
    },

    set(key, data, ttlSeconds = 30) {
      cache.set(key, { data, expires: Date.now() + ttlSeconds * 1000, stale: false });
    },

    get(key) {
      const entry = cache.get(key);
      if (entry && Date.now() < entry.expires) return entry.data;
      return null;
    },

    clear() { cache.clear(); },
  };
}
