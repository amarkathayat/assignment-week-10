document.addEventListener("DOMContentLoaded", () => {
  console.log("Assignment 3 JS loaded");

  const badUrl = "https://reqres.in/api/unknown/23";

  const btnGet = document.getElementById("btnGet");
  const btnPost = document.getElementById("btnPost");
  const btnPut = document.getElementById("btnPut");
  const btnDelete = document.getElementById("btnDelete");

  btnGet.addEventListener("click", () => sendRequest("GET"));
  btnPost.addEventListener("click", () => sendRequest("POST"));
  btnPut.addEventListener("click", () => sendRequest("PUT"));
  btnDelete.addEventListener("click", () => sendRequest("DELETE"));

  async function sendRequest(method) {
    console.log("Request method:", method);

    try {
      const response = await fetch(badUrl, {
        method,
        headers: {
          "Content-Type": "application/json"
        },
        body:
          method === "GET" || method === "DELETE"
            ? null
            : JSON.stringify({ test: "data" })
      });

      if (!response.ok) {
        throw new Error("HTTP status " + response.status);
      }

      const data = await response.json();
      console.log("Response:", data);

    } catch (error) {
      console.error("Request error:", error.message);
    }
  }
});
