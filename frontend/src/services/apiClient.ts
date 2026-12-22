export class ApiRequestError extends Error {
  status: number;
  code?: string;
  details?: BackendErrorBody;
  constructor(message: string, status: number, details?: BackendErrorBody) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
    this.code = details?.code;
    this.details = details;
  }
}

const API_BASE_URL = (import.meta.env?.VITE_API_BASE_URL ?? '').trim().replace(/\/+$/, '');

export function buildApiUrl(path: string): string {
  return `${API_BASE_URL}${path}`;
}

interface BackendErrorBody {
  fieldErrors?: Record<string, string>;
  message?: string;
  code?: string;
  existingEnquiryId?: string;
}

async function parseErrorResponse(response: Response): Promise<BackendErrorBody> {
  try {
    const text = await response.text();
    if (text.trim().startsWith('{')) {
      return JSON.parse(text) as BackendErrorBody;
    }
  } catch {
    // Ignore non-JSON error responses
  }
  return {};
}

async function request<T>(
  path: string,
  init: RequestInit,
  read: (response: Response) => Promise<T>
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), 25000);

  try {
    const headers = new Headers(init.headers);
    if (init.method && init.method !== 'GET') headers.set('X-Requested-With', 'XMLHttpRequest');
    if (init.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    const response = await fetch(buildApiUrl(path), {
      ...init,
      headers,
      credentials: 'include',
      signal: controller.signal,
    });

    if (!response.ok) {
      if (response.status === 401 && path.startsWith('/api/v1/admin/') && typeof window !== 'undefined') {
        window.dispatchEvent(new Event('admin-session-expired'));
      }
      const errBody = await parseErrorResponse(response);
      throw new ApiRequestError(
        response.status >= 500 ? 'The service is temporarily unavailable. Please try again later.'
          : errBody.message || `Request failed with status ${response.status}`,
        response.status,
        errBody
      );
    }

    return await read(response);
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('request-timeout');
    }
    if (err instanceof TypeError) throw new Error('Cannot connect to the server. Check your connection.');
    if (err instanceof SyntaxError) throw new Error('The server returned an unexpected response.');
    throw err;
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}

export function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  return request(path, init, async response => {
    if (response.status === 204) return undefined as T;
    return response.json() as Promise<T>;
  });
}

export function fetchPdf(path: string): Promise<Blob> {
  return request(path, { headers: { Accept: 'application/pdf' } }, async response => {
    if (response.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/pdf') {
      throw new ApiRequestError('Expected a PDF download.', response.status);
    }
    return response.blob();
  });
}
