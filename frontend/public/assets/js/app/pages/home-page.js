import Component from '../../framework/components/component.js';
import { createElement } from '../../framework/render/renderer.js';

export default class HomePage extends Component {
  render() {
    return createElement('main', { className: 'app-shell', id: 'main-content' }, [
      createElement('h1', {}, ['ANIME-CROSS']),
      createElement('p', {}, ['L’interface du jeu sera développée ici.']),
    ]);
  }
}
