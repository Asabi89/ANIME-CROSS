function compileRoutePattern(pattern) {
  const paramNames = [];
  const escaped = pattern
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/:([A-Za-z_][A-Za-z0-9_]*)/g, (_, name) => {
      paramNames.push(name);
      return '([^/]+)';
    });

  return {
    pattern,
    paramNames,
    regex: new RegExp(`^${escaped}$`),
  };
}

export default class Router {
  #root;
  #routes;
  #fallback;
  #currentPage = null;
  #started = false;

  constructor(root, routes, fallback = null) {
    this.#root = root;
    this.#routes = [];
    this.#fallback = fallback;

    for (const [path, pageFactory] of Object.entries(routes)) {
      if (!path.startsWith('/') || typeof pageFactory !== 'function') {
        throw new TypeError('Routes must map absolute paths to page factories.');
      }

      this.#routes.push({
        ...compileRoutePattern(path),
        pageFactory,
      });
    }

    if (fallback !== null && typeof fallback !== 'function') {
      throw new TypeError('The route fallback must be a page factory.');
    }
  }

  start() {
    if (this.#started) {
      return;
    }

    window.addEventListener('popstate', this.#handlePopState);
    this.#root.addEventListener('click', this.#handleClick);
    this.#started = true;
    this.#renderCurrentRoute();
  }

  stop() {
    if (!this.#started) {
      return;
    }

    window.removeEventListener('popstate', this.#handlePopState);
    this.#root.removeEventListener('click', this.#handleClick);
    this.#currentPage?.unmount();
    this.#currentPage = null;
    this.#started = false;
  }

  navigate(path) {
    const target = new URL(path, window.location.href);

    if (target.origin !== window.location.origin) {
      throw new TypeError('Client-side navigation must stay on the current origin.');
    }

    window.history.pushState(null, '', target);
    this.#renderCurrentRoute();
  }

  #matchRoute(pathname) {
    for (const route of this.#routes) {
      const match = route.regex.exec(pathname);

      if (match) {
        const params = {};

        route.paramNames.forEach((name, index) => {
          params[name] = decodeURIComponent(match[index + 1]);
        });

        return {
          pageFactory: route.pageFactory,
          params,
        };
      }
    }

    return null;
  }

  #handlePopState = () => {
    this.#renderCurrentRoute();
  };

  #handleClick = (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const anchor = event.target.closest('a[data-link]');

    if (
      !(anchor instanceof HTMLAnchorElement)
      || event.defaultPrevented
      || event.button !== 0
      || event.metaKey
      || event.ctrlKey
      || event.shiftKey
      || event.altKey
      || anchor.hasAttribute('download')
      || (anchor.target !== '' && anchor.target !== '_self')
    ) {
      return;
    }

    const target = new URL(anchor.href);

    if (target.origin !== window.location.origin) {
      return;
    }

    event.preventDefault();
    this.navigate(`${target.pathname}${target.search}${target.hash}`);
  };

  #renderCurrentRoute() {
    const matched = this.#matchRoute(window.location.pathname);
    const pageFactory = matched?.pageFactory ?? this.#fallback;

    if (!pageFactory) {
      this.#currentPage?.unmount();
      this.#currentPage = null;
      this.#root.replaceChildren();
      return;
    }

    const page = pageFactory({
      params: matched?.params ?? {},
      router: this,
    });

    if (!page || typeof page.mount !== 'function') {
      throw new TypeError('Route factories must return mountable components.');
    }

    this.#currentPage?.unmount();
    this.#currentPage = page;
    page.mount(this.#root);
  }
}
