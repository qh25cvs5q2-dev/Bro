import type { Request, Response } from 'express';
import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { z } from 'zod';

import { listingsStore } from '../store';
import type { Listing, ListingStatus, ListingWithComputed, ListingsResponse } from '../../lib/types';
import { CATEGORIES } from '../../lib/constants';
import { haversineKm } from '../lib/geo';

export function createListingsRouter({ uploadsDir }: { uploadsDir: string }) {
  fs.mkdirSync(uploadsDir, { recursive: true });

  const router = express.Router();

  const storage = multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadsDir),
    filename: (_req, file, cb) => {
      const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
      const name = `${Date.now()}-${Math.random().toString(16).slice(2)}-${safe}`;
      cb(null, name);
    },
  });

  const upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024, files: 8 },
  });

  const optionalNumber = z.preprocess(
    (v) => (v === '' || v === null || v === undefined ? undefined : v),
    z.coerce.number().finite().optional()
  );

  const createSchema = z
    .object({
      title: z.string().trim().min(3, 'Title must be at least 3 characters'),
      description: z.string().trim().min(10, 'Description must be at least 10 characters'),
      category: z.enum(CATEGORIES as unknown as [string, ...string[]]),
      price: z.coerce.number().finite().positive('Price must be greater than 0'),
      currency: z.string().trim().min(3).max(6).default('USD'),
      locationLabel: z.string().trim().min(2, 'Location is required'),
      lat: optionalNumber,
      lng: optionalNumber,
      sellerEmail: z.string().trim().email('Invalid email').optional().or(z.literal('')),
    })
    .refine((v) => !(typeof v.lat === 'number' && typeof v.lng !== 'number'), {
      message: 'Lng is required when lat is provided',
      path: ['lng'],
    })
    .refine((v) => !(typeof v.lng === 'number' && typeof v.lat !== 'number'), {
      message: 'Lat is required when lng is provided',
      path: ['lat'],
    })
    .refine((v) => (typeof v.lat === 'number' ? v.lat >= -90 && v.lat <= 90 : true), {
      message: 'Lat must be between -90 and 90',
      path: ['lat'],
    })
    .refine((v) => (typeof v.lng === 'number' ? v.lng >= -180 && v.lng <= 180 : true), {
      message: 'Lng must be between -180 and 180',
      path: ['lng'],
    });

  const updateSchema = createSchema.partial();

  router.get('/categories', (_req, res) => {
    res.json({ items: CATEGORIES });
  });

  router.get('/listings/featured', (_req, res) => {
    const items = listingsStore
      .all()
      .filter((l) => l.status === 'active')
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 6);

    res.json({ items });
  });

  router.get('/listings/:id', (req, res) => {
    const listing = listingsStore.get(req.params.id);
    if (!listing) return res.status(404).json({ error: 'not_found', message: 'Listing not found' });
    res.json(listing);
  });

  router.post('/listings', upload.array('images'), (req, res) => {
    const parsed = createSchema.safeParse(req.body);
    if (!parsed.success) return zodError(res, parsed.error);

    const files = (req.files ?? []) as Express.Multer.File[];
    const images = files.map((f) => `/uploads/${path.basename(f.path)}`);

    const listing = listingsStore.create({
      title: parsed.data.title,
      description: parsed.data.description,
      category: parsed.data.category,
      price: parsed.data.price,
      currency: parsed.data.currency,
      images,
      location: {
        label: parsed.data.locationLabel,
        lat: parsed.data.lat,
        lng: parsed.data.lng,
      },
      sellerEmail: parsed.data.sellerEmail || undefined,
      status: 'draft',
      publishedAt: undefined,
    });

    res.status(201).json({ id: listing.id });
  });

  router.put('/listings/:id', upload.array('images'), (req, res) => {
    const current = listingsStore.get(req.params.id);
    if (!current) return res.status(404).json({ error: 'not_found', message: 'Listing not found' });

    const parsed = updateSchema.safeParse(req.body);
    if (!parsed.success) return zodError(res, parsed.error);

    const files = (req.files ?? []) as Express.Multer.File[];
    const newImages = files.map((f) => `/uploads/${path.basename(f.path)}`);

    const patch: Partial<Omit<Listing, 'id' | 'createdAt' | 'updatedAt'>> = {};

    if (parsed.data.title !== undefined) patch.title = parsed.data.title;
    if (parsed.data.description !== undefined) patch.description = parsed.data.description;
    if (parsed.data.category !== undefined) patch.category = parsed.data.category;
    if (parsed.data.price !== undefined) patch.price = parsed.data.price;
    if (parsed.data.currency !== undefined) patch.currency = parsed.data.currency;
    if (parsed.data.sellerEmail !== undefined) patch.sellerEmail = parsed.data.sellerEmail || undefined;

    if (
      parsed.data.locationLabel !== undefined ||
      parsed.data.lat !== undefined ||
      parsed.data.lng !== undefined
    ) {
      patch.location = {
        label: parsed.data.locationLabel ?? current.location.label,
        lat: parsed.data.lat ?? current.location.lat,
        lng: parsed.data.lng ?? current.location.lng,
      };
    }

    if (newImages.length) patch.images = [...current.images, ...newImages];

    const next = listingsStore.update(req.params.id, patch);
    res.json(next);
  });

  router.delete('/listings/:id', (req, res) => {
    const ok = listingsStore.delete(req.params.id);
    if (!ok) return res.status(404).json({ error: 'not_found', message: 'Listing not found' });
    res.json({ ok: true });
  });

  router.post('/listings/:id/publish', (req, res) => {
    const listing = listingsStore.get(req.params.id);
    if (!listing) return res.status(404).json({ error: 'not_found', message: 'Listing not found' });

    const nextStatus: ListingStatus | null =
      listing.status === 'draft' ? 'pending' : listing.status === 'pending' ? 'active' : null;

    if (!nextStatus)
      return res.status(400).json({ error: 'invalid_transition', message: 'Listing is already active' });

    const publishErrors = validatePublish(listing, nextStatus);
    if (publishErrors) return res.status(400).json({ error: 'validation_error', message: 'Cannot publish', fieldErrors: publishErrors });

    const updated = listingsStore.transition(listing.id, nextStatus);
    res.json(updated);
  });

  router.get('/listings', (req, res) => {
    const result = searchListings(req);
    res.json(result);
  });

  router.get('/search/listings', (req, res) => {
    const result = searchListings(req);
    res.json(result);
  });

  return router;
}

