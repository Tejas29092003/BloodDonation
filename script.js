// Default donors and requests
const defaultDonors = [
  { name: "Rahul", age: 25, blood_group: "O+", contact: "9876543210", address: "Bangalore" },
  { name: "Priya", age: 30, blood_group: "A-", contact: "9988776655", address: "Mysore" },
  { name: "Suresh", age: 28, blood_group: "B+", contact: "9123456789", address: "Chennai" },
  { name: "Anjali", age: 22, blood_group: "AB+", contact: "9876512345", address: "Hyderabad" },
  { name: "Karthik", age: 35, blood_group: "O-", contact: "9765432189", address: "Pune" },
  { name: "Meena", age: 29, blood_group: "A+", contact: "9000011122", address: "Delhi" },
  { name: "Aravind", age: 33, blood_group: "B-", contact: "9888777666", address: "Kochi" }
];

const defaultRequests = [
  { patient: "Arjun", blood_group: "B+", hospital: "City Hospital" },
  { patient: "Divya", blood_group: "O-", hospital: "Apollo Hospital" },
  { patient: "Ramesh", blood_group: "A+", hospital: "Fortis Hospital" },
  { patient: "Sneha", blood_group: "AB+", hospital: "Manipal Hospital" }
];

let donors = JSON.parse(localStorage.getItem("donors")) || [...defaultDonors];
let requests = JSON.parse(localStorage.getItem("requests")) || [...defaultRequests];

function saveData() {
  localStorage.setItem("donors", JSON.stringify(donors));
  localStorage.setItem("requests", JSON.stringify(requests));
}

function renderDonors() {
  const donorList = document.getElementById("donorList");
  if (donorList) {
    donorList.innerHTML = donors.map(d =>
      `<p><b>${d.name}</b> (${d.blood_group}) - Age: ${d.age} - 📞 ${d.contact} - 🏠 ${d.address}</p>`
    ).join("");
  }
}

function renderRequests() {
  const requestList = document.getElementById("requestList");
  if (requestList) {
    requestList.innerHTML = requests.map(r =>
      `<p>🆘 <b>${r.patient}</b> needs <b>${r.blood_group}</b> at ${r.hospital}</p>`
    ).join("");
  }
}

const donorForm = document.getElementById("donorForm");
if (donorForm) {
  donorForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const formData = new FormData(donorForm);
    donors.push({
      name: formData.get("name"),
      age: formData.get("age"),
      blood_group: formData.get("blood_group"),
      contact: formData.get("contact"),
      address: formData.get("address")
    });
    saveData();
    alert("Donor added successfully!");
    window.location.href = "index.html";
  });
}

const requestForm = document.getElementById("requestForm");
if (requestForm) {
  requestForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const formData = new FormData(requestForm);
    requests.push({
      patient: formData.get("patient_name"),
      blood_group: formData.get("blood_group"),
      hospital: formData.get("hospital")
    });
    saveData();
    alert("Blood request added!");
    window.location.href = "index.html";
  });
}

const resetButton = document.getElementById("resetDataBtn");
if (resetButton) {
  resetButton.addEventListener("click", () => {
    if (confirm("Are you sure you want to reset data? This will clear all donors and requests.")) {
      localStorage.removeItem("donors");
      localStorage.removeItem("requests");
      donors = [...defaultDonors];
      requests = [...defaultRequests];
      saveData();
      renderDonors();
      renderRequests();
      alert("Data reset successfully!");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderDonors();
  renderRequests();
});