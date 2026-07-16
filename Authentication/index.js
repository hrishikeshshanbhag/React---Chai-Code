document.addEventListener("DOMContentLoaded", async () => {
  const loader = document.getElementById("loader");
  try {
    const token = localStorage.getItem("token") ?? "";
    const response = await fetch(
      "https://api.freeapi.app/api/v1/users/current-user",
      { method: "GET", headers: { Authorization: `Bearer ${token}` } },
    );
    if (!response.ok || response.status !== 200) {
      const errorDiv = document.getElementById("error");
      const loginBtn = document.createElement("button");
      loginBtn.innerText = "login";
      loginBtn.addEventListener("click", () => {
        window.location.href = "login.html";
      });
      const registerBtn = document.createElement("button");
      registerBtn.addEventListener("click", () => {
        window.location.href = "register.html";
      });
      registerBtn.innerText = "register";
      errorDiv.append(loginBtn, registerBtn);
      return;
    }
    const data = await response.json();
    setUserInUi(data.data);
  } finally {
    loader.classList.add("hidden");
  }
});

const setUserInUi = (userDetails) => {
  console.log(userDetails);
  const email = document.createElement("h3");
  email.innerText = userDetails.email;
  const role = document.createElement("p");
  role.innerText = userDetails.role;
  const username = document.createElement("p");
  username.innerText = userDetails.username;
  const logoutButton = document.createElement("button");
  logoutButton.innerText = "Logout";
  logoutButton.addEventListener("click", async () => {
    await fetch("https://api.freeapi.app/api/v1/users/logout");
    localStorage.removeItem("token");
    window.location.href = "login.html";
  });

  const userDiv = document.getElementById("user");
  userDiv.append(email, role, username, logoutButton);
};
