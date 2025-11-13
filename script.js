const empTableBody = document.querySelector("#empTable tbody");
const employees = JSON.parse(localStorage.getItem("employees")) || [];

document.getElementById("addBtn").addEventListener("click", addEmployee);
document.getElementById("searchInput").addEventListener("keyup", filterEmployees);

function addEmployee() {
  const name = document.getElementById("empName").value.trim();
  const dept = document.getElementById("empDept").value.trim();
  const role = document.getElementById("empRole").value.trim();

  if (!name || !dept || !role) {
    alert("Please fill all fields");
    return;
  }

  const emp = { name, dept, role };
  employees.push(emp);
  localStorage.setItem("employees", JSON.stringify(employees));

  renderTable();
  document.getElementById("empName").value = "";
  document.getElementById("empDept").value = "";
  document.getElementById("empRole").value = "";
}

function renderTable() {
  empTableBody.innerHTML = "";
  employees.forEach((emp, index) => {
    const row = `<tr>
      <td>${emp.name}</td>
      <td>${emp.dept}</td>
      <td>${emp.role}</td>
      <td><button onclick="deleteEmployee(${index})">Delete</button></td>
    </tr>`;
    empTableBody.innerHTML += row;
  });
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  localStorage.setItem("employees", JSON.stringify(employees));
  renderTable();
}

function filterEmployees() {
  const term = document.getElementById("searchInput").value.toLowerCase();
  const filtered = employees.filter(e => 
    e.dept.toLowerCase().includes(term) || e.role.toLowerCase().includes(term)
  );

  empTableBody.innerHTML = "";
  filtered.forEach((emp, index) => {
    const row = `<tr>
      <td>${emp.name}</td>
      <td>${emp.dept}</td>
      <td>${emp.role}</td>
      <td><button onclick="deleteEmployee(${index})">Delete</button></td>
    </tr>`;
    empTableBody.innerHTML += row;
  });
}

renderTable();
