import Utils from './utilsModule.js';

const KEY = 'hrm_employees_v1';

const EmployeeDb = {
  init(){
    const data = JSON.parse(localStorage.getItem(KEY) || 'null');
    if(!data){
      const sample = [
        {id: 'e1', name: 'Alice Nguyen', departmentId: 'd1', positionId: 'p1', salary: 1200, hireDate: new Date().toISOString(), bonus:0, deduction:0},
        {id: 'e2', name: 'Bao Tran', departmentId: 'd2', positionId: 'p2', salary: 1000, hireDate: new Date().toISOString(), bonus:0, deduction:0},
        {id: 'e3', name: 'Cam Le', departmentId: 'd1', positionId: 'p3', salary: 900, hireDate: new Date().toISOString(), bonus:0, deduction:0},
        {id: 'e4', name: 'Duc Pham', departmentId: 'd2', positionId: 'p2', salary: 1100, hireDate: new Date().toISOString(), bonus:0, deduction:0},
        {id: 'e5', name: 'Emma Ho', departmentId: 'd1', positionId: 'p1', salary: 1300, hireDate: new Date().toISOString(), bonus:0, deduction:0}
      ];
      localStorage.setItem(KEY, JSON.stringify(sample));
    }
  },
  getAllEmployees(){
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  },
  getEmployeeById(id){
    return this.getAllEmployees().find(e=>e.id===id) || null;
  },
  saveEmployees(employees){
    localStorage.setItem(KEY, JSON.stringify(employees));
  },
  addEmployee(emp){
    const all = this.getAllEmployees();
    all.push(emp);
    this.saveEmployees(all);
  },
  updateEmployee(id, updates){
    const all = this.getAllEmployees();
    const idx = all.findIndex(e=>e.id===id);
    if(idx===-1) return false;
    all[idx] = {...all[idx], ...updates};
    this.saveEmployees(all);
    return true;
  },
  deleteEmployee(id){
    const all = this.getAllEmployees().filter(e=>e.id!==id);
    this.saveEmployees(all);
  },
  filterEmployees(predicate){
    return this.getAllEmployees().filter(predicate);
  },
  sortEmployees(by='salary', dir='desc'){
    return this.getAllEmployees().slice().sort((a,b)=> dir==='desc'? b[by]-a[by]: a[by]-b[by]);
  }
};

export default EmployeeDb;
