import Router from '../routing/router.js';

export default class Application {
  constructor(root, routes, fallback = null) {
    if (!(root instanceof HTMLElement)) {
      throw new TypeError('Application requires a root HTML element.');
    }

    this.router = new Router(root, routes, fallback);
  }

  start() {
    this.router.start();
  }

  stop() {
    this.router.stop();
  }
}
