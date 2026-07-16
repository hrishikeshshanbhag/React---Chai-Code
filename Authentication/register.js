document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");
  const loader = document.getElementById("loader");
  const submitButton = document.getElementById("submit");
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    loader.classList.replace("hidden", "grid");
    submitButton.disabled = true;

    try {
      const response = await fetch(
        "https://api.freeapi.app/api/v1/users/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: document.getElementById("email").value,
            password: document.getElementById("password").value,
            role: document.getElementById("role").value.toUpperCase(),
            username: document.getElementById("username").value.toLowerCase(),
          }),
        },
      );
      if (response.ok) {
        window.location.href = "login.html";
      }
    } finally {
      loader.classList.replace("grid", "hidden");
      submitButton.disabled = false;
    }
  });
});
