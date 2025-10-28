const timetableBody = document.getElementById("timetableBody");
const editBody = document.getElementById("editBody");
const gradeSelect = document.getElementById("gradeSelect");
const classSelect = document.getElementById("classSelect");
const loadBtn = document.getElementById("loadBtn");
const editBtn = document.getElementById("editBtn");

const editPage = document.getElementById("editPage");
const passwordInput = document.getElementById("passwordInput");
const passwordCheckBtn = document.getElementById("passwordCheckBtn");
const editSection = document.getElementById("editSection");
const editGradeSelect = document.getElementById("editGradeSelect");
const editClassSelect = document.getElementById("editClassSelect");
const saveBtn = document.getElementById("saveBtn");
const backBtn = document.getElementById("backBtn");

const PASSWORD = "1234";

// 7교시 기준 (필요하면 늘릴 수 있음)
const periods = 7;

// 시간표 불러오기
function loadTimetable(grade, cls) {
  const key = `timetable_${grade}_${cls}`;
  const saved = JSON.parse(localStorage.getItem(key)) || generateEmptyTimetable();
  renderTable(saved, timetableBody);
}

// 빈 시간표 만들기
function generateEmptyTimetable() {
  const arr = [];
  for (let i = 0; i < periods; i++) {
    arr.push(["", "", "", "", ""]);
  }
  return arr;
}

// 표 렌더링
function renderTable(data, target) {
  target.innerHTML = "";
  data.forEach((row, i) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.textContent = `${i + 1}교시`;
    tr.appendChild(th);

    row.forEach((cell) => {
      const td = document.createElement("td");
      td.textContent = cell;
      tr.appendChild(td);
    });
    target.appendChild(tr);
  });
}

loadBtn.addEventListener("click", () => {
  const grade = gradeSelect.value;
  const cls = classSelect.value;
  loadTimetable(grade, cls);
});

editBtn.addEventListener("click", () => {
  document.querySelector(".container").classList.add("hidden");
  editPage.classList.remove("hidden");
});

passwordCheckBtn.addEventListener("click", () => {
  if (passwordInput.value === PASSWORD) {
    passwordInput.value = "";
    editSection.classList.remove("hidden");
    makeEditableTable();
  } else {
    alert("비밀번호가 틀렸습니다!");
  }
});

function makeEditableTable() {
  const grade = editGradeSelect.value;
  const cls = editClassSelect.value;
  const key = `timetable_${grade}_${cls}`;
  const saved = JSON.parse(localStorage.getItem(key)) || generateEmptyTimetable();

  editBody.innerHTML = "";
  saved.forEach((row, i) => {
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.textContent = `${i + 1}교시`;
    tr.appendChild(th);

    row.forEach((cell) => {
      const td = document.createElement("td");
      const input = document.createElement("input");
      input.value = cell;
      td.appendChild(input);
      tr.appendChild(td);
    });
    editBody.appendChild(tr);
  });
}

saveBtn.addEventListener("click", () => {
  const grade = editGradeSelect.value;
  const cls = editClassSelect.value;
  const key = `timetable_${grade}_${cls}`;

  const newData = [];
  editBody.querySelectorAll("tr").forEach((tr) => {
    const inputs = tr.querySelectorAll("input");
    const row = [];
    inputs.forEach((input) => row.push(input.value));
    newData.push(row);
  });

  localStorage.setItem(key, JSON.stringify(newData));
  alert("저장되었습니다!");
});

backBtn.addEventListener("click", () => {
  editPage.classList.add("hidden");
  document.querySelector(".container").classList.remove("hidden");
});
