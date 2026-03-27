const form = document.getElementById("dataForm");
const dataList = document.getElementById("dataList");
const searchInput = document.getElementById("search");

let database = JSON.parse(localStorage.getItem("database")) || [];

// SAVE DATA
form.addEventListener("submit", function(e) {
    e.preventDefault();

    const entry = {
        id: Date.now(),
        name: document.getElementById("name").value.trim(),
        address: document.getElementById("address").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    if (!entry.name || !entry.address || !entry.phone || !entry.email) {
        alert("All fields required");
        return;
    }

    database.push(entry);
    localStorage.setItem("database", JSON.stringify(database));

    form.reset();
    renderData();
});

// DISPLAY DATA
function renderData(filter = "") {
    dataList.innerHTML = "";

    const filtered = database.filter(item =>
        item.name.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(item => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.address}</p>
            <p>${item.phone}</p>
            <p>${item.email}</p>

            <button onclick="deleteData(${item.id})">Delete</button>
            <button onclick="editData(${item.id})">Edit</button>
        `;

        dataList.appendChild(card);
    });
}

// DELETE
function deleteData(id) {
    database = database.filter(item => item.id !== id);
    localStorage.setItem("database", JSON.stringify(database));
    renderData();
}

// EDIT
function editData(id) {
    const item = database.find(x => x.id === id);

    document.getElementById("name").value = item.name;
    document.getElementById("address").value = item.address;
    document.getElementById("phone").value = item.phone;
    document.getElementById("email").value = item.email;

    deleteData(id);
}

// SEARCH
searchInput.addEventListener("input", (e) => {
    renderData(e.target.value);
});

// INITIAL LOAD
renderData();



