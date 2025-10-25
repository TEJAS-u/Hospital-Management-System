// ---------------- LOGIN ----------------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const res = await fetch("http://localhost:5000/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const data = await res.json();
        if (res.ok) {
            localStorage.setItem("token", data.token);
            window.location.href = "dashboard.html";
        } else {
            document.getElementById("errorMsg").innerText = data.msg || "Login failed";
        }
    });
}

// ---------------- DASHBOARD ----------------
const patientsTab = document.getElementById("patientsTab");
const medicinesTab = document.getElementById("medicinesTab");
const content = document.getElementById("content");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const modalBody = document.getElementById("modalBody");

// Patients Tab
if (patientsTab) {
    patientsTab.addEventListener("click", async () => {
        content.innerHTML = "<h3>Loading Patients...</h3>";
        const res = await fetch("http://localhost:5000/api/patients");
        const patients = await res.json();

        let html = `<table>
            <tr><th>Name</th><th>Age</th><th>Disease</th><th>Actions</th></tr>`;
        patients.forEach(p => {
            html += `<tr>
                <td>${p.name}</td>
                <td>${p.age}</td>
                <td>${p.disease}</td>
                <td><button class="actionBtn" onclick='viewPatient("${p._id}")'>...</button></td>
            </tr>`;
        });
        html += "</table>";
        content.innerHTML = html;
    });
}

// Medicines Tab
if (medicinesTab) {
    medicinesTab.addEventListener("click", async () => {
        content.innerHTML = "<h3>Loading Medicines...</h3>";
        const res = await fetch("http://localhost:5000/api/medicines");
        const meds = await res.json();

        let html = `<table>
            <tr><th>Name</th><th>Quantity</th><th>Expiry Date</th></tr>`;
        meds.forEach(m => {
            html += `<tr>
                <td>${m.name}</td>
                <td>${m.quantity}</td>
                <td>${new Date(m.expiryDate).toLocaleDateString()}</td>
            </tr>`;
        });
        html += "</table>";
        content.innerHTML = html;
    });
}

// ---------------- MODAL ----------------
function viewPatient(id) {
    fetch(`http://localhost:5000/api/patients/${id}`)
        .then(res => res.json())
        .then(p => {
            modalBody.innerHTML = `
                <h3>${p.name}</h3>
                <p>Age: ${p.age}</p>
                <p>Disease: ${p.disease}</p>
                <p>Admitted: ${new Date(p.admittedDate).toLocaleDateString()}</p>
                <p>Medicines: ${p.medicinesAssigned.map(m=>m.name).join(", ")}</p>
            `;
            modal.style.display = "block";
        });
}

closeModal.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; }
