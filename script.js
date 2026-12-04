const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const mealContainer = document.getElementById("meal-container");
const statusMessage = document.getElementById("status-message");
const resultsTitle = document.getElementById("results-title");
const resultCount = document.getElementById("result-count");

// Search TheMealDB by meal name.
async function searchMeals(mealName) {
  const searchTerm = mealName.trim();

  if (!searchTerm) {
    statusMessage.textContent = "Please enter a meal name.";
    statusMessage.className = "status-message error";
    return;
  }

  mealContainer.innerHTML = "";
  statusMessage.textContent = "Finding recipes...";
  statusMessage.className = "status-message";
  resultsTitle.textContent = `Recipes for "${searchTerm}"`;
  resultCount.textContent = "Loading...";

  try {
    const apiURL = `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(searchTerm)}`;
    const response = await fetch(apiURL);

    if (!response.ok) {
      throw new Error("The recipe service could not be reached.");
    }

    const data = await response.json();
    const meals = data.meals ? data.meals.slice(0, 5) : [];

    if (meals.length === 0) {
      statusMessage.textContent = "No recipes found. Try searching for chicken, pasta, or beef.";
      statusMessage.className = "status-message";
      resultCount.textContent = "0 recipes";
      return;
    }

    statusMessage.textContent = "";
    resultCount.textContent = `${meals.length} recipe${meals.length === 1 ? "" : "s"}`;
    displayMeals(meals);
  } catch (error) {
    statusMessage.textContent = "Unable to load recipes. Please check your internet connection and try again.";
    statusMessage.className = "status-message error";
    resultCount.textContent = "Search failed";
    console.error(error);
  }
}

// Render a maximum of five meal cards with images from TheMealDB.
function displayMeals(meals) {
  mealContainer.innerHTML = meals.map((meal) => `
    <article class="meal-card">
      <img src="${meal.strMealThumb}" alt="${escapeHTML(meal.strMeal)}" loading="lazy">
      <div class="meal-info">
        <h3>${escapeHTML(meal.strMeal)}</h3>
        <p class="meal-meta">
          ${escapeHTML(meal.strCategory || "Meal")}
          ${meal.strArea ? ` · ${escapeHTML(meal.strArea)}` : ""}
        </p>
      </div>
    </article>
  `).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  searchMeals(searchInput.value);
});

// Show an initial set of recipes when the website opens.
searchInput.value = "beef";
searchMeals("beef");
