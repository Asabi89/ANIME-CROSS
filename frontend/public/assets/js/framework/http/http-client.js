export class HttpError extends Error {
  constructor(status, payload) {
    super(payload?.error?.message ?? `HTTP request failed with status ${status}.`);
    this.name = 'HttpError';
    this.status = status;
    this.payload = payload;
  }
}

function parseResponseBody(text) {
  if (text === '') {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

export default class HttpClient {
  constructor(basePath = '/api/v1') {
    this.basePath = basePath.replace(/\/+$/, '');
  }

  get(path, options = {}) {
    return this.request(path, { ...options, method: 'GET' });
  }

  post(path, body, options = {}) {
    return this.request(path, { ...options, method: 'POST', body });
  }

  patch(path, body, options = {}) {
    return this.request(path, { ...options, method: 'PATCH', body });
  }

  delete(path, options = {}) {
    return this.request(path, { ...options, method: 'DELETE' });
  }

  async request(path, options = {}) {
    const normalizedPath = String(path).replace(/^\/+/, '');
    const url = new URL(`${this.basePath}/${normalizedPath}`, window.location.origin);
    const headers = new Headers(options.headers ?? {});
    const requestOptions = {
      ...options,
      credentials: 'same-origin',
      headers,
    };

    if (Object.hasOwn(options, 'body')) {
      headers.set('Content-Type', 'application/json');
      requestOptions.body = JSON.stringify(options.body);
    }

    const response = await fetch(url, requestOptions);
    const text = response.status === 204 ? '' : await response.text();
    const payload = parseResponseBody(text);

    if (!response.ok) {
      throw new HttpError(response.status, payload);
    }

    return payload;
  }
}
