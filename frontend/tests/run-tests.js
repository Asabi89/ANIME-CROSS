import Component from '../public/assets/js/framework/components/component.js';
import HttpClient, { HttpError } from '../public/assets/js/framework/http/http-client.js';
import SseClient from '../public/assets/js/framework/realtime/sse-client.js';
import Router from '../public/assets/js/framework/routing/router.js';
import Store from '../public/assets/js/framework/state/store.js';
import { createElement, render } from '../public/assets/js/framework/render/renderer.js';

const results = document.querySelector('#results');

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function report(name, test) {
  try {
    test();
    results.append(`${name}: PASS\n`);
  } catch (error) {
    results.append(`${name}: FAIL — ${error.message}\n`);
    throw error;
  }
}

function assertThrows(callback, expectedClass, message) {
  try {
    callback();
  } catch (error) {
    assert(error instanceof expectedClass, message);
    return error;
  }

  throw new Error(message);
}

report('Store deep-clones and freezes nested state', () => {
  const source = {
    profile: { nickname: 'Ada' },
    teams: [{ fighters: ['one', 'two'] }],
  };
  const store = new Store(source);
  const state = store.getState();

  source.profile.nickname = 'Changed outside the store';

  assert(state.profile.nickname === 'Ada', 'The store should not retain references to input objects.');
  assert(Object.isFrozen(state.profile), 'Nested objects should be frozen.');
  assert(Object.isFrozen(state.teams), 'Arrays should be frozen.');
  assert(Object.isFrozen(state.teams[0].fighters), 'Nested arrays should be frozen.');

  assertThrows(
    () => state.teams[0].fighters.push('three'),
    TypeError,
    'Mutating a nested array should throw.',
  );
  assert(state.teams[0].fighters.length === 2, 'A failed nested mutation must not change state.');

  const patch = { profile: { nickname: 'Grace' } };
  store.setState(patch);
  patch.profile.nickname = 'Changed after update';
  assert(store.getState().profile.nickname === 'Grace', 'Updates should be cloned before storage.');
});

report('Store notifies every subscriber after updates', () => {
  const store = new Store({ count: 0 });
  let observedCount = null;
  let secondSubscriberNotified = false;
  const unsubscribe = store.subscribe((state) => {
    observedCount = state.count;
  });

  store.setState({ count: 1 });
  unsubscribe();
  store.setState({ count: 2 });

  assert(observedCount === 1, 'Unsubscribed listeners should not receive later updates.');

  store.subscribe(() => {
    throw new Error('Subscriber failure');
  });
  store.subscribe(() => {
    secondSubscriberNotified = true;
  });

  assertThrows(
    () => store.setState({ count: 3 }),
    AggregateError,
    'Subscriber errors should be reported after notifications complete.',
  );
  assert(secondSubscriberNotified, 'One failing subscriber must not block other listeners.');
  assert(store.getState().count === 3, 'The state update should be applied before listeners run.');
});

report('Renderer allows approved markup and treats strings as text', () => {
  const container = document.createElement('div');
  const link = createElement('a', {
    'aria-label': 'Project home',
    'data-link': true,
    href: '/home',
  }, ['Project']);
  const node = createElement('p', {}, ['<img src=x onerror=alert(1)>']);

  assert(link.getAttribute('href') === '/home', 'Safe same-origin URLs should be accepted.');
  assert(link.getAttribute('data-link') === 'true', 'Approved data attributes should be accepted.');
  render(container, node);

  assert(container.querySelector('img') === null, 'Text must not become executable markup.');
  assert(
    container.textContent === '<img src=x onerror=alert(1)>',
    'Text content should be preserved.',
  );
});

report('Renderer rejects unsafe elements, attributes, and URLs', () => {
  assertThrows(() => createElement('script'), TypeError, 'Script elements should be rejected.');
  assertThrows(() => createElement('custom-widget'), TypeError, 'Unlisted elements should be rejected.');
  assertThrows(
    () => createElement('button', { onclick: 'alert(1)' }),
    TypeError,
    'Inline event handlers should be rejected.',
  );
  assertThrows(
    () => createElement('div', { style: 'background:url(javascript:alert(1))' }),
    TypeError,
    'Unlisted attributes should be rejected.',
  );
  assertThrows(
    () => createElement('a', { href: 'javascript:alert(1)' }),
    TypeError,
    'Executable URL protocols should be rejected.',
  );
  assertThrows(
    () => createElement('img', { src: 'data:text/html,<script>alert(1)</script>' }),
    TypeError,
    'Data URLs should not be accepted for image sources.',
  );
  assertThrows(
    () => createElement('form', { action: 'https://other.example/collect' }),
    TypeError,
    'Forms must not submit data to another origin.',
  );

  const untrustedNode = document.createElement('img');
  untrustedNode.setAttribute('onerror', 'alert(1)');
  assertThrows(
    () => createElement('div', {}, [untrustedNode]),
    TypeError,
    'Nodes not created by the renderer should be rejected.',
  );
});

