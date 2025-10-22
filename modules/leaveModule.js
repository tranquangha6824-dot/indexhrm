import Utils from './utilsModule.js';

const KEY = 'hrm_leaves_v1';

const Leave = {
  init(){
    const cur = JSON.parse(localStorage.getItem(KEY) || 'null');
    if(!cur) localStorage.setItem(KEY, JSON.stringify([]));
  },
  _get(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },
  _save(v){ localStorage.setItem(KEY, JSON.stringify(v)); },
  requestLeave(employeeId, startDate, endDate, type='annual'){
    const leaves = this._get();
    const id = Utils.uid('lv');
    leaves.push({id, employeeId, startDate, endDate, type, status:'pending'}); this._save(leaves); return id;
  },
  approveLeave(leaveId){ const all = this._get(); const idx = all.findIndex(l=>l.id===leaveId); if(idx===-1) return false; all[idx].status='approved'; this._save(all); return true; },
  getLeaveBalance(employeeId){ // default 20 days minus approved
    const all = this._get().filter(l=>l.employeeId===employeeId && l.status==='approved');
    const used = all.reduce((acc,l)=>{ const s=new Date(l.startDate); const e=new Date(l.endDate); acc += ( (e - s)/86400000 ) + 1; return acc; },0);
    return 20 - used;
  },
  render(container){
    const div = document.createElement('div'); div.innerHTML = '<h3>Leaves</h3>';
    const form = document.createElement('form'); form.innerHTML = `<label>Employee ID<input name="eid" required/></label><label>From<input name="from" type="date" required/></label><label>To<input name="to" type="date" required/></label><label>Type<select name="type"><option value="annual">Annual</option><option value="sick">Sick</option></select></label><button class="btn">Request</button>`;
    div.appendChild(form);
    const list = document.createElement('div'); div.appendChild(list);
    const refresh = ()=>{ list.innerHTML=''; this._get().forEach(l=>{ const r=document.createElement('div'); r.innerHTML=`${l.employeeId} ${l.startDate}..${l.endDate} [${l.type}] - ${l.status} <button data-id="${l.id}" class="btn">Approve</button>`; list.appendChild(r); }); };
    form.addEventListener('submit', e=>{ e.preventDefault(); const fd = new FormData(form); this.requestLeave(fd.get('eid'), fd.get('from'), fd.get('to'), fd.get('type')); form.reset(); refresh(); });
    list.addEventListener('click', e=>{ const id = e.target.dataset.id; if(id){ this.approveLeave(id); refresh(); } });
    refresh(); container.appendChild(div);
  }
};

export default Leave;
