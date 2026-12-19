export default class SseClient {
  #url;
  #withCredentials;
  #eventSourceFactory;
  #source = null;
  #handlers = new Map();
  #errorHandlers = new Set();

  constructor(path, { basePath = '/api/v1', withCredentials = true, eventSourceFactory = null } = {}) {
    const normalizedBase = basePath.replace(/\/+$/, '');
    const normalizedPath = String(path).replace(/^\/+/, '');
    const resolved = new URL(`${normalizedBase}/${normalizedPath}`, window.location.origin);

    if (resolved.origin !== window.location.origin) {
      throw new TypeError('SSE connections must remain on the current origin.');
    }

    this.#url = resolved.toString();
    this.#withCredentials = Boolean(withCredentials);
    this.#eventSourceFactory = eventSourceFactory
      ?? ((url, options) => new EventSource(url, options));
  }

  connect() {
    if (this.#source) {
      return;
    }

    const source = this.#eventSourceFactory(this.#url, {
      withCredentials: this.#withCredentials,
    });

    source.onerror = (event) => {
      for (const handler of [...this.#errorHandlers]) {
        handler(event);
      }
    };

    for (const [eventName, listeners] of this.#handlers) {
      for (const wrapped of listeners.values()) {
        source.addEventListener(eventName, wrapped);
      }
    }

    this.#source = source;
  }

  on(eventName, handler) {
    if (typeof eventName !== 'string' || eventName.trim() === '') {
      throw new TypeError('SSE event name must be a non-empty string.');
    }

    if (typeof handler !== 'function') {
      throw new TypeError('SSE event handler must be a function.');
    }

    const wrapped = (event) => {
      let data = event.data;

      if (typeof data === 'string' && data !== '') {
        try {
          data = JSON.parse(data);
        } catch {
          // Keep raw string when payload is not JSON.
        }
      }

      handler(data, event);
    };

    if (!this.#handlers.has(eventName)) {
      this.#handlers.set(eventName, new Map());
    }

    this.#handlers.get(eventName).set(handler, wrapped);

    if (this.#source) {
      this.#source.addEventListener(eventName, wrapped);
    }

    return () => {
      const listeners = this.#handlers.get(eventName);

      if (!listeners) {
        return;
      }

      const registered = listeners.get(handler);

      if (registered && this.#source) {
        this.#source.removeEventListener(eventName, registered);
      }

      listeners.delete(handler);
    };
  }

  onError(handler) {
    if (typeof handler !== 'function') {
      throw new TypeError('SSE error handler must be a function.');
    }

    this.#errorHandlers.add(handler);
    return () => this.#errorHandlers.delete(handler);
  }

  isConnected() {
    return this.#source !== null;
  }

  close() {
    if (!this.#source) {
      return;
    }

    this.#source.close();
    this.#source = null;
  }
}
