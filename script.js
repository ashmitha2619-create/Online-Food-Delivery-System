/* ==========================================================
   Online Food Delivery System - script.js
   Loads restaurant details from restaurants.json with the
   Fetch API and async/await, then shows them on the page.
   ========================================================== */

const loadButton = document.getElementById("load-btn");
const message = document.getElementById("message");
const list = document.getElementById("restaurant-list");


/* ----------------------------------------------------------
   Task 3 + 6: fetch the data (async/await) with error handling
   ---------------------------------------------------------- */
async function fetchRestaurants() {
  try {
    // Ask the server for the JSON file and wait for the reply
    const response = await fetch("restaurants.json");

    // fetch() does not fail on 404 or 500, so check the status ourselves
    if (!response.ok) {
      throw new Error("Server responded with status " + response.status);
    }

    // Convert the reply into a JavaScript array
    const restaurants = await response.json();
    return restaurants;

  } catch (error) {
    // Runs for network problems, missing files and invalid JSON
    console.error("Could not load restaurants:", error);
    throw error;   // pass it on so the caller can show a message
  }
}


/* ----------------------------------------------------------
   Task 4: DOM manipulation - build one card per restaurant
   ---------------------------------------------------------- */
function displayRestaurants(restaurants) {
  list.innerHTML = "";   // clear old cards so clicking twice does not repeat them

  restaurants.forEach(function (restaurant) {
    const item = document.createElement("li");
    item.className = "restaurant-card";

    const name = document.createElement("h3");
    name.textContent = restaurant.name;

    const category = document.createElement("p");
    category.textContent = "Category: " + restaurant.category;

    const location = document.createElement("p");
    location.textContent = "Location: " + restaurant.location;

    item.append(name, category, location);
    list.appendChild(item);
  });
}


/* ----------------------------------------------------------
   Task 5: Load Restaurants button
   ---------------------------------------------------------- */
async function handleLoadClick() {
  loadButton.disabled = true;          // stop double clicks while loading
  message.className = "";
  message.textContent = "Loading restaurants...";
  list.innerHTML = "";

  try {
    const restaurants = await fetchRestaurants();

    if (restaurants.length === 0) {
      message.textContent = "No restaurants available right now.";
    } else {
      displayRestaurants(restaurants);
      message.textContent = restaurants.length + " restaurants loaded.";
    }

  } catch (error) {
    message.className = "error";
    message.textContent = "Sorry, we could not load the restaurant details. Please try again.";

  } finally {
    loadButton.disabled = false;       // always re-enable the button
  }
}

loadButton.addEventListener("click", handleLoadClick);
