// In-memory "database" 
let students = [
  {
    id: "STU001",
    name: "Aarav Shah",
    course: "Computer Science",
    marks: 88,
    grade: "A",
    added: "2026-03-01",
  },
  {
    id: "STU002",
    name: "Priya Mehta",
    course: "Data Science",
    marks: 95,
    grade: "A+",
    added: "2026-03-02",
  },
  {
    id: "STU003",
    name: "Rohan Patel",
    course: "Electronics",
    marks: 73,
    grade: "B",
    added: "2026-03-05",
  },
  {
    id: "STU004",
    name: "Sneha Joshi",
    course: "Mechanical",
    marks: 61,
    grade: "C",
    added: "2026-03-06",
  },
  {
    id: "STU005",
    name: "Dev Trivedi",
    course: "Computer Science",
    marks: 47,
    grade: "F",
    added: "2026-03-08",
  },
];

function grade(m) {
  if (m >= 90) return "A+";
  if (m >= 80) return "A";
  if (m >= 70) return "B";
  if (m >= 60) return "C";
  if (m >= 50) return "D";
  return "F";
}
function gradeCls(g) {
  return g === "A+" ? "Ap" : g;
}
function gradeTag(g) {
  return `<span class="grade grade-${gradeCls(g)}">${g}</span>`;
}

// Navigation 
function showPage(id) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document
    .querySelectorAll(".nav-item")
    .forEach((n) => n.classList.remove("active"));
  document.getElementById("page-" + id).classList.add("active");
  event.currentTarget.classList.add("active");
  render();
}

// Render 
function render() {
  renderDash();
  renderView();
}

function renderDash() {
  const avg = students.length
    ? (students.reduce((s, x) => s + x.marks, 0) / students.length).toFixed(1)
    : 0;
  const top = students.filter((s) => s.marks >= 80).length;
  document.getElementById("stats").innerHTML = `
    <div class="stat"><div class="stat-val">${students.length}</div><div class="stat-label">Total Students</div></div>
    <div class="stat"><div class="stat-val">${avg}</div><div class="stat-label">Avg Marks</div></div>
    <div class="stat"><div class="stat-val">${top}</div><div class="stat-label">Grade A / A+</div></div>
    <div class="stat"><div class="stat-val">${students.filter((s) => s.marks < 50).length}</div><div class="stat-label">Failed</div></div>
  `;
  const tb = document.getElementById("dash-tbody");
  if (!students.length) {
    tb.innerHTML = `<tr class="empty-row"><td colspan="5">No records yet</td></tr>`;
    return;
  }
  tb.innerHTML = students
    .slice(-5)
    .reverse()
    .map(
      (s) => `
    <tr>
      <td style="font-family:var(--mono);font-size:12px;color:var(--muted);">${s.id}</td>
      <td style="font-weight:500;">${s.name}</td>
      <td style="color:var(--muted);">${s.course}</td>
      <td>
        <div class="marks-bar-wrap">
          <span style="font-family:var(--mono);font-size:12px;width:30px;">${s.marks}</span>
          <div class="marks-bar"><div class="marks-fill" style="width:${s.marks}%;background:${s.marks >= 80 ? "var(--green)" : s.marks >= 60 ? "var(--accent)" : "var(--red)"};"></div></div>
        </div>
      </td>
      <td>${gradeTag(s.grade)}</td>
    </tr>`,
    )
    .join("");
}

function renderView() {
  const tb = document.getElementById("view-tbody");
  if (!students.length) {
    tb.innerHTML = `<tr class="empty-row"><td colspan="7">No records found</td></tr>`;
    return;
  }
  tb.innerHTML = students
    .map(
      (s) => `
    <tr>
      <td style="font-family:var(--mono);font-size:12px;color:var(--muted);">${s.id}</td>
      <td style="font-weight:500;">${s.name}</td>
      <td style="color:var(--muted);">${s.course}</td>
      <td style="font-family:var(--mono);">${s.marks}</td>
      <td>${gradeTag(s.grade)}</td>
      <td style="color:var(--muted);font-size:12px;">${s.added}</td>
      <td><button class="btn btn-danger btn-sm" onclick="quickDelete('${s.id}','${s.name}')">✕</button></td>
    </tr>`,
    )
    .join("");
}