report('Router renders its fallback and intercepts same-origin links', () => {
  const originalUrl = window.location.href;
  const root = document.createElement('div');
  document.body.append(root);

  class TestPage extends Component {
    constructor(label) {
      super();
      this.label = label;
    }

    render() {
      return createElement('section', {}, [
        createElement('p', {}, [this.label]),
        createElement('a', { 'data-link': true, href: '/__anime_cross_known__' }, ['Known route']),
      ]);
    }
  }

  const router = new Router(
    root,
    {
      [window.location.pathname]: () => new TestPage('Current route'),
      '/__anime_cross_known__': () => new TestPage('Known destination'),
    },
    () => new TestPage('Fallback route'),
  );

  try {
    router.start();
    assert(root.textContent.includes('Current route'), 'The current route should render.');

    router.navigate('/__anime_cross_unknown__');
    assert(root.textContent.includes('Fallback route'), 'Unknown routes should render the fallback.');

    root.querySelector('a').click();
    assert(window.location.pathname === '/__anime_cross_known__', 'Same-origin links should update history.');
    assert(root.textContent.includes('Known destination'), 'The destination route should render after navigation.');

    window.history.pushState(null, '', '/__anime_cross_unknown__');
    window.dispatchEvent(new PopStateEvent('popstate'));
    assert(root.textContent.includes('Fallback route'), 'History changes should render the fallback route.');
  } finally {
    router.stop();
    window.history.replaceState(null, '', originalUrl);
    root.remove();
  }
});

report('Router extracts dynamic route parameters and passes router context', () => {
  const originalUrl = window.location.href;
  const root = document.createElement('div');
  document.body.append(root);
  let receivedRouter = null;

  class MatchPage extends Component {
    render() {
      return createElement('section', {}, [
        createElement('p', {}, [`Match ${this.props.matchId}`]),
      ]);
    }
  }

  const router = new Router(root, {
    [window.location.pathname]: () => new MatchPage({ matchId: 'home' }),
    '/matches/:matchId': ({ params, router: activeRouter }) => {
      receivedRouter = activeRouter;
      return new MatchPage({ matchId: params.matchId });
    },
  });

  try {
    router.start();
    router.navigate('/matches/match_42');
    assert(root.textContent.includes('Match match_42'), 'Dynamic route param should be extracted.');
    assert(receivedRouter === router, 'Route factory should receive the active router instance.');
  } finally {
    router.stop();
    window.history.replaceState(null, '', originalUrl);
    root.remove();
  }
});

report('Component supports update() and runs registered cleanups on unmount', () => {
  const container = document.createElement('div');
  let cleanedUp = false;

  class CounterComponent extends Component {
    constructor() {
      super();
      this.count = 0;
    }

    onMount() {
      this.registerCleanup(() => {
        cleanedUp = true;
      });
    }

    render() {
      return createElement('div', {}, [
        createElement('progress', { max: 100, value: this.count }),
        createElement('span', {}, [`Count: ${this.count}`]),
      ]);
    }
  }

  const component = new CounterComponent();
  component.mount(container);
  assert(container.textContent.includes('Count: 0'), 'Initial render should mount.');

  component.count = 50;
  component.update();
  assert(container.textContent.includes('Count: 50'), 'update() should re-render the component.');
  assert(container.querySelector('progress')?.getAttribute('value') === '50', 'Progress bar should update.');

  component.unmount();
  assert(cleanedUp === true, 'Registered cleanup callbacks should run on unmount.');
});

report('SseClient parses JSON events and closes cleanly', () => {
  const listeners = new Map();
  let closed = false;

  const fakeSourceFactory = () => ({
    addEventListener(name, fn) {
      listeners.set(name, fn);
    },
    removeEventListener(name) {
      listeners.delete(name);
    },
    close() {
      closed = true;
    },
  });

  const client = new SseClient('/matches/match_1/events', {
    eventSourceFactory: fakeSourceFactory,
  });
  let receivedPayload = null;

  client.on('action.resolved', (payload) => {
    receivedPayload = payload;
  });
  client.connect();
  assert(client.isConnected() === true, 'SSE client should report connected.');

  listeners.get('action.resolved')({ data: JSON.stringify({ version: 13, actionType: 'ATTACK' }) });
  assert(receivedPayload?.version === 13, 'SSE client should parse JSON event payloads.');

  client.close();
  assert(closed === true && client.isConnected() === false, 'SSE client should close cleanly.');
});

(async () => {
  const originalFetch = window.fetch;

  try {
    const calls = [];
    window.fetch = async (url, options) => {
      calls.push({ url: String(url), method: options.method, body: options.body });

      if (String(url).endsWith('/rooms/1/ready')) {
        return new Response(JSON.stringify({ success: true, data: { ready: true } }), { status: 200 });
      }

      if (String(url).endsWith('/error-html')) {
        return new Response('<html>502 Bad Gateway</html>', { status: 502 });
      }

      return new Response(null, { status: 204 });
    };

    const client = new HttpClient('/api/v1');
    const patchRes = await client.patch('/rooms/1/ready', { ready: true });
    assert(patchRes.data.ready === true, 'HttpClient.patch should return parsed JSON.');
    assert(calls[0].method === 'PATCH', 'HttpClient.patch should use PATCH method.');

    const deleteRes = await client.delete('/rooms/1');
    assert(deleteRes === null, 'HttpClient.delete should handle 204 responses.');
    assert(calls[1].method === 'DELETE', 'HttpClient.delete should use DELETE method.');

    let caughtError = null;
    try {
      await client.get('/error-html');
    } catch (error) {
      caughtError = error;
    }

    assert(caughtError instanceof HttpError, 'Non-JSON HTTP errors should throw HttpError.');
    assert(caughtError.status === 502, 'HttpError should expose the HTTP status.');
    assert(caughtError.payload?.raw?.includes('502'), 'Non-JSON body should be preserved in payload.raw.');

    results.append('HttpClient supports patch/delete and handles non-JSON errors: PASS\n');
  } catch (error) {
    results.append(`HttpClient supports patch/delete and handles non-JSON errors: FAIL — ${error.message}\n`);
    throw error;
  } finally {
    window.fetch = originalFetch;
  }
})();
