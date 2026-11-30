/* script.js - Interactive Functionality for Maritime Logistics Management System */

// 1. User Login Validation (login.html)
function handleLogin(event) {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    const role = document.getElementById("role").value;
    const msg = document.getElementById("loginMessage");

    if (username === "") {
        msg.textContent = "Please enter your username or email.";
        msg.classList.remove("hidden");
        return;
    }

    msg.innerHTML = `Welcome, <strong>${username}</strong>! Authenticated as <strong>${role}</strong>. Redirecting...`;
    msg.classList.remove("hidden");

    setTimeout(() => {
        if (role === "Admin") {
            window.location.href = "admin.html";
        } else if (role === "Staff") {
            window.location.href = "cargo.html";
        } else {
            window.location.href = "tracking.html";
        }
    }, 1200);
}

// 2. Cargo Management CRUD & Filter (cargo.html)
let editingRow = null;

function saveCargo(event) {
    event.preventDefault();
    const id = document.getElementById("cargoId").value.trim();
    const name = document.getElementById("cargoName").value.trim();
    const weight = document.getElementById("cargoWeight").value.trim();
    const origin = document.getElementById("originPort").value.trim();
    const dest = document.getElementById("destPort").value.trim();
    const tbody = document.getElementById("cargoTableBody");

    if (editingRow) {
        editingRow.cells[0].textContent = id;
        editingRow.cells[1].textContent = name;
        editingRow.cells[2].textContent = weight;
        editingRow.cells[3].textContent = origin;
        editingRow.cells[4].textContent = dest;
        editingRow = null;
        document.getElementById("cargoSubmitBtn").textContent = "Add Cargo";
    } else {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${id}</td>
            <td>${name}</td>
            <td>${weight}</td>
            <td>${origin}</td>
            <td>${dest}</td>
            <td>
                <button class="btn btn-secondary btn-small" onclick="viewCargo(this)">View</button>
                <button class="btn btn-small" onclick="editCargo(this)">Edit</button>
                <button class="btn btn-danger" onclick="deleteRow(this)">Delete</button>
            </td>
        `;
    }
    document.getElementById("cargoForm").reset();
}

function viewCargo(btn) {
    const row = btn.parentElement.parentElement;
    document.getElementById("modalCargoId").textContent = row.cells[0].textContent;
    document.getElementById("modalCargoName").textContent = row.cells[1].textContent;
    document.getElementById("modalCargoWeight").textContent = row.cells[2].textContent;
    document.getElementById("modalOriginPort").textContent = row.cells[3].textContent;
    document.getElementById("modalDestPort").textContent = row.cells[4].textContent;
    document.getElementById("cargoModal").classList.remove("hidden");
}

function closeCargoModal() {
    document.getElementById("cargoModal").classList.add("hidden");
}

function editCargo(btn) {
    editingRow = btn.parentElement.parentElement;
    document.getElementById("cargoId").value = editingRow.cells[0].textContent;
    document.getElementById("cargoName").value = editingRow.cells[1].textContent;
    document.getElementById("cargoWeight").value = editingRow.cells[2].textContent;
    document.getElementById("originPort").value = editingRow.cells[3].textContent;
    document.getElementById("destPort").value = editingRow.cells[4].textContent;
    document.getElementById("cargoSubmitBtn").textContent = "Update Cargo";
}

function deleteRow(btn) {
    if (confirm("Are you sure you want to delete this record?")) {
        const row = btn.parentElement.parentElement;
        row.remove();
    }
}

function filterTable(inputId, tableBodyId) {
    const query = document.getElementById(inputId).value.toLowerCase();
    const rows = document.getElementById(tableBodyId).getElementsByTagName("tr");
    for (let i = 0; i < rows.length; i++) {
        const text = rows[i].textContent.toLowerCase();
        rows[i].style.display = text.includes(query) ? "" : "none";
    }
}

// 3. Shipment Tracking Lookup (tracking.html)
const shipmentDatabase = {
    "MLMS-1001": {
        vessel: "MV Terengganu Star",
        route: "Port Klang -> Port of Singapore",
        status: "In Transit",
        badge: "badge-transit",
        eta: "05 Dec 2026"
    },
    "MLMS-1002": {
        vessel: "MV Ocean Pioneer",
        route: "Penang Port -> Port of Rotterdam",
        status: "Arrived at Port",
        badge: "badge-arrived",
        eta: "29 Nov 2026"
    },
    "MLMS-1003": {
        vessel: "MV Eastern Horizon",
        route: "Johor Port -> Port of Tokyo",
        status: "Delivered",
        badge: "badge-delivered",
        eta: "25 Nov 2026"
    }
};

function trackShipment(event) {
    event.preventDefault();
    const code = document.getElementById("trackingInput").value.trim().toUpperCase();
    const resultCard = document.getElementById("trackingResult");
    const data = shipmentDatabase[code];

    resultCard.classList.remove("hidden");
    if (data) {
        resultCard.innerHTML = `
            <h3>Tracking ID: ${code}</h3>
            <p><strong>Status:</strong> <span class="badge ${data.badge}">${data.status}</span></p>
            <p><strong>Assigned Vessel:</strong> ${data.vessel}</p>
            <p><strong>Route:</strong> ${data.route}</p>
            <p><strong>Estimated Delivery Date:</strong> ${data.eta}</p>
        `;
    } else {
        resultCard.innerHTML = `
            <h3>Tracking ID: ${code || "N/A"}</h3>
            <p>No shipment found. Try sample IDs: <strong>MLMS-1001</strong>, <strong>MLMS-1002</strong>, or <strong>MLMS-1003</strong>.</p>
        `;
    }
}

// 4. Contact Inquiry Form Submission (contact.html)
function submitInquiry(event) {
    event.preventDefault();
    const name = document.getElementById("fullName").value.trim();
    const subject = document.getElementById("subject").value;
    const responseBox = document.getElementById("contactResponse");

    responseBox.innerHTML = `Thank you, <strong>${name}</strong>. Your inquiry regarding <strong>${subject}</strong> has been received. Our port support team will reply within 24 hours.`;
    responseBox.classList.remove("hidden");
    document.getElementById("contactForm").reset();
}

// 5. Admin Dashboard Add User & Add Shipment (admin.html)
function addAdminUser(event) {
    event.preventDefault();
    const id = document.getElementById("newUserId").value.trim();
    const name = document.getElementById("newUserName").value.trim();
    const role = document.getElementById("newUserRole").value;
    const dept = document.getElementById("newUserDept").value.trim();
    const tbody = document.getElementById("adminUserTableBody");

    const row = tbody.insertRow();
    row.innerHTML = `
        <td>${id}</td>
        <td>${name}</td>
        <td>${role}</td>
        <td>${dept}</td>
        <td><button class="btn btn-danger" onclick="deleteRow(this)">Remove</button></td>
    `;
    document.getElementById("adminUserForm").reset();
}

function addAdminShipment(event) {
    event.preventDefault();
    const id = document.getElementById("newTrackId").value.trim();
    const vessel = document.getElementById("newShipVessel").value.trim();
    const dest = document.getElementById("newShipDest").value.trim();
    const status = document.getElementById("newShipStatus").value;
    const tbody = document.getElementById("adminShipmentTableBody");

    let badgeClass = "badge-transit";
    if (status === "Arrived at Port") badgeClass = "badge-arrived";
    if (status === "Delivered") badgeClass = "badge-delivered";

    const row = tbody.insertRow();
    row.innerHTML = `
        <td>${id}</td>
        <td>${vessel}</td>
        <td>${dest}</td>
        <td><span class="badge ${badgeClass}">${status}</span></td>
        <td><button class="btn btn-danger" onclick="deleteRow(this)">Delete</button></td>
    `;
    document.getElementById("adminShipmentForm").reset();
}
