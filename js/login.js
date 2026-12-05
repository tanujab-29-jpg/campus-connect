const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const students = JSON.parse(localStorage.getItem("campusStudents") || "[]");
    const student = students.find(s => s.email === email);

    if (!student) {
      alert("Account not found. Please register first.");
      return;
    }
    if (!window.crypto?.subtle) {
      alert("Secure browser crypto is unavailable. Open this site using localhost/Live Server.");
      return;
    }
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
    const enteredHash = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
    if (student.passwordHash !== enteredHash) {
      alert("Incorrect password. Please try again.");
      return;
    }
    localStorage.setItem("loggedInStudent", JSON.stringify({
      name: student.name, email: student.email, studentId: student.studentId, department: student.department
    }));
    alert("Login successful! Welcome to CampusConnect.");
    window.location.href = "dashboard.html";
  });
}
