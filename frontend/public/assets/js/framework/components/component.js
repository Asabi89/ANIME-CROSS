import { render } from '../render/renderer.js';

export default class Component {
  constructor(props = {}) {
    this.props = props;
    this.element = null;
  }

  mount(container) {
    const element = this.render();

    if (!(element instanceof Node)) {
      throw new TypeError('Component render() must return a DOM node.');
    }

    render(container, element);
    this.element = element;
    this.onMount();
  }

  unmount() {
    if (!this.element) {
      return;
    }

    this.onUnmount();
    this.element.remove();
    this.element = null;
  }

  render() {
    throw new Error('Component subclasses must implement render().');
  }

  onMount() {}

  onUnmount() {}
}
