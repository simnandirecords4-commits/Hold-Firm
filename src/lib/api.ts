const RAW_API_BASE = (import.meta.env.VITE_API_BASE_URL ?? '')
  .trim()
  .replace(/\/+$/, '');

export function getApiBaseUrl(): string {
  return RAW_API_BASE;
}

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return RAW_API_BASE ? `${RAW_API_BASE}${normalizedPath}` : normalizedPath;
}

export function wsUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  if (RAW_API_BASE) {
    try {
      const parsed = new URL(RAW_API_BASE);
      parsed.protocol = parsed.protocol === 'https:' ? 'wss:' : 'ws:';
      return `${parsed.origin}${normalizedPath}`;
    } catch {
      // Fallback to host-relative URL below
    }
  }
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${window.location.host}${normalizedPath}`;
}

export function isNativeCapacitor(): boolean {
  if (typeof window === 'undefined') return false;
  const cap = (
    window as unknown as {
      Capacitor?: { isNativePlatform?: () => boolean };
    }
  ).Capacitor;
  return Boolean(cap?.isNativePlatform?.());
}

export interface SafeJsonResult<T> {
  ok: boolean;
  status: number;
  data: T | null;
  error?: string;
  warmingUp?: boolean;
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function safeFetchJson<T>(
  input: string,
  init?: RequestInit,
  retries = 5
): Promise<SafeJsonResult<T>> {
  const retryDelays = [800, 1500, 2500, 3500, 4500];

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(input, init);
      const contentType = (res.headers.get('content-type') ?? '').toLowerCase();
      const rawText = await res.text();
      const trimmed = rawText.trimStart();
      const looksHtml =
        contentType.includes('text/html') ||
        trimmed.startsWith('<!doctype') ||
        trimmed.startsWith('<!DOCTYPE') ||
        trimmed.startsWith('<html');

      if (
        looksHtml ||
        res.status === 502 ||
        res.status === 503 ||
        res.status === 504
      ) {
        if (attempt < retries) {
          await sleep(retryDelays[attempt] ?? 3000);
          continue;
        }
        return {
          ok: false,
          status: res.status || 503,
          data: null,
          warmingUp: true,
          error: 'Server is warming up. Please try again in a moment.',
        };
      }

      if (!trimmed) {
        return {
          ok: res.ok,
          status: res.status,
          data: null,
          error: res.ok ? undefined : 'Empty server response.',
        };
      }

      const parsed = JSON.parse(trimmed) as T & { error?: string };
      return {
        ok: res.ok,
        status: res.status,
        data: parsed,
        error:
          !res.ok && typeof parsed?.error === 'string'
            ? parsed.error
            : undefined,
      };
    } catch (error) {
      if (attempt < retries) {
        await sleep(retryDelays[attempt] ?? 3000);
        continue;
      }
      return {
        ok: false,
        status: 0,
        data: null,
        error:
          error instanceof Error
            ? error.message
            : 'Network request could not be completed.',
      };
    }
  }

  return {
    ok: false,
    status: 503,
    data: null,
    warmingUp: true,
    error: 'Server did not respond with valid JSON.',
  };
}
