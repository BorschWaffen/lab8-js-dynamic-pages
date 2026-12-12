import { catalogItems } from './data.js';
import { requireElement } from './dom.js';
import { formatFavoritesLabel } from './format.js';
import { renderCatalog } from './catalog.js';
import { createCatalogClickHandler } from './actions.js';

const catalogList = requireElement('.catalog-list');
const cardTemplate = requireElement('#movie-card-template');
const favoritesCounter = requireElement('#favorites-counter');

favoritesCounter.textContent = formatFavoritesLabel(0);
renderCatalog(catalogItems, catalogList, cardTemplate);

const handleCatalogClick = createCatalogClickHandler(catalogList, favoritesCounter);
catalogList.addEventListener('click', handleCatalogClick);