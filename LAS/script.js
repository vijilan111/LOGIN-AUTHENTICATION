// Show Register or Login Form
function showRegister() {
  document.getElementById("registerForm").style.display = "block";
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("dashboard").style.display = "none";
}

function showLogin() {
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("dashboard").style.display = "none";
}

// Register User
function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;

  if (!name || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  // Save user data in localStorage
  const user = { name, email, password };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Registration successful! Please login.");
  showLogin();
}

// Login User
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("No user found! Please register first.");
    showRegister();
    return;
  }

  if (email === user.email && password === user.password) {
    document.getElementById("userDisplay").innerText = `Welcome, ${user.name}!`;
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
  } else {
    alert("Invalid credentials! Please try again.");
  }
}

// Logout User
function logout() {
  document.getElementById("dashboard").style.display = "none";
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("loginEmail").value = "";
  document.getElementById("loginPassword").value = "";
}