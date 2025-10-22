import Utils from './utilsModule.js';

const KEY = 'hrm_positions_v1';

const Position = {
  init(){
    const cur = JSON.parse(localStorage.getItem(KEY) || 'null');
    if(!cur){
      const sample = [{id:'p1', title:'Developer', description:'Writes code', salaryBase:1000},{id:'p2', title:'Sales Rep', description:'Sells', salaryBase:900},{id:'p3', title:'Designer', description:'Designs', salaryBase:950}];
      localStorage.setItem(KEY, JSON.stringify(sample));
    }
  },
  getAllPositions(){
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  },
  addPosition(title, desc, salaryBase=0){
    const all = this.getAllPositions(); const pos = {id: Utils.uid('p'), title, description:desc, salaryBase}; all.push(pos); localStorage.setItem(KEY, JSON.stringify(all));
  },
  editPosition(id, updates){
    const all = this.getAllPositions(); const idx = all.findIndex(p=>p.id===id); if(idx===-1) return false; all[idx] = {...all[idx], ...updates}; localStorage.setItem(KEY, JSON.stringify(all)); return true;
  },
  deletePosition(id){
    const all = this.getAllPositions().filter(p=>p.id!==id); localStorage.setItem(KEY, JSON.stringify(all));
  }
};

Position.render = function(container){
  const div = document.createElement('div'); div.innerHTML = '<h3>Positions</h3>';
  const list = document.createElement('div');
  const refresh = ()=>{ list.innerHTML=''; this.getAllPositions().forEach(p=>{ const r=document.createElement('div'); r.innerHTML=`<b>${p.title}</b> <button class="btn" data-id="${p.id}">Edit</button> <button class="btn secondary" data-del="${p.id}">Delete</button>`; list.appendChild(r); }); };
  refresh();
  const form = document.createElement('form'); form.innerHTML=`<label>Title<input name="title" required/></label><label>Desc<input name="desc"/></label><label>Base salary<input name="base" type="number"/></label><button class="btn">Add</button>`;
  form.addEventListener('submit', e=>{ e.preventDefault(); this.addPosition(form.title.value, form.desc.value, Number(form.base.value||0)); form.reset(); refresh(); });
  div.appendChild(form); div.appendChild(list); container.appendChild(div);
  list.addEventListener('click', (e)=>{ const id = e.target.dataset.id; if(id){ const newName = prompt('New title'); if(newName) { this.editPosition(id,{title:newName}); refresh(); } } const del = e.target.dataset.del; if(del){ if(confirm('Delete?')){ this.deletePosition(del); refresh(); } } });
};

export default Position;
