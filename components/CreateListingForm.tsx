'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ApiError } from '../lib/api';
import { CATEGORIES } from '../lib/constants';

type FieldErrors = Record<string, string>;

export function CreateListingForm() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [sellerEmail, setSellerEmail] = useState('');

  const [locationLabel, setLocationLabel] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');

  const [images, setImages] = useState<File[]>([]);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const previews = useMemo(() => images.map((f) => ({ file: f, url: URL.createObjectURL(f) })), [images]);

  useEffect(() => {
    return () => {
      for (const p of previews) URL.revokeObjectURL(p.url);
    };
  }, [previews]);

  const useMyLocation = () => {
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

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});

    try {
      const fd = new FormData();
      fd.set('title', title);
      fd.set('description', description);
      fd.set('category', category);
      fd.set('price', price);
      fd.set('currency', currency);
      fd.set('locationLabel', locationLabel);
      fd.set('lat', lat);
      fd.set('lng', lng);
      fd.set('sellerEmail', sellerEmail);
      for (const img of images) fd.append('images', img);

      const res = await fetch('/api/listings', { method: 'POST', body: fd });
      if (!res.ok) {
        const data = (await res.json()) as { message?: string; fieldErrors?: FieldErrors };
        throw new ApiError(res.status, data.message ?? 'Failed to create listing', {
          error: 'validation_error',
          message: data.message ?? 'Failed to create listing',
          fieldErrors: data.fieldErrors,
        });
      }

      const data = (await res.json()) as { id: string };
      router.push(`/listings/${data.id}`);
      router.refresh();
    } catch (err) {
      if (err instanceof ApiError) {
        setFormError(err.data?.message ?? err.message);
        setFieldErrors(err.data?.fieldErrors ?? {});
      } else {
        setFormError('Something went wrong. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      {formError ? <p className="formError">{formError}</p> : null}

      <label className="label">
        Title
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
        {fieldErrors.title ? <span className="fieldError">{fieldErrors.title}</span> : null}
      </label>

      <label className="label">
        Description
        <textarea className="input" rows={6} value={description} onChange={(e) => setDescription(e.target.value)} />
        {fieldErrors.description ? <span className="fieldError">{fieldErrors.description}</span> : null}
      </label>

      <div className="formRow">
        <label className="label">
          Category
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {fieldErrors.category ? <span className="fieldError">{fieldErrors.category}</span> : null}
        </label>

        <label className="label">
          Price
          <input className="input" inputMode="numeric" value={price} onChange={(e) => setPrice(e.target.value)} />
          {fieldErrors.price ? <span className="fieldError">{fieldErrors.price}</span> : null}
        </label>

        <label className="label">
          Currency
          <input className="input" value={currency} onChange={(e) => setCurrency(e.target.value)} />
        </label>
      </div>

      <label className="label">
        Seller email (used by “Contact seller”)
        <input className="input" type="email" value={sellerEmail} onChange={(e) => setSellerEmail(e.target.value)} />
        {fieldErrors.sellerEmail ? <span className="fieldError">{fieldErrors.sellerEmail}</span> : null}
      </label>

      <fieldset className="fieldset">
        <legend>Location</legend>
        <label className="label">
          Location label
          <input
            className="input"
            value={locationLabel}
            onChange={(e) => setLocationLabel(e.target.value)}
            placeholder="City, neighborhood, etc."
          />
          {fieldErrors.locationLabel ? <span className="fieldError">{fieldErrors.locationLabel}</span> : null}
        </label>

        <div className="formRow">
          <label className="label">
            Lat (optional)
            <input className="input" value={lat} onChange={(e) => setLat(e.target.value)} />
          </label>
          <label className="label">
            Lng (optional)
            <input className="input" value={lng} onChange={(e) => setLng(e.target.value)} />
          </label>
          <button className="buttonSecondary" type="button" onClick={useMyLocation}>
            Use my location
          </button>
        </div>
      </fieldset>

      <label className="label">
        Images
        <input
          className="input"
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => setImages(Array.from(e.target.files ?? []))}
        />
        {fieldErrors.images ? <span className="fieldError">{fieldErrors.images}</span> : null}
      </label>

      {previews.length ? (
        <div className="imageGrid">
          {previews.map(({ file, url }) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={file.name} className="imagePreview" src={url} alt={file.name} />
          ))}
        </div>
      ) : null}

      <div className="formActions">
        <button className="button" type="submit" disabled={submitting}>
          {submitting ? 'Creating…' : 'Create listing'}
        </button>
      </div>
    </form>
  );
}
