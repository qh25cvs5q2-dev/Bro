export class TtlCache<K, V> {
  private readonly map = new Map<K, { expiresAt: number; value: V }>();

  constructor(private readonly ttlMs: number) {}

  get(key: K): V | undefined {
    const entry = this.map.get(key);
    if (!entry) return undefined;

    if (Date.now() > entry.expiresAt) {
      this.map.delete(key);
      return undefined;
    }

    return entry.value;
  }

  set(key: K, value: V) {
    this.map.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }
}
