const API = "http://localhost:5000";

/* REGISTER */
async function register() {
  const username = document.getElementById("username").value;
  const email = document.getElementById("registerEmail").value;
  const password = document.getElementById("registerPassword").value;

  const msg = document.getElementById("registerMsg");

  try {
    const res = await fetch(`${API}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, email, password })
    });

    const data = await res.json();

    msg.innerText = data.message;

    if (res.ok) {
      window.location.href = "login.html";
    }

  } catch (error) {
    msg.innerText = "Server Error";
  }
}

/* LOGIN */
async function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const msg = document.getElementById("loginMsg");

  try {
    const res = await fetch(`${API}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

   if (res.ok) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("username", data.username);

  window.location.href = "dashboard.html";
}
  else {
      msg.innerText = data.message;
    }

  } catch (error) {
    msg.innerText = "Server Error";
  }
}

/* AUTH CHECK */
function checkAuth() {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "login.html";
  }
}

/* LOGOUT */
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

function showDate() {
  const today = new Date();
  document.getElementById("currentDate").innerText =
    today.toDateString();
}

function showUsername() {
  const username = localStorage.getItem("username");

  if (username) {
    document.getElementById("loggedUser").innerText = username;
  }
}


async function forgotPassword() {
  const email = document.getElementById("forgotEmail").value;
  const newPassword = document.getElementById("newPassword").value;
  const msg = document.getElementById("forgotMsg");

  try {
    const res = await fetch("http://localhost:5000/forgot-password", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, newPassword })
    });

    const data = await res.json();
   msg.innerText = data.message;

if (res.ok) {
  setTimeout(() => {
    window.location.href = "login.html";
  }, 2000); // waits 2 seconds
}
  } catch (error) {
    msg.innerText = "Server Error";
  }
}