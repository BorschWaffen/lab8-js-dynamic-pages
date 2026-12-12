import { createCard } from './card.js';

export function createEmptyState(message = 'Позицій каталогу не знайдено.') {
  const emptyItem = document.createElement('li');
  emptyItem.className = 'catalog-list__empty';
  emptyItem.textContent = message;
  return emptyItem;
}

export function renderCatalog(items, container, template) {
  if (!Array.isArray(items) || items.length === 0) {
    container.replaceChildren(createEmptyState('Каталог наразі порожній.'));
    return 0;
  }

  const fragment = document.createDocumentFragment();
  for (const item of items) {
    const cardElement = createCard(item, template);
    fragment.appendChild(cardElement);
  }

  container.replaceChildren(fragment);
  return items.length;
}