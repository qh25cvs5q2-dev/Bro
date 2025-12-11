'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState, useTransition } from 'react';
import { CATEGORIES } from '../lib/constants';

function getStringParam(params: URLSearchParams, key: string) {
  const v = params.get(key);
  return v ?? '';
}

export function ListingsFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const initial = useMemo(() => {
    const p = new URLSearchParams(searchParams.toString());
    return {
      q: getStringParam(p, 'q'),
      category: getStringParam(p, 'category'),
      location: getStringParam(p, 'location'),
      minPrice: getStringParam(p, 'minPrice'),
      maxPrice: getStringParam(p, 'maxPrice'),
      createdAfter: getStringParam(p, 'createdAfter'),
      createdBefore: getStringParam(p, 'createdBefore'),
      sort: getStringParam(p, 'sort') || 'newest',
      lat: getStringParam(p, 'lat'),
      lng: getStringParam(p, 'lng'),
      radiusKm: getStringParam(p, 'radiusKm') || '25',
    };
  }, [searchParams]);

  const [q, setQ] = useState(initial.q);
  const [category, setCategory] = useState(initial.category);
  const [location, setLocation] = useState(initial.location);
  const [minPrice, setMinPrice] = useState(initial.minPrice);
  const [maxPrice, setMaxPrice] = useState(initial.maxPrice);
  const [createdAfter, setCreatedAfter] = useState(initial.createdAfter);
  const [createdBefore, setCreatedBefore] = useState(initial.createdBefore);
  const [sort, setSort] = useState(initial.sort);
  const [lat, setLat] = useState(initial.lat);
  const [lng, setLng] = useState(initial.lng);
  const [radiusKm, setRadiusKm] = useState(initial.radiusKm);

  useEffect(() => {
    setQ(initial.q);
    setCategory(initial.category);
    setLocation(initial.location);
    setMinPrice(initial.minPrice);
    setMaxPrice(initial.maxPrice);
    setCreatedAfter(initial.createdAfter);
    setCreatedBefore(initial.createdBefore);
    setSort(initial.sort);
    setLat(initial.lat);
    setLng(initial.lng);
    setRadiusKm(initial.radiusKm);
  }, [initial]);

  const submit = () => {
    const next = new URLSearchParams();

    if (q.trim()) next.set('q', q.trim());
    if (category) next.set('category', category);
    if (location.trim()) next.set('location', location.trim());
    if (minPrice) next.set('minPrice', minPrice);
    if (maxPrice) next.set('maxPrice', maxPrice);
    if (createdAfter) next.set('createdAfter', createdAfter);
    if (createdBefore) next.set('createdBefore', createdBefore);
    if (sort) next.set('sort', sort);

    if (lat && lng) {
      next.set('lat', lat);
      next.set('lng', lng);
      if (radiusKm) next.set('radiusKm', radiusKm);
    }

    startTransition(() => {
      router.push(`/listings?${next.toString()}`);
    });
  };

  const reset = () => {
    setQ('');
    setCategory('');
    setLocation('');
    setMinPrice('');
    setMaxPrice('');
    setCreatedAfter('');
    setCreatedBefore('');
    setSort('newest');
    setLat('');
    setLng('');
    setRadiusKm('25');

    startTransition(() => {
      router.push('/listings');
    });
  };

  const useMyLocation = async () => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(String(pos.coords.latitude));
        setLng(String(pos.coords.longitude));
      },
      () => {
        // ignore
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  return (
    <form
      className="filters"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="filtersRow">
        <label className="label">
          Keyword
          <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search..." />
        </label>

        <label className="label">
          Category
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="filtersRow">
        <label className="label">
          Location
          <input className="input" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City or area" />
        </label>

        <label className="label">
          Sort
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="newest">Newest</option>
            <option value="price_asc">Price (low → high)</option>
            <option value="price_desc">Price (high → low)</option>
            <option value="relevance">Relevance</option>
            <option value="distance_asc">Distance</option>
          </select>
        </label>
      </div>

      <div className="filtersRow">
        <label className="label">
          Min price
          <input className="input" inputMode="numeric" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
        </label>
        <label className="label">
          Max price
          <input className="input" inputMode="numeric" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
        </label>
      </div>

      <div className="filtersRow">
        <label className="label">
          Created after
          <input className="input" type="date" value={createdAfter} onChange={(e) => setCreatedAfter(e.target.value)} />
        </label>
        <label className="label">
          Created before
          <input className="input" type="date" value={createdBefore} onChange={(e) => setCreatedBefore(e.target.value)} />
        </label>
      </div>

      <fieldset className="fieldset">
        <legend>Distance filter (optional)</legend>
        <div className="filtersRow">
          <label className="label">
            Lat
            <input className="input" value={lat} onChange={(e) => setLat(e.target.value)} placeholder="e.g. 37.78" />
          </label>
          <label className="label">
            Lng
            <input className="input" value={lng} onChange={(e) => setLng(e.target.value)} placeholder="e.g. -122.42" />
          </label>
        </div>
        <div className="filtersRow">
          <label className="label">
            Radius (km)
            <input className="input" inputMode="numeric" value={radiusKm} onChange={(e) => setRadiusKm(e.target.value)} />
          </label>
          <button className="buttonSecondary" type="button" onClick={useMyLocation}>
            Use my location
          </button>
        </div>
      </fieldset>

      <div className="filtersActions">
        <button className="button" type="submit" disabled={isPending}>
          {isPending ? 'Searching…' : 'Search'}
        </button>
        <button className="buttonSecondary" type="button" onClick={reset} disabled={isPending}>
          Reset
        </button>
      </div>
    </form>
  );
}