function searchListings(req: Request): ListingsResponse {
  const query = z
    .object({
      q: z.string().optional(),
      category: z.string().optional(),
      location: z.string().optional(),
      minPrice: z.coerce.number().optional(),
      maxPrice: z.coerce.number().optional(),
      createdAfter: z.string().optional(),
      createdBefore: z.string().optional(),
      sort: z.enum(['newest', 'price_asc', 'price_desc', 'relevance', 'distance_asc']).optional(),
      status: z.enum(['draft', 'pending', 'active', 'any']).optional(),
      lat: z.coerce.number().optional(),
      lng: z.coerce.number().optional(),
      radiusKm: z.coerce.number().optional(),
      page: z.coerce.number().optional(),
      pageSize: z.coerce.number().optional(),
    })
    .parse(req.query);

  const q = query.q?.trim();
  const category = query.category?.trim();
  const location = query.location?.trim();
  const sort = query.sort ?? (q ? 'relevance' : 'newest');

  const status = query.status ?? 'active';

  const page = query.page && query.page > 0 ? Math.floor(query.page) : 1;
  const pageSize = query.pageSize && query.pageSize > 0 ? Math.min(50, Math.floor(query.pageSize)) : 20;

  const origin = typeof query.lat === 'number' && typeof query.lng === 'number' ? { lat: query.lat, lng: query.lng } : null;
  const radiusKm = query.radiusKm && query.radiusKm > 0 ? query.radiusKm : null;

  let items: ListingWithComputed[] = listingsStore
    .all()
    .filter((l) => (status === 'any' ? true : l.status === status))
    .map((l) => ({ ...l }));

  if (category) items = items.filter((l) => l.category === category);

  if (location) {
    const needle = location.toLowerCase();
    items = items.filter((l) => l.location?.label?.toLowerCase().includes(needle));
  }

  if (typeof query.minPrice === 'number' && Number.isFinite(query.minPrice)) {
    items = items.filter((l) => l.price >= query.minPrice!);
  }

  if (typeof query.maxPrice === 'number' && Number.isFinite(query.maxPrice)) {
    items = items.filter((l) => l.price <= query.maxPrice!);
  }

  if (query.createdAfter) {
    const ts = Date.parse(query.createdAfter);
    if (!Number.isNaN(ts)) items = items.filter((l) => Date.parse(l.createdAt) >= ts);
  }

  if (query.createdBefore) {
    const ts = Date.parse(query.createdBefore);
    if (!Number.isNaN(ts)) items = items.filter((l) => Date.parse(l.createdAt) <= ts);
  }

  if (q) {
    const terms = q
      .toLowerCase()
      .split(/\s+/)
      .map((t) => t.trim())
      .filter(Boolean);

    items = items
      .map((l) => {
        const hay = `${l.title} ${l.description}`.toLowerCase();
        let score = 0;
        for (const t of terms) {
          if (hay.includes(t)) score += 1;
        }
        return { ...l, relevanceScore: score };
      })
      .filter((l) => (l.relevanceScore ?? 0) > 0);
  }

  if (origin) {
    items = items.map((l) => {
      if (typeof l.location.lat !== 'number' || typeof l.location.lng !== 'number') return l;
      const distanceKm = haversineKm(origin, { lat: l.location.lat, lng: l.location.lng });
      return { ...l, distanceKm };
    });

    if (radiusKm != null) {
      items = items.filter((l) => typeof l.distanceKm === 'number' && l.distanceKm <= radiusKm);
    }
  }

  items.sort((a, b) => {
    if (sort === 'price_asc') return a.price - b.price;
    if (sort === 'price_desc') return b.price - a.price;

    if (sort === 'distance_asc') {
      const da = typeof a.distanceKm === 'number' ? a.distanceKm : Number.POSITIVE_INFINITY;
      const db = typeof b.distanceKm === 'number' ? b.distanceKm : Number.POSITIVE_INFINITY;
      return da - db;
    }

    if (sort === 'relevance') {
      const ra = a.relevanceScore ?? 0;
      const rb = b.relevanceScore ?? 0;
      if (rb !== ra) return rb - ra;
      return b.createdAt.localeCompare(a.createdAt);
    }

    return b.createdAt.localeCompare(a.createdAt);
  });

  const total = items.length;
  const start = (page - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);

  return { items: pageItems, total, page, pageSize };
}

function validatePublish(listing: Listing, nextStatus: ListingStatus): Record<string, string> | null {
  if (nextStatus === 'pending') {
    const errs: Record<string, string> = {};
    if (!listing.title?.trim()) errs.title = 'Title is required';
    if (!listing.description?.trim()) errs.description = 'Description is required';
    if (!listing.category?.trim()) errs.category = 'Category is required';
    if (!(listing.price > 0)) errs.price = 'Price must be greater than 0';
    if (!listing.location?.label?.trim()) errs.locationLabel = 'Location is required';
    return Object.keys(errs).length ? errs : null;
  }

  if (nextStatus === 'active') {
    const errs: Record<string, string> = {};
    if (!listing.images?.length) errs.images = 'At least one image is required to publish';
    return Object.keys(errs).length ? errs : null;
  }

  return null;
}

function zodError(res: Response, error: z.ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    fieldErrors[key] = issue.message;
  }

  return res.status(400).json({
    error: 'validation_error',
    message: 'Validation failed',
    fieldErrors,
  });
}
