import Utils from './utilsModule.js';

const KEY = 'hrm_departments_v1';

const Department = {
  init(){
    const cur = JSON.parse(localStorage.getItem(KEY) || 'null');
    if(!cur){
      const sample = [{id:'d1', name:'Engineering', managerId:null},{id:'d2', name:'Sales', managerId:null}];
      localStorage.setItem(KEY, JSON.stringify(sample));
    }
  },
  getAllDepartments(){
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  },
  addDepartment(name){
    const all = this.getAllDepartments();
    const dep = {id: Utils.uid('d'), name, managerId:null};
    all.push(dep); localStorage.setItem(KEY, JSON.stringify(all));
  },
  editDepartment(id, newName){
    const all = this.getAllDepartments();
    const idx = all.findIndex(d=>d.id===id); if(idx===-1) return false; all[idx].name=newName; localStorage.setItem(KEY, JSON.stringify(all)); return true;
  },
  deleteDepartment(id){
    const all = this.getAllDepartments().filter(d=>d.id!==id); localStorage.setItem(KEY, JSON.stringify(all));
  }
};

// render UI for departments
Department.render = function(container){
  const div = document.createElement('div'); div.innerHTML='<h3>Departments</h3>';
  const list = document.createElement('div');
  const refresh = ()=>{ list.innerHTML=''; this.getAllDepartments().forEach(d=>{ const r=document.createElement('div'); r.innerHTML=`<b>${d.name}</b> <button class="btn" data-id="${d.id}">Edit</button> <button class="btn secondary" data-del="${d.id}">Delete</button>`; list.appendChild(r); }); };
  refresh();
  const form = document.createElement('form'); form.innerHTML=`<label>Name<input name="name" required/></label><button class="btn">Add</button>`;
  form.addEventListener('submit', e=>{ e.preventDefault(); this.addDepartment(form.name.value); form.reset(); refresh(); });
  div.appendChild(form); div.appendChild(list); container.appendChild(div);
  list.addEventListener('click', (e)=>{ const id = e.target.dataset.id; if(id){ const newName = prompt('New name'); if(newName) { this.editDepartment(id,newName); refresh(); } } const del = e.target.dataset.del; if(del){ if(confirm('Delete?')){ this.deleteDepartment(del); refresh(); } } });
};

export default Department;
