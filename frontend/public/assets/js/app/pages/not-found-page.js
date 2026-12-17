import Component from '../../framework/components/component.js';
import { createElement } from '../../framework/render/renderer.js';

export default class NotFoundPage extends Component {
  render() {
    return createElement('main', { className: 'app-shell', id: 'main-content' }, [
      createElement('h1', {}, ['Page introuvable']),
      createElement('a', { 'data-link': true, href: '/' }, ['Retour à l’accueil']),
    ]);
  }
}
