// Create Account
function createAccount(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {


    alert("Passwords do not match!");
    return;
  }

  const admin = { name, email, password };
  localStorage.setItem("adminAccount", JSON.stringify(admin));

  alert("Account created successfully!");
  window.location.href = "Admin.html";
}

// Login
function login(e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const admin = JSON.parse(localStorage.getItem("adminAccount"));

  if (!admin) {
    alert("No account found. Please create an account.");
    return;
  }

  if (email === admin.email && password === admin.password) {
    alert("Login successful!");
  } else {
    alert("Invalid email or password!");
  }
}

// Forgot Password
function forgotPassword(e) {
  e.preventDefault();

  const email = document.getElementById("forgotEmail").value;
  const admin = JSON.parse(localStorage.getItem("adminAccount"));

  if (!admin || email !== admin.email) {
    alert("Email not found!");
    return;
  }

  alert("Your password is: " + admin.password);
}


/*logs*/
function toggleLog(button) {
  const row = button.closest("tr");
  const statusCell = row.querySelector(".status-text");

  if (statusCell.classList.contains("active")) {
    statusCell.classList.remove("active");
    statusCell.classList.add("inactive");
    statusCell.textContent = "Inactive";
    button.textContent = "Activate";
  } else {
    statusCell.classList.remove("inactive");
    statusCell.classList.add("active");
    statusCell.textContent = "Active";
    button.textContent = "Deactivate";
  }
}

/* for farmer*/
// APPROVE SELL REQUEST
function approveRequest(button) {
  const row = button.closest("tr");
  row.style.backgroundColor = "#e8f5e9";
  row.cells[4].innerHTML = "<span style='color:green;font-weight:bold;'>Approved</span>";
  updateSellCount(-1);
}

// REJECT SELL REQUEST
function rejectRequest(button) {
  const row = button.closest("tr");
  row.style.backgroundColor = "#ffebee";
  row.cells[4].innerHTML = "<span style='color:red;font-weight:bold;'>Rejected</span>";
  updateSellCount(-1);
}

// UPDATE ACTIVE SELL REQUEST COUNT
function updateSellCount(change) {
  const sellCount = document.getElementById("sellCount");
  let count = parseInt(sellCount.innerText);
  if (count > 0) {
    sellCount.innerText = count + change;
  }
}

// BAR CHART – CROPS
new Chart(document.getElementById("cropChart"), {
  type: "bar",
  data: {
    labels: ["Wheat", "Onion", "Rice", "Potato"],
    datasets: [{
      label: "Quantity (Kg)",
      data: [500, 300, 400, 350]
    }]
  },
  options: { responsive: true }
});

// PIE CHART – REQUEST STATUS
new Chart(document.getElementById("requestChart"), {
  type: "pie",
  data: {
    labels: ["Approved", "Pending", "Rejected"],
    datasets: [{
      data: [4, 2, 1]
    }]
  },
  options: { responsive: true }
});

// LINE CHART – SELLING HISTORY
new Chart(document.getElementById("historyChart"), {
  type: "line",
  data: {
    labels: ["Jan", "Feb", "Mar", "Apr"],
    datasets: [{
      label: "Total Quantity Sold (Kg)",
      data: [600, 900, 750, 1100],
      borderWidth: 2,
      fill: false
    }]
  },
  options: { responsive: true }
});
/*connect with dashboard*/
// ======= LOGIN FUNCTION =======
function login(event) {
  event.preventDefault(); // prevent form submission

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();

  if (email !== "" && password !== "") {
    // Store login status in localStorage
    localStorage.setItem('isLoggedIn', 'true');
    // Store the username/email to display later if needed
    localStorage.setItem('username', email);
    // Redirect to dashboard
    window.location.href = "dashboard.html";
  } else {
    alert("Please enter email and password to login!");
  }
}

// ======= DASHBOARD PROTECTION =======
if (window.location.pathname.includes("dashboard.html")) {
  const isLoggedIn = localStorage.getItem('isLoggedIn');
  if (!isLoggedIn) {
    // Redirect to login page if not logged in
    window.location.href = "login.html";
  } else {
    // Optional: Show username on dashboard
    const username = localStorage.getItem('username');
    if(username) {
      const welcome = document.createElement('p');
      welcome.textContent = `Welcome, ${username}!`;
      welcome.style.fontWeight = "bold";
      welcome.style.marginBottom = "20px";
      document.querySelector('.main-content').prepend(welcome);
    }
  }
}

/*For Users*/
document.addEventListener('DOMContentLoaded', () => {

  // Function to toggle user status
  function toggleUserStatus(button) {
    const row = button.closest('tr');
    const statusCell = row.querySelector('.status');

    if(statusCell.textContent === "Active") {
      statusCell.textContent = "Inactive";
      statusCell.classList.remove('Active');
      statusCell.classList.add('Inactive');
      button.textContent = "Activate";
      button.classList.remove('active-btn');
      button.classList.add('inactive-btn');
    } else {
      statusCell.textContent = "Active";
      statusCell.classList.remove('Inactive');
      statusCell.classList.add('Active');
      button.textContent = "Deactivate";
      button.classList.remove('inactive-btn');
      button.classList.add('active-btn');
    }
  }

  // Attach toggle functionality to existing buttons
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => toggleUserStatus(btn));
  });

  // Add new user
  document.getElementById('addUserBtn').addEventListener('click', () => {
    const username = document.getElementById('newUserName').value.trim();
    const role = document.getElementById('newUserRole').value;

    if(!username) {
      alert("Please enter a username");
      return;
    }

    const tableBody = document.querySelector('#usersTable tbody');
    const newRow = document.createElement('tr');

    newRow.innerHTML = `
      <td>${username}</td>
      <td>${role}</td>
      <td class="status Active">Active</td>
      <td><button class="toggle-btn active-btn">Deactivate</button></td>
    `;

    tableBody.appendChild(newRow);

    // Attach toggle functionality to the new button
    const newBtn = newRow.querySelector('.toggle-btn');
    newBtn.addEventListener('click', () => toggleUserStatus(newBtn));

    document.getElementById('newUserName').value = "";
  });

  // Search users
  document.getElementById('searchUser').addEventListener('input', function() {
    const filter = this.value.toLowerCase();
    const rows = document.querySelectorAll('#usersTable tbody tr');

    rows.forEach(row => {
      const username = row.cells[0].textContent.toLowerCase();
      const role = row.cells[1].textContent.toLowerCase();
      row.style.display = (username.includes(filter) || role.includes(filter)) ? "" : "none";
    });
  });

});

/*for dashboard*/
// DASHBOARD SUMMARY DATA (UI ONLY)
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("totalFarmers").textContent = 120;
  document.getElementById("totalBuyers").textContent = 45;
  document.getElementById("activeSellRequests").textContent = 30;
  document.getElementById("activeBuyerOrders").textContent = 25;
});
