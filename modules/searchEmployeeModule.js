const SearchEmployee = {
  render(container, {EmployeeDb, Department, Position}){
    const div = document.createElement('div');
    div.innerHTML = `<h3>Search Employees</h3>`;
    const form = document.createElement('form');
    form.innerHTML = `
      <label>Name regex<input name="name" placeholder="regex or substring"/></label>
      <label>Department<select name="department"><option value="">All</option></select></label>
      <label>Salary min<input name="min" type="number" /></label>
      <label>Salary max<input name="max" type="number" /></label>
      <div class="row"><button class="btn" type="submit">Search</button></div>
    `;
    div.appendChild(form);
    const tableWrap = document.createElement('div');
    div.appendChild(tableWrap);
    container.appendChild(div);

    const deptSel = form.department;
    Department.getAllDepartments().forEach(d=> deptSel.appendChild(new Option(d.name,d.id)) );

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = form.name.value.trim();
      const min = form.min.value? Number(form.min.value): -Infinity;
      const max = form.max.value? Number(form.max.value): Infinity;
      const dept = form.department.value;
      const re = name? new RegExp(name,'i'): null;
      let res = EmployeeDb.getAllEmployees().filter(emp=>{
        if(re && !re.test(emp.name)) return false;
        if(dept && emp.departmentId!==dept) return false;
        if(emp.salary < min || emp.salary > max) return false;
        return true;
      });
      res = res.sort((a,b)=> b.salary - a.salary);
      renderTable(res, tableWrap, {Department, Position});
    });
  }
};

function renderTable(list, container, {Department, Position}){
  container.innerHTML='';
  if(!list.length){ container.textContent='No results'; return; }
  const table = document.createElement('table');
  table.innerHTML = `<thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Position</th><th>Salary</th></tr></thead>`;
  const tbody = document.createElement('tbody');
  list.forEach(l=>{
    const tr = document.createElement('tr');
    const dept = Department.getAllDepartments().find(d=>d.id===l.departmentId);
    const pos = Position.getAllPositions().find(p=>p.id===l.positionId);
    tr.innerHTML = `<td>${l.id}</td><td>${l.name}</td><td>${dept?dept.name:''}</td><td>${pos?pos.title:''}</td><td>${l.salary}</td>`;
    tbody.appendChild(tr);
  });
  table.appendChild(tbody); container.appendChild(table);
}

export default SearchEmployee;
