const ALLOWED_TAGS = new Set([
  'a',
  'article',
  'aside',
  'br',
  'button',
  'dialog',
  'div',
  'em',
  'fieldset',
  'figcaption',
  'figure',
  'footer',
  'form',
  'h1',
  'h2',
  'h3',
  'header',
  'hr',
  'img',
  'input',
  'label',
  'legend',
  'li',
  'main',
  'nav',
  'ol',
  'option',
  'p',
  'picture',
  'progress',
  'section',
  'select',
  'small',
  'source',
  'span',
  'strong',
  'table',
  'tbody',
  'td',
  'textarea',
  'th',
  'thead',
  'tr',
  'ul',
]);

const GLOBAL_ATTRIBUTES = new Set(['class', 'dir', 'hidden', 'id', 'lang', 'role', 'tabindex', 'title']);
const BOOLEAN_ATTRIBUTES = new Set(['checked', 'disabled', 'hidden', 'multiple', 'open', 'required', 'selected']);
const ELEMENT_ATTRIBUTES = new Map([
  ['a', new Set(['href', 'rel'])],
  ['button', new Set(['disabled', 'name', 'type', 'value'])],
  ['dialog', new Set(['open'])],
  ['form', new Set(['action', 'method', 'novalidate'])],
  ['img', new Set(['alt', 'height', 'loading', 'src', 'width'])],
  ['input', new Set(['autocomplete', 'checked', 'disabled', 'max', 'maxlength', 'min', 'minlength', 'name', 'placeholder', 'required', 'step', 'type', 'value'])],
  ['label', new Set(['for'])],
  ['option', new Set(['disabled', 'selected', 'value'])],
  ['progress', new Set(['max', 'value'])],
  ['select', new Set(['disabled', 'multiple', 'name', 'required'])],
  ['source', new Set(['src', 'type'])],
  ['textarea', new Set(['cols', 'disabled', 'maxlength', 'name', 'placeholder', 'required', 'rows'])],
  ['th', new Set(['scope'])],
]);
const URL_PROTOCOLS = new Map([
  ['href', new Set(['http:', 'https:', 'mailto:', 'tel:'])],
  ['src', new Set(['http:', 'https:'])],
  ['action', new Set(['http:', 'https:'])],
]);
const SAFE_ELEMENTS = new WeakSet();

function isAllowedAttribute(tagName, attributeName) {
  return GLOBAL_ATTRIBUTES.has(attributeName)
    || /^aria-[a-z][a-z0-9-]*$/.test(attributeName)
    || /^data-[a-z0-9][a-z0-9_.-]*$/.test(attributeName)
    || ELEMENT_ATTRIBUTES.get(tagName)?.has(attributeName) === true;
}

function isSafeChild(node) {
  return node.nodeType === Node.TEXT_NODE || SAFE_ELEMENTS.has(node);
}

export function createElement(tagName, attributes = {}, children = []) {
  if (typeof tagName !== 'string' || !ALLOWED_TAGS.has(tagName.toLowerCase())) {
    throw new TypeError('The requested element is not allowed by the renderer.');
  }

  const normalizedTagName = tagName.toLowerCase();
  const element = document.createElement(normalizedTagName);

  for (const [attributeName, value] of Object.entries(attributes)) {
    const name = attributeName === 'className'
      ? 'class'
      : attributeName === 'htmlFor'
        ? 'for'
        : attributeName.toLowerCase();

    if (/^on/i.test(name)) {
      throw new TypeError('Inline event-handler attributes are not supported.');
    }

    if (!isAllowedAttribute(normalizedTagName, name)) {
      throw new TypeError(`The "${name}" attribute is not allowed on "${normalizedTagName}".`);
    }

    if (value === null || value === undefined || value === false) {
      continue;
    }

    if (URL_PROTOCOLS.has(name)) {
      if (typeof value !== 'string') {
        throw new TypeError(`The "${name}" attribute must be a URL string.`);
      }

      const url = new URL(value, document.baseURI);

      if (!URL_PROTOCOLS.get(name).has(url.protocol)) {
        throw new TypeError(`The URL protocol "${url.protocol}" is not allowed.`);
      }

      if (name === 'action' && url.origin !== window.location.origin) {
        throw new TypeError('Form actions must remain on the current origin.');
      }

      element.setAttribute(name, value);
      continue;
    }

    if (value === true && BOOLEAN_ATTRIBUTES.has(name)) {
      element.setAttribute(name, '');
      continue;
    }

    element.setAttribute(name, String(value));
  }

  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) {
      continue;
    }

    if (child instanceof Node) {
      if (!isSafeChild(child)) {
        throw new TypeError('Only text nodes and renderer-created elements may be children.');
      }

      element.append(child);
    } else {
      element.append(document.createTextNode(String(child)));
    }
  }

  SAFE_ELEMENTS.add(element);
  return element;
}

export function render(container, node) {
  if (!(container instanceof Element) || !(node instanceof Node) || !isSafeChild(node)) {
    throw new TypeError('render() requires an element container and renderer-created content.');
  }

  container.replaceChildren(node);
}
