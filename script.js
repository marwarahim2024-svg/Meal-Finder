const API_BASE = "https://www.themealdb.com/api/json/v1/1/";

const categoriesDiv = document.getElementById("categories");
const mealsDiv = document.getElementById("meals");
const mealDetails = document.getElementById("meal-details");
const sidebar = document.getElementById("sidebar");

// Toggle Sidebar
function toggleSidebar() {
  sidebar.classList.toggle("active");
}

// Fetch Categories
async function loadCategories() {
  const res = await fetch(API_BASE + "categories.php");
  const data = await res.json();
  const categories = data.categories;
  categoriesDiv.innerHTML = "";
  document.getElementById("category-list").innerHTML = "";
  
  categories.forEach(cat => {
    // Category Cards
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}">
      <span class="badge">${cat.strCategory}</span>
    `;
    card.onclick = () => filterByCategory(cat.strCategory);
    categoriesDiv.appendChild(card);

    // Sidebar list
    const li = document.createElement("li");
    li.textContent = cat.strCategory;
    li.onclick = () => filterByCategory(cat.strCategory);
    document.getElementById("category-list").appendChild(li);
  });
}

// Filter Meals by Category + Show Description
async function filterByCategory(category) {
  // 1. Fetch description from categories.php
  const resCat = await fetch(API_BASE + "categories.php");
  const dataCat = await resCat.json();
  const categoryData = dataCat.categories.find(c => c.strCategory === category);

  // Show category description
  const descDiv = document.getElementById("category-description");
  descDiv.innerHTML = `
    <h2>${categoryData.strCategory}</h2>
    <p>${categoryData.strCategoryDescription}</p>
  `;

  // 2. Fetch meals for that category
  const res = await fetch(API_BASE + "filter.php?c=" + category);
  const data = await res.json();

  // Display meals
  displayMeals(data.meals);

  // Show the section
  document.getElementById("category-details").style.display = "block";
}

// Search Meal
async function searchMeal() {
  const query = document.getElementById("search-input").value.trim();
  if (!query) return;
  const res = await fetch(API_BASE + "search.php?s=" + query);
  const data = await res.json();
  categoriesDiv.style.display = "none"; // hide categories when searching
  displayMeals(data.meals || []);
}

// Display Meals
function displayMeals(meals) {
  mealsDiv.innerHTML = "";
  if (!meals || meals.length === 0) {
    mealsDiv.innerHTML = "<p>No meals found.</p>";
    return;
  }

  meals.forEach(meal => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
      <h4>${meal.strMeal}</h4>
    `;
    card.onclick = () => loadMealDetails(meal.idMeal);
    mealsDiv.appendChild(card);
  });
}

// Load Meal Details by ID
async function loadMealDetails(id) {
  const res = await fetch(API_BASE + "lookup.php?i=" + id);
  const data = await res.json();
  const meal = data.meals[0];

  mealDetails.innerHTML = `
    <h2>${meal.strMeal}</h2>
    <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
    <p><strong>Category:</strong> ${meal.strCategory}</p>
    <p><strong>Area:</strong> ${meal.strArea}</p>
    <p><strong>Instructions:</strong> ${meal.strInstructions}</p>
    <a href="${meal.strYoutube}" target="_blank">Watch on YouTube</a>
  `;
}

// Init
loadCategories();
