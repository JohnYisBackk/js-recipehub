"use strict";

/* ========================================== */
/* SELECT ELEMENTS */
/* ========================================== */

const header = document.querySelector(".header");
const navLinks = document.querySelectorAll(".nav-link");
const toggleBtn = document.querySelector("#toggleBtn");
const favoritesCountValue = document.querySelector("#favoritesCountValue");

const exploreBtn = document.querySelector("#exploreBtn");

const searchInput = document.querySelector("#searchInput");
const cuisineSelect = document.querySelector("#cuisineSelect");
const sortSelect = document.querySelector("#sortSelect");
const recipesCountValue = document.querySelector("#recipesCountValue");

const recipesSection = document.querySelector(".recipes-section");
const recipesGrid = document.querySelector("#recipesGrid");

/* ========================================== */
/* DATA / STATE */
/* ========================================== */

const API_URL = "https://dummyjson.com/recipes?limit=0";

let meals = [];
let favorites = [];

let searchQuery = "";
let activeFilter = "all";
let activeSort = "default";
let activeTheme = "dark";

let showFavorites = false;

/* ========================================== */
/* SAVE / LOAD DATA */
/* ========================================== */

function saveData() {
  const data = {
    favorites,
    activeTheme,
  };

  localStorage.setItem("recipeHub", JSON.stringify(data));
}

function loadData() {
  try {
    const storedData = localStorage.getItem("recipeHub");

    if (!storedData) return;

    const parsedData = JSON.parse(storedData);

    favorites = parsedData.favorites || [];
    activeTheme = parsedData.activeTheme || "dark";
  } catch (error) {
    console.error("Failed to load recipes...", error);
  }
}

/* ========================================== */
/* THEME */
/* ========================================== */

function toggleTheme() {
  activeTheme = activeTheme === "dark" ? "light" : "dark";

  document.body.classList.toggle("light-mode", activeTheme === "light");

  saveData();
}

/* ========================================== */
/* STICKY HEADER */
/* ========================================== */

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 50);
}

/* ========================================== */
/* NAVIGATION */
/* ========================================== */

function updateNavigation(view) {
  showFavorites = view === "favorites";

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.view === view);
  });

  updateRecipes();
}

/* ========================================== */
/* FETCH RECIPES */
/* ========================================== */

async function fetchRecipes() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch recipes...");
    }

    const data = await response.json();

    meals = data.recipes;
  } catch (error) {
    console.error("Failed to fetch recipes...", error);
  }
}

/* ========================================== */
/* CREATE RECIPE CARD */
/* ========================================== */

function createRecipeCard(meal) {
  const card = document.createElement("article");
  card.className = "recipe-card";
  card.dataset.id = meal.id;

  card.innerHTML = `
   <div class="recipe-card-image">
            <img src="${meal.image}" alt="${meal.name}" />

            <span class="recipe-cuisine">${meal.cuisine}</span>

            <button
              type="button"
              class="favorite-btn ${favorites.includes(meal.id) ? "active" : ""}"
              aria-label="Add to favorites"
            >
              <i data-lucide="heart"></i>
            </button>
          </div>

          <div class="recipe-card-content">
            <h3 class="recipe-name">${meal.name}</h3>

            <div class="recipe-rating">
              <i data-lucide="star"></i>
              <span class="rating-value">${meal.rating}</span>
              <span class="review-count">(${meal.reviewCount})</span>
            </div>

            <div class="recipe-card-info">
              <div class="recipe-info-item">
                <i data-lucide="clock"></i>
                <span>${meal.prepTimeMinutes + meal.cookTimeMinutes} min</span>
              </div>

              <div class="recipe-info-item">
                <i data-lucide="flame"></i>
                <span>${meal.caloriesPerServing} kcal</span>
              </div>

              <div class="recipe-info-item">
                <i data-lucide="users"></i>
                <span>${meal.servings} servings</span>
              </div>

              <div class="recipe-info-item difficulty ${meal.difficulty.toLowerCase()}">
                <i data-lucide="chart-no-axes-column-increasing"></i>
                <span>${meal.difficulty}</span>
              </div>
            </div>
          </div>
  `;

  return card;
}

