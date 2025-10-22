import Utils from './utilsModule.js';

const KEY = 'hrm_attendance_v1';

const Attendance = {
  init(){
    const cur = JSON.parse(localStorage.getItem(KEY) || 'null');
    if(!cur) localStorage.setItem(KEY, JSON.stringify([]));
  },
  _get(){ return JSON.parse(localStorage.getItem(KEY) || '[]'); },
  _save(v){ localStorage.setItem(KEY, JSON.stringify(v)); },
  checkIn(employeeId){
    const arr = this._get();
    const today = new Date().toISOString().slice(0,10);
    arr.push({date: today, employeeId, checkIn: new Date().toISOString(), checkOut: null});
    this._save(arr);
  },
  checkOut(employeeId){
    const arr = this._get();
    const today = new Date().toISOString().slice(0,10);
    const rec = arr.slice().reverse().find(r=>r.employeeId===employeeId && r.date===today && !r.checkOut);
    if(rec) rec.checkOut = new Date().toISOString();
    this._save(arr);
  },
  getAttendanceReport(employeeId, fromDate, toDate){
    const arr = this._get();
    const from = fromDate? new Date(fromDate): new Date('1970-01-01');
    const to = toDate? new Date(toDate): new Date();
    return arr.filter(r=> r.employeeId===employeeId && new Date(r.date) >= from && new Date(r.date) <= to);
  },
  totalHours(records){
    return records.reduce((acc,r)=>{ if(r.checkIn && r.checkOut){ const s = new Date(r.checkIn); const e = new Date(r.checkOut); acc += (e - s)/36e5; } return acc; },0);
  },
  render(container, {EmployeeDb}){
    const div = document.createElement('div'); div.innerHTML='<h3>Attendance</h3>';
    const form = document.createElement('div'); form.innerHTML = `<label>Employee ID<input id="eid"/></label><button id="in" class="btn">Check In</button><button id="out" class="btn secondary">Check Out</button><button id="report" class="btn">Report</button><div id="out"></div>`;
    div.appendChild(form); container.appendChild(div);
    form.querySelector('#in').addEventListener('click', ()=>{ const id=form.querySelector('#eid').value.trim(); if(!id) return alert('Enter id'); this.checkIn(id); alert('Checked in'); });
    form.querySelector('#out').addEventListener('click', ()=>{ const id=form.querySelector('#eid').value.trim(); if(!id) return alert('Enter id'); this.checkOut(id); alert('Checked out'); });
    form.querySelector('#report').addEventListener('click', ()=>{ const id=form.querySelector('#eid').value.trim(); const recs = this.getAttendanceReport(id); const o = form.querySelector('#out'); o.innerHTML=''; if(!recs.length) { o.textContent='No records'; return;} recs.forEach(r=>{ const p=document.createElement('div'); p.textContent=`${r.date} in:${r.checkIn?new Date(r.checkIn).toLocaleTimeString():'-'} out:${r.checkOut?new Date(r.checkOut).toLocaleTimeString():'-'}`; o.appendChild(p); }); const h = this.totalHours(recs); o.appendChild(document.createElement('hr')); o.appendChild(Object.assign(document.createElement('div'),{textContent:'Total hours: '+h.toFixed(2)})); });
  }
};

export default Attendance;
