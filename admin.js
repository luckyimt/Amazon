const PASSWORD = "admin123";

let database = JSON.parse(localStorage.getItem("database")) || [];

// LOGIN SYSTEM
function login() {
  const pass = document.getElementById("adminPass").value;

  if (pass === PASSWORD) {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";

    loadDashboard();
  } else {
    alert("Wrong password");
  }
}

// LOAD DASHBOARD
function loadDashboard() {
  updateMetrics();
  renderTable();
  renderChart();
}

// METRICS
function updateMetrics() {
  document.getElementById("totalUsers").innerText = database.length;

  const today = new Date().toLocaleDateString();

  const todayCount = database.filter(item => {
    const date = new Date(item.id).toLocaleDateString();
    return date === today;
  }).length;

  document.getElementById("todayUsers").innerText = todayCount;
}

// TABLE
function renderTable(filter = "") {
  const table = document.getElementById("table");
  table.innerHTML = "";

  const filtered = database.filter(item =>
    item.name.toLowerCase().includes(filter.toLowerCase())
  );

  filtered.forEach(item => {
    const div = document.createElement("div");
    div.className = "row";

    div.innerHTML = `
      <strong>${item.name}</strong><br>
      ${item.email}<br>
      ${item.phone}<br>

      <button onclick="deleteUser(${item.id})">Delete</button>
    `;

    table.appendChild(div);
  });
}

// DELETE
function deleteUser(id) {
  database = database.filter(item => item.id !== id);
  localStorage.setItem("database", JSON.stringify(database));

  loadDashboard();
}

// SEARCH
document.getElementById("searchAdmin").addEventListener("input", (e) => {
  renderTable(e.target.value);
});

// CHART (Analytics)
function renderChart() {

  const countsByDay = {};

  database.forEach(item => {
    const date = new Date(item.id).toLocaleDateString();

    countsByDay[date] = (countsByDay[date] || 0) + 1;
  });

  const labels = Object.keys(countsByDay);
  const data = Object.values(countsByDay);

  new Chart(document.getElementById("analyticsChart"), {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Entries per Day",
        data: data
      }]
    }
  });
}