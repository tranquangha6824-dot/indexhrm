const Salary = {
  render(container, {EmployeeDb}){
    const div = document.createElement('div'); div.innerHTML = '<h3>Payroll</h3>';
    const btn = document.createElement('button'); btn.className='btn'; btn.textContent='Generate Payroll';
    div.appendChild(btn);
    const out = document.createElement('div'); div.appendChild(out);
    btn.addEventListener('click', ()=>{
      const report = this.generatePayrollReport(EmployeeDb.getAllEmployees());
      out.innerHTML = ''; const table = document.createElement('table'); table.innerHTML='<thead><tr><th>ID</th><th>Name</th><th>Gross</th><th>Bonus</th><th>Deduction</th><th>Net</th></tr></thead>';
      const tbody = document.createElement('tbody'); report.forEach(r=>{ const tr=document.createElement('tr'); tr.innerHTML=`<td>${r.id}</td><td>${r.name}</td><td>${r.salary}</td><td>${r.bonus}</td><td>${r.deduction}</td><td>${r.net}</td>`; tbody.appendChild(tr); }); table.appendChild(tbody); out.appendChild(table);
    });
    container.appendChild(div);
  },
  calculateNetSalary(emp){
    return emp.salary + (emp.bonus||0) - (emp.deduction||0);
  },
  generatePayrollReport(list){
    return list.map(e=>({id:e.id,name:e.name,salary:e.salary,bonus:e.bonus||0,deduction:e.deduction||0,net:this.calculateNetSalary(e)}));
  }
};

export default Salary;
