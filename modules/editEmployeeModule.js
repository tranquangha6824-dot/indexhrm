import Utils from './utilsModule.js';

const EditEmployee = {
  render(container, {EmployeeDb, Department, Position, Utils:U}){
    const div = document.createElement('div');
    div.innerHTML = `<h3>Edit Employee</h3>`;
    const search = document.createElement('div');
    search.innerHTML = `
      <label>Search by ID or Name<input id="q" placeholder="id or name"/></label>
      <button id="load" class="btn">Load</button>
    `;
    div.appendChild(search);
    const form = document.createElement('form');
    form.style.display='none';
    form.innerHTML = `
      <label>Name<input name="name" required /></label>
      <label>Department<select name="department"></select></label>
      <label>Position<select name="position"></select></label>
      <label>Salary<input name="salary" type="number" required /></label>
      <div class="row"><button class="btn" type="submit">Save</button></div>
      <div id="msg"></div>
    `;
    div.appendChild(form);
    container.appendChild(div);

    const fillSelects = ()=>{
      const deptSel = form.department; deptSel.innerHTML=''; Department.getAllDepartments().forEach(d=>{deptSel.appendChild(new Option(d.name,d.id))});
      const posSel = form.position; posSel.innerHTML=''; Position.getAllPositions().forEach(p=>{posSel.appendChild(new Option(p.title,p.id))});
    };
    fillSelects();

    let currentId = null;

    search.querySelector('#load').addEventListener('click', ()=>{
      const q = search.querySelector('#q').value.trim();
      if(!q) return;
      const byId = EmployeeDb.getEmployeeById(q);
      const emp = byId || EmployeeDb.getAllEmployees().find(e=>e.name.toLowerCase().includes(q.toLowerCase()));
      if(!emp){ alert('Not found'); return; }
      currentId = emp.id;
      form.style.display='block';
      form.name.value = emp.name; form.salary.value=emp.salary; form.department.value=emp.departmentId; form.position.value=emp.positionId;
    });

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      if(!currentId) return;
      const updates = {name: form.name.value.trim(), salary: Number(form.salary.value), departmentId: form.department.value, positionId: form.position.value};
      if(!updates.name || !U.validateSalary(updates.salary)){ alert('Invalid'); return; }
      if(confirm('Save changes?')){
        EmployeeDb.updateEmployee(currentId, updates);
        div.querySelector('#msg').textContent='Saved';
      }
    });
  }
};

export default EditEmployee;
