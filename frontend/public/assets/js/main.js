import Application from './framework/core/application.js';
import HomePage from './app/pages/home-page.js';
import NotFoundPage from './app/pages/not-found-page.js';

const root = document.querySelector('#app');

if (!(root instanceof HTMLElement)) {
  throw new Error('The application root element #app was not found.');
}

const application = new Application(root, {
  '/': () => new HomePage(),
}, () => new NotFoundPage());

application.start();
