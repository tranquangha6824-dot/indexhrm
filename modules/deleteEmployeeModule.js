const DeleteEmployee = {
  render(container, {EmployeeDb}){
    const div = document.createElement('div');
    div.innerHTML = `<h3>Delete Employee</h3>`;
    const form = document.createElement('div');
    form.innerHTML = `
      <label>Search ID or name<input id="q" placeholder="id or name"/></label>
      <button id="find" class="btn">Find</button>
      <div id="result"></div>
    `;
    div.appendChild(form);
    container.appendChild(div);

    form.querySelector('#find').addEventListener('click', ()=>{
      const q = form.querySelector('#q').value.trim();
      const res = EmployeeDb.getEmployeeById(q) || EmployeeDb.getAllEmployees().find(e=>e.name.toLowerCase().includes(q.toLowerCase()));
      const out = form.querySelector('#result'); out.innerHTML='';
      if(!res){ out.textContent='Not found'; return; }
      const p = document.createElement('div');
      p.innerHTML = `<p>${res.name} (${res.id})</p>`;
      const btn = document.createElement('button'); btn.textContent = 'Delete'; btn.className='btn';
      btn.addEventListener('click', ()=>{
        if(confirm('Delete '+res.name+'?')){ EmployeeDb.deleteEmployee(res.id); out.textContent='Deleted'; }
      });
      p.appendChild(btn); out.appendChild(p);
    });
  }
};

export default DeleteEmployee;
