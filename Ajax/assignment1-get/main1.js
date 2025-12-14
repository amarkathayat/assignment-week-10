document.addEventListener("DOMContentLoaded", () => {
  console.log("JS file loaded");

  const loadUserButton = document.getElementById("loadUser");
  console.log("Button found:", !!loadUserButton);

  loadUserButton.addEventListener("click", async () => {
    console.log("Button clicked");

    try {
      const response = await fetch("https://reqres.in/api/users/1");
      const data = await response.json();
      console.log("GET response:", data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  });
});

