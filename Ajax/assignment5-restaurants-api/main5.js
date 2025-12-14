document.addEventListener("DOMContentLoaded", () => {
  const RESTAURANTS_URL =
    "https://media2.edu.metropolia.fi/restaurant/api/v1/restaurants";
  const MENU_URL = (id) =>
    `https://media2.edu.metropolia.fi/restaurant/api/v1/restaurant/${id}/menu/daily`;

  const restaurantsList = document.getElementById("restaurantsList");
  const restaurantsMessage = document.getElementById("restaurantsMessage");

  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");
  const modalRestaurantName = document.getElementById("modalRestaurantName");
  const modalRestaurantAddress = document.getElementById("modalRestaurantAddress");
  const menuMessage = document.getElementById("menuMessage");
  const menuList = document.getElementById("menuList");

  async function fetchData(url, options = {}) {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }
    return response.json();
  }

  function getMenuItems(data) {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (Array.isArray(data.menu)) return data.menu;
    if (Array.isArray(data.menuItems)) return data.menuItems;
    if (Array.isArray(data.items)) return data.items;
    if (Array.isArray(data.courses)) return data.courses;
    if (Array.isArray(data.data)) return data.data;

    if (Array.isArray(data.menus)) {
      const today = new Date().toISOString().slice(0, 10);
      const todayMenu =
        data.menus.find(
          (m) => typeof m.date === "string" && m.date.startsWith(today)
        ) || data.menus[0];
      if (todayMenu && Array.isArray(todayMenu.courses)) return todayMenu.courses;
    }
    return [];
  }

  function openModal() {
    modalOverlay.classList.remove("hidden");
  }

  function closeModal() {
    modalOverlay.classList.add("hidden");
  }

  async function openRestaurantModal(restaurant) {
    openModal();
    modalRestaurantName.textContent = restaurant.name || "";
    modalRestaurantAddress.textContent =
      (restaurant.address || "") + (restaurant.city ? ", " + restaurant.city : "");
    menuMessage.textContent = "Loading today's menu...";
    menuList.innerHTML = "";

    try {
      const restaurantId = restaurant._id || restaurant.id;
      if (!restaurantId) {
        menuMessage.textContent = "No menu available.";
        return;
      }

      const data = await fetchData(MENU_URL(restaurantId));
      const items = getMenuItems(data);

      if (!items || items.length === 0) {
        menuMessage.textContent = "No menu for today.";
        return;
      }

      menuMessage.textContent = "";
      items.forEach((item) => {
        const li = document.createElement("li");
        const name = item.name || item.title || item.dish || item.course || "Dish";
        const price =
          item.price || item.studentPrice || item.price_student || "";
        const diets = item.diets || item.dietCodes || item.diet || "";
        let text = name;
        if (price) text += " - " + price;
        if (diets) text += " (" + diets + ")";
        li.textContent = text;
        menuList.appendChild(li);
      });
    } catch (error) {
      menuMessage.textContent = "Failed to load menu.";
    }
  }

  modalClose.addEventListener("click", closeModal);

  modalOverlay.addEventListener("click", (event) => {
    if (event.target === modalOverlay) closeModal();
  });

  async function init() {
    restaurantsMessage.textContent = "Loading restaurants...";
    restaurantsList.innerHTML = "";

    try {
      const data = await fetchData(RESTAURANTS_URL);
      const restaurants = Array.isArray(data) ? data : data.restaurants || data;

      if (!restaurants || restaurants.length === 0) {
        restaurantsMessage.textContent = "No restaurants found.";
        return;
      }

      restaurantsMessage.textContent = "";
      restaurants.forEach((restaurant) => {
        const li = document.createElement("li");
        li.className = "restaurantItem";

        const nameDiv = document.createElement("div");
        nameDiv.className = "restaurantName";
        nameDiv.textContent = restaurant.name;

        const addressDiv = document.createElement("div");
        addressDiv.className = "restaurantAddress";
        addressDiv.textContent =
          (restaurant.address || "") +
          (restaurant.city ? ", " + restaurant.city : "");

        li.appendChild(nameDiv);
        li.appendChild(addressDiv);
        li.addEventListener("click", () => openRestaurantModal(restaurant));
        restaurantsList.appendChild(li);
      });
    } catch (error) {
      restaurantsMessage.textContent = "Failed to load restaurants.";
    }
  }

  init();
});
