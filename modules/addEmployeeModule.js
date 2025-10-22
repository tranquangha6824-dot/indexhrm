import Utils from './utilsModule.js';

const AddEmployee = {
  render(container, {EmployeeDb, Department, Position, Utils:U}){
    const div = document.createElement('div');
    div.innerHTML = `<h3>Add Employee</h3>`;
    const form = document.createElement('form');
    form.innerHTML = `
      <label>Name<input name="name" required /></label>
      <label>Department<select name="department"></select></label>
      <label>Position<select name="position"></select></label>
      <label>Salary<input name="salary" type="number" required /></label>
      <div class="row"><button class="btn" type="submit">Add</button></div>
      <div id="msg"></div>
    `;
    div.appendChild(form);
    container.appendChild(div);

    const deptSel = form.department;
    const posSel = form.position;
    // populate selects
    Department.getAllDepartments().forEach(d=>{
      const o = document.createElement('option'); o.value=d.id; o.textContent=d.name; deptSel.appendChild(o);
    });
    Position.getAllPositions().forEach(p=>{const o=document.createElement('option');o.value=p.id;o.textContent=p.title;posSel.appendChild(o)});

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const name = form.name.value.trim();
      const salary = Number(form.salary.value);
      const departmentId = form.department.value;
      const positionId = form.position.value;
      const msg = div.querySelector('#msg');
      if(!name || !U.validateSalary(salary)){ msg.textContent='Invalid input'; return; }
      const emp = {id: Utils.uid('e'), name, departmentId, positionId, salary, hireDate: new Date().toISOString(), bonus:0, deduction:0};
      EmployeeDb.addEmployee(emp);
      msg.textContent = 'Employee added';
      form.reset();
    });
  }
};

export default AddEmployee;
