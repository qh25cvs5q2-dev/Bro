import type { ApiErrorResponse } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? process.env.API_URL ?? '';

function resolveApiUrl(path: string) {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;

  if (API_BASE) return `${API_BASE}${path}`;

  if (typeof window !== 'undefined') return path;

  const port = process.env.PORT ?? '3000';
  return `http://localhost:${port}${path}`;
}

export class ApiError extends Error {
  status: number;
  data?: ApiErrorResponse;

  constructor(status: number, message: string, data?: ApiErrorResponse) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const url = resolveApiUrl(path);
  const res = await fetch(url, {
    ...init,
    headers: {
      ...(init?.headers ?? {}),
    },
    cache: 'no-store',
  });

  if (res.ok) return (await res.json()) as T;

  let data: ApiErrorResponse | undefined;
  try {
    data = (await res.json()) as ApiErrorResponse;
  } catch {
    // ignore
  }

  throw new ApiError(res.status, data?.message ?? `Request failed (${res.status})`, data);
}
