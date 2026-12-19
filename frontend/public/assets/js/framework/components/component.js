import { render } from '../render/renderer.js';

export default class Component {
  #container = null;
  #cleanups = [];

  constructor(props = {}) {
    this.props = props;
    this.element = null;
  }

  mount(container) {
    const element = this.render();

    if (!(element instanceof Node)) {
      throw new TypeError('Component render() must return a DOM node.');
    }

    this.#container = container;
    render(container, element);
    this.element = element;
    this.onMount();
  }

  update() {
    if (!this.#container) {
      throw new Error('Cannot update a component before it is mounted.');
    }

    const element = this.render();

    if (!(element instanceof Node)) {
      throw new TypeError('Component render() must return a DOM node.');
    }

    render(this.#container, element);
    this.element = element;
    this.onUpdate();
  }

  registerCleanup(callback) {
    if (typeof callback !== 'function') {
      throw new TypeError('Cleanup callback must be a function.');
    }

    this.#cleanups.push(callback);
    return callback;
  }

  unmount() {
    if (!this.element) {
      return;
    }

    this.onUnmount();

    while (this.#cleanups.length > 0) {
      const cleanup = this.#cleanups.pop();
      cleanup();
    }

    this.element.remove();
    this.element = null;
    this.#container = null;
  }

  render() {
    throw new Error('Component subclasses must implement render().');
  }

  onMount() {}

  onUpdate() {}

  onUnmount() {}
}
