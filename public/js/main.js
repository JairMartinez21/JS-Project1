// This code only runs on the 'inventory.html' page
// We check if the button exists before adding an event listener
const loadButton = document.getElementById("load-inventory-btn");
const inventoryContainer = document.getElementById("inventory-container");

if (loadButton) {
  loadButton.addEventListener("click", fetchVehicles);
}

/**
 * Fetches vehicle data from our Express API route using async/await
 */
async function fetchVehicles() {
  // Show loading state
  inventoryContainer.innerHTML = "<p>Loading inventory...</p>";
  loadButton.disabled = true;
  loadButton.textContent = "Loading...";

  try {
    // 1. Make the API call to our custom Express route
    const response = await fetch("/api/vehicles");

    // 2. Check if the response was successful
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // 3. Parse the JSON data from the response
    const vehicles = await response.json();

    // 4. Display the data
    displayVehicles(vehicles);
  } catch (error) {
    // Handle any errors that occurred during the fetch
    console.error("Could not fetch vehicles:", error);
    inventoryContainer.innerHTML =
      "<p>Sorry, we could not load the inventory. Please try again later.</p>";
  } finally {
    // Re-enable the button (or hide it)
    // For this demo, let's just hide it after a successful load
    loadButton.style.display = "none";
  }
}

/**
 * Takes an array of vehicle objects and displays them on the page
 * @param {Array} vehicles - The array of vehicle data
 */
function displayVehicles(vehicles) {
  // 1. Clear the "Loading..." message
  inventoryContainer.innerHTML = "";

  // 2. Check if the array is empty
  if (vehicles.length === 0) {
    inventoryContainer.innerHTML = "<p>No vehicles found in stock.</p>";
    return;
  }

  // 3. Loop through each vehicle and create an HTML card
  vehicles.forEach((vehicle) => {
    // Use a template literal to build the HTML for each card
    const vehicleCard = `
      <div class="vehicle-card">
        <img src="${vehicle.image}" alt="${vehicle.year} ${vehicle.make} ${
      vehicle.model
    }">
        <div class="card-content">
          <h3>${vehicle.year} ${vehicle.make} ${vehicle.model}</h3>
          <p class="price">$${vehicle.price.toLocaleString()}</p>
          <p class="details"><strong>Type:</strong> ${vehicle.type}</p>
          <p class="details"><strong>Mileage:</strong> ${vehicle.mileage.toLocaleString()} miles</p>
        </div>
      </div>
    `;

    // 4. Append the new card to the container
    inventoryContainer.innerHTML += vehicleCard;
  });
}
