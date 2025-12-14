document.addEventListener("DOMContentLoaded", () => {
  console.log("Assignment 4 JS loaded");

  const testButton = document.getElementById("testFetch");
  console.log("Button found:", !!testButton);

  testButton.addEventListener("click", async () => {
    console.log("Test button clicked");

    const user = {
      name: "Amar Kathayat",
      job: "Student"
    };

    const url = "https://reqres.in/api/users";
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(user)
    };

    try {
      const userData = await fetchData(url, options);
      console.log("fetchData result:", userData);
    } catch (error) {
      console.error("An error occurred:", error.message);
    }
  });
});

async function fetchData(url, options) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error("Request failed with status " + response.status);
  }

  return response.json();
}
