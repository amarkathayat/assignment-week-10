document.addEventListener("DOMContentLoaded", () => {
  console.log("JS for assignment 2 loaded");

  const createUserButton = document.getElementById("createUser");
  console.log("Button found:", !!createUserButton);

  createUserButton.addEventListener("click", async () => {
    console.log("Create user button clicked");

    const newUser = {
      name: "Amar Kathayat",
      job: "Student"
    };

    try {
      const response = await fetch("https://reqres.in/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
      });

      const data = await response.json();
      console.log("POST response:", data);
    } catch (error) {
      console.error("POST error:", error);
    }
  });
});
