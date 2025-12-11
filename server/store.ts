import { randomUUID } from 'crypto';
import type { Listing, ListingStatus } from '../lib/types';

export class ListingsStore {
  private listings = new Map<string, Listing>();

  all() {
    return Array.from(this.listings.values());
  }

  get(id: string) {
    return this.listings.get(id);
  }

  create(data: Omit<Listing, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString();
    const listing: Listing = {
      ...data,
      id: randomUUID(),
      createdAt: now,
      updatedAt: now,
    };

    this.listings.set(listing.id, listing);
    return listing;
  }

  update(id: string, patch: Partial<Omit<Listing, 'id' | 'createdAt' | 'updatedAt'>>) {
    const current = this.get(id);
    if (!current) return undefined;

    const next: Listing = {
      ...current,
      ...patch,
      updatedAt: new Date().toISOString(),
    };

    this.listings.set(id, next);
    return next;
  }

  delete(id: string) {
    return this.listings.delete(id);
  }

  transition(id: string, to: ListingStatus) {
    const current = this.get(id);
    if (!current) return undefined;

    const patch: Partial<Listing> = { status: to };
    if (to === 'active') patch.publishedAt = new Date().toISOString();

    return this.update(id, patch);
  }
}

export const listingsStore = new ListingsStore();
