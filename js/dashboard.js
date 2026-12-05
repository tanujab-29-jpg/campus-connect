const student = JSON.parse(localStorage.getItem("loggedInStudent") || "null");
if (!student) {
  alert("Please login to access your dashboard.");
  window.location.href = "login.html";
} else {
  document.getElementById("studentName").textContent = student.name;
  document.getElementById("welcomeName").textContent = student.name;
  document.getElementById("profileInfo").textContent =
    `Student ID: ${student.studentId} | Email: ${student.email} | Department: ${student.department}`;
}
document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("loggedInStudent");
  window.location.href = "index.html";
});
