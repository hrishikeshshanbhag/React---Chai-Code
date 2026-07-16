document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const loader = document.getElementById("loader");
  const submitButton = document.getElementById("submit");
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    loader.classList.replace("hidden", "grid");
    submitButton.disabled = true;

    try {
      const response = await fetch("https://api.freeapi.app/api/v1/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: document.getElementById("password").value,
          username: document.getElementById("username").value,
        }),
      });
      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("token", data.data.accessToken);
        window.location.href = "index.html";
      }
    } finally {
      loader.classList.replace("grid", "hidden");
      submitButton.disabled = false;
    }
  });
});
