import { catalog } from "../data/catalog.js";

const detailContainer = document.getElementById("detailContainer");
const FAVORITES_KEY = "cafeFavorites";
let favorites = [];

function init() {
  loadFavorites();
  renderDetail();
}

function loadFavorites() {
  try {
    favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch {
    favorites = [];
  }
}

function getQueryId() {
  return Number(new URLSearchParams(window.location.search).get("id"));
}

function renderDetail() {
  const itemId = getQueryId();
  const item = catalog.find((entry) => entry.id === itemId);

  if (!item) {
    detailContainer.innerHTML = `
      <div class="detail-card glass">
        <h2>Producto no encontrado</h2>
        <p>Regresa al menú principal para escoger otro producto o experiencia.</p>
        <a class="btn btn--primary" href="index.html">Volver al menú</a>
      </div>
    `;
    return;
  }

  const isFavorite = favorites.includes(item.id);
  const favoriteText = isFavorite ? "Favorito guardado" : "Agregar a favoritos";

  detailContainer.innerHTML = `
    <article class="detail-card glass">
      <img src="${item.image}" alt="${item.title}">
      <span class="eyebrow">${capitalize(item.category)} · ${item.location}</span>
      <h2>${item.title}</h2>
      <p>${item.description}</p>
      <div class="modal__tags">
        ${item.tags.map((tag) => `<span class="chip">#${tag}</span>`).join("")}
      </div>
      <div class="card__actions">
        <button class="card__button card__button--primary" id="favoriteButton">${favoriteText}</button>
        <a class="card__button card__button--ghost" href="index.html">Volver al menú</a>
      </div>
    </article>
  `;

  document.getElementById("favoriteButton")?.addEventListener("click", () => {
    toggleFavorite(item.id);
    renderDetail();
  });
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((itemId) => itemId !== id);
  } else {
    favorites.push(id);
  }
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

init();