/* ========================================== */
/* RENDER RECIPES */
/* ========================================== */

function renderRecipes(list) {
  recipesGrid.innerHTML = "";

  if (list.length === 0) {
    recipesGrid.innerHTML = `
    <p class="empty-state">No recipes found.</p> 
    `;
  }

  list.forEach((meal) => {
    const card = createRecipeCard(meal);
    recipesGrid.appendChild(card);
  });

  recipesCountValue.textContent = list.length;

  lucide.createIcons();
}

/* ========================================== */
/* FILTER RECIPES */
/* ========================================== */

function filterRecipes() {
  return meals.filter((meal) => {
    const matchesSearch = meal.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCuisine =
      activeFilter === "all" || meal.cuisine === activeFilter;

    const matchesFavorites = !showFavorites || favorites.includes(meal.id);

    return matchesSearch && matchesCuisine && matchesFavorites;
  });
}

/* ========================================== */
/* SORT RECIPES */
/* ========================================== */

function sortRecipes(list) {
  const sorted = [...list];

  if (activeSort === "rating-high") {
    sorted.sort((a, b) => b.rating - a.rating);
  }

  if (activeSort === "rating-low") {
    sorted.sort((a, b) => a.rating - b.rating);
  }

  if (activeSort === "time-low") {
    sorted.sort(
      (a, b) =>
        a.prepTimeMinutes +
        a.cookTimeMinutes -
        (b.prepTimeMinutes + b.cookTimeMinutes),
    );
  }

  if (activeSort === "time-high") {
    sorted.sort(
      (a, b) =>
        b.prepTimeMinutes +
        b.cookTimeMinutes -
        (a.prepTimeMinutes + a.cookTimeMinutes),
    );
  }

  if (activeSort === "calories-low") {
    sorted.sort((a, b) => a.caloriesPerServing - b.caloriesPerServing);
  }

  if (activeSort === "calories-high") {
    sorted.sort((a, b) => b.caloriesPerServing - a.caloriesPerServing);
  }

  if (activeSort === "name-az") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  return sorted;
}

/* ========================================== */
/* TOGGLE FAVORITE */
/* ========================================== */

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((favorite) => favorite !== id);
  } else {
    favorites.push(id);
  }

  favoritesCountValue.textContent = favorites.length;

  saveData();
  updateRecipes();
}

/* ========================================== */
/* UPDATE RECIPES */
/* ========================================== */

function updateRecipes() {
  const filtered = filterRecipes();
  const sorted = sortRecipes(filtered);

  renderRecipes(sorted);
}

/* ========================================== */
/* EVENT LISTENERS */
/* ========================================== */

toggleBtn.addEventListener("click", toggleTheme);

window.addEventListener("scroll", updateHeader);

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    updateNavigation(link.dataset.view);
  });
});

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value;

  updateRecipes();
});

cuisineSelect.addEventListener("change", () => {
  activeFilter = cuisineSelect.value;

  updateRecipes();
});

sortSelect.addEventListener("change", () => {
  activeSort = sortSelect.value;

  updateRecipes();
});

recipesGrid.addEventListener("click", (event) => {
  const favoriteBtn = event.target.closest(".favorite-btn");

  if (!favoriteBtn) return;

  const card = favoriteBtn.closest(".recipe-card");
  const id = Number(card.dataset.id);

  toggleFavorite(id);
});

exploreBtn.addEventListener("click", () => {
  recipesSection.scrollIntoView({
    behavior: "smooth",
  });
});

/* ========================================== */
/* INITIALIZE APP */
/* ========================================== */

async function initApp() {
  loadData();

  document.body.classList.toggle("light-mode", activeTheme === "light");
  favoritesCountValue.textContent = favorites.length;
  await fetchRecipes();

  updateHeader();
  updateRecipes();
}

initApp();
