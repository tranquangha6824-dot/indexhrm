import Utils from './utilsModule.js';

const KEY = 'hrm_reviews_v1';

const Performance = {
  init(){ if(!localStorage.getItem(KEY)) localStorage.setItem(KEY, JSON.stringify([])); },
  _get(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },
  _save(v){ localStorage.setItem(KEY, JSON.stringify(v)); },
  addReview(employeeId, rating, feedback){ const all = this._get(); all.push({id: Utils.uid('r'), employeeId, date: new Date().toISOString(), rating, feedback}); this._save(all); },
  getAverageRating(employeeId){ const list = this._get().filter(r=>r.employeeId===employeeId); if(!list.length) return 0; return list.reduce((a,b)=>a+b.rating,0)/list.length; },
  render(container, {EmployeeDb}){
    const div = document.createElement('div'); div.innerHTML = '<h3>Performance</h3>';
    const form = document.createElement('form'); form.innerHTML = `<label>Employee ID<input name="eid" required/></label><label>Rating<select name="rating"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label><label>Feedback<textarea name="fb"></textarea></label><button class="btn">Add Review</button>`;
    div.appendChild(form);
    const list = document.createElement('div'); div.appendChild(list);
    form.addEventListener('submit', e=>{ e.preventDefault(); const fd = new FormData(form); this.addReview(fd.get('eid'), Number(fd.get('rating')), fd.get('fb')); form.reset(); renderList(); });
    function renderList(){ list.innerHTML=''; const emps = EmployeeDb.getAllEmployees(); const rows = emps.map(emp=>{ const avg = Performance.getAverageRating(emp.id); return {id: emp.id, name: emp.name, avg}; }).sort((a,b)=>b.avg-a.avg);
      const table = document.createElement('table'); table.innerHTML='<thead><tr><th>ID</th><th>Name</th><th>AvgRating</th></tr></thead>'; const tbody=document.createElement('tbody'); rows.forEach(r=>{ const tr=document.createElement('tr'); tr.innerHTML=`<td>${r.id}</td><td>${r.name}</td><td>${r.avg.toFixed(2)}</td>`; tbody.appendChild(tr); }); table.appendChild(tbody); list.appendChild(table); }
    renderList(); container.appendChild(div);
  }
};

export default Performance;
