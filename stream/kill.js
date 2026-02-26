let currentUser = null;

function register() {
  let name = document.getElementById("regName").value;
  let email = document.getElementById("regEmail").value;
  let password = document.getElementById("regPassword").value;

  if (!name || !email || !password) {
    alert("Fill all fields");
    return;
  }

  let user = {
    name: name,
    email: email,
    password: password,
    balance: 0,
    transactions: []
  };

  localStorage.setItem(email, JSON.stringify(user));
  alert("Registered Successfully!");
  showLogin();
}

function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let user = JSON.parse(localStorage.getItem(email));

  if (!user || user.password !== password) {
    alert("Invalid credentials");
    return;
  }

  currentUser = user;
  showDashboard();
}

function showDashboard() {
  document.getElementById("authSection").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
  document.getElementById("userName").innerText = currentUser.name;
  document.getElementById("balance").innerText = currentUser.balance;
  loadTransactions();
}

function deposit() {
  let amount = parseFloat(prompt("Enter deposit amount:"));
  if (!amount || amount <= 0) return;

  currentUser.balance += amount;
  currentUser.transactions.push("Deposited $" + amount);
  updateUser();
}

function withdraw() {
  let amount = parseFloat(prompt("Enter withdraw amount:"));
  if (!amount || amount <= 0) return;

  if (amount > currentUser.balance) {
    alert("Insufficient funds");
    return;
  }

  currentUser.balance -= amount;
  currentUser.transactions.push("Withdrew $" + amount);
  updateUser();
}

function updateUser() {
  localStorage.setItem(currentUser.email, JSON.stringify(currentUser));
  document.getElementById("balance").innerText = currentUser.balance;
  loadTransactions();
}

function loadTransactions() {
  let list = document.getElementById("transactions");
  list.innerHTML = "";

  currentUser.transactions.forEach(t => {
    let li = document.createElement("li");
    li.innerText = t;
    list.appendChild(li);
  });
}

function logout() {
  location.reload();
}

function showRegister() {
  document.getElementById("authSection").classList.add("hidden");
  document.getElementById("registerSection").classList.remove("hidden");
}

function showLogin() {
  document.getElementById("registerSection").classList.add("hidden");
  document.getElementById("authSection").classList.remove("hidden");
}