// Add 
function addStudent() {
  const id = document.getElementById("add-id").value.trim();
  const name = document.getElementById("add-name").value.trim();
  const course = document.getElementById("add-course").value.trim();
  const marks = parseFloat(document.getElementById("add-marks").value);

  if (!id || !name || !course || isNaN(marks)) {
    toast("⚠ All fields are required", "#f59e0b");
    return;
  }
  if (marks < 0 || marks > 100) {
    toast("⚠ Marks must be 0–100", "#ef4444");
    return;
  }
  if (students.find((s) => s.id === id)) {
    toast("⚠ Student ID already exists", "#ef4444");
    return;
  }

  students.push({
    id,
    name,
    course,
    marks,
    grade: grade(marks),
    added: new Date().toISOString().slice(0, 10),
  });
  toast(`✅ ${name} added successfully`, "#10b981");
  clearAdd();
  render();
}

function clearAdd() {
  ["add-id", "add-name", "add-course", "add-marks"].forEach(
    (id) => (document.getElementById(id).value = ""),
  );
}

// Update 
function prefillUpdate() {
  const id = document.getElementById("upd-id").value.trim();
  const s = students.find((x) => x.id === id);
  document.getElementById("upd-current").value = s ? s.marks : "";
}

function updateMarks() {
  const id = document.getElementById("upd-id").value.trim();
  const marks = parseFloat(document.getElementById("upd-marks").value);
  const idx = students.findIndex((s) => s.id === id);
  if (idx === -1) {
    toast(`⚠ Student ${id} not found`, "#f59e0b");
    return;
  }
  if (isNaN(marks) || marks < 0 || marks > 100) {
    toast("⚠ Enter valid marks (0–100)", "#ef4444");
    return;
  }
  students[idx].marks = marks;
  students[idx].grade = grade(marks);
  toast(`✅ Marks updated → ${marks} (${grade(marks)})`, "#10b981");
  document.getElementById("upd-current").value = marks;
  render();
}

// Delete 
let pendingDeleteId = null;

function prefillDelete() {
  const id = document.getElementById("del-id").value.trim();
  const s = students.find((x) => x.id === id);
  const preview = document.getElementById("del-preview");
  if (s) {
    document.getElementById("del-name").textContent = s.name + " · " + s.course;
    preview.style.display = "block";
  } else {
    preview.style.display = "none";
  }
}

function openDeleteModal() {
  const id = document.getElementById("del-id").value.trim();
  const s = students.find((x) => x.id === id);
  if (!s) {
    toast(`⚠ Student ${id} not found`, "#f59e0b");
    return;
  }
  pendingDeleteId = id;
  document.getElementById("del-modal-msg").innerHTML =
    `This will permanently delete <strong style="color:var(--text)">${s.name}</strong> (${s.id}) from the database.`;
  document.getElementById("del-modal").classList.add("open");
}

function quickDelete(id, name) {
  pendingDeleteId = id;
  document.getElementById("del-modal-msg").innerHTML =
    `This will permanently delete <strong style="color:var(--text)">${name}</strong> (${id}) from the database.`;
  document.getElementById("del-modal").classList.add("open");
}

function closeModal() {
  document.getElementById("del-modal").classList.remove("open");
  pendingDeleteId = null;
}

function confirmDelete() {
  if (!pendingDeleteId) return;
  const s = students.find((x) => x.id === pendingDeleteId);
  students = students.filter((x) => x.id !== pendingDeleteId);
  toast(`🗑 ${s.name} deleted`, "#ef4444");
  closeModal();
  document.getElementById("del-id").value = "";
  document.getElementById("del-preview").style.display = "none";
  render();
}

// Toast 
let toastTimer;
function toast(msg, color = "#60a5fa") {
  const el = document.getElementById("toast");
  el.innerHTML = msg;
  el.style.borderColor = color + "44";
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3000);
}

// Init 
render();
