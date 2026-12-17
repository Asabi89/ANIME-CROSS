function cloneAndFreeze(value, ancestors = new WeakSet()) {
  if (value === null || typeof value !== 'object') {
    if (typeof value === 'function') {
      throw new TypeError('Store state must not contain functions.');
    }

    return value;
  }

  const isArray = Array.isArray(value);
  const prototype = Object.getPrototypeOf(value);

  if (!isArray && prototype !== Object.prototype && prototype !== null) {
    throw new TypeError('Store state must contain only plain objects, arrays, and primitive values.');
  }

  if (ancestors.has(value)) {
    throw new TypeError('Store state must not contain circular references.');
  }

  ancestors.add(value);

  let clone;

  if (isArray) {
    clone = value.map((item) => cloneAndFreeze(item, ancestors));
  } else {
    clone = Object.create(prototype);

    for (const [key, nestedValue] of Object.entries(value)) {
      Object.defineProperty(clone, key, {
        configurable: false,
        enumerable: true,
        value: cloneAndFreeze(nestedValue, ancestors),
        writable: false,
      });
    }
  }

  ancestors.delete(value);
  return Object.freeze(clone);
}

export default class Store {
  #state;
  #listeners = new Set();

  constructor(initialState = {}) {
    this.#state = this.#prepareState(initialState);
  }

  getState() {
    return this.#state;
  }

  setState(update) {
    const patch = typeof update === 'function' ? update(this.#state) : update;

    if (!patch || typeof patch !== 'object' || Array.isArray(patch)) {
      throw new TypeError('Store updates must be objects.');
    }

    const nextState = this.#prepareState({ ...this.#state, ...patch });
    this.#state = nextState;
    const errors = [];

    for (const listener of [...this.#listeners]) {
      if (!this.#listeners.has(listener)) {
        continue;
      }

      try {
        listener(nextState);
      } catch (error) {
        errors.push(error);
      }
    }

    if (errors.length > 0) {
      throw new AggregateError(errors, 'One or more store subscribers failed.');
    }
  }

  subscribe(listener) {
    if (typeof listener !== 'function') {
      throw new TypeError('Store subscribers must be functions.');
    }

    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  #prepareState(state) {
    if (
      state === null
      || typeof state !== 'object'
      || Array.isArray(state)
      || (Object.getPrototypeOf(state) !== Object.prototype && Object.getPrototypeOf(state) !== null)
    ) {
      throw new TypeError('Store state must be a plain object.');
    }

    return cloneAndFreeze(state);
  }
}
