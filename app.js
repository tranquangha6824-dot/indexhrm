// Main app bootstrap: import modules and wire menu routing
import Auth from './modules/authModule.js';
import EmployeeDb from './modules/employeeDbModule.js';
import AddEmployee from './modules/addEmployeeModule.js';
import EditEmployee from './modules/editEmployeeModule.js';
import DeleteEmployee from './modules/deleteEmployeeModule.js';
import SearchEmployee from './modules/searchEmployeeModule.js';
import Department from './modules/departmentModule.js';
import Position from './modules/positionModule.js';
import Salary from './modules/salaryModule.js';
import Attendance from './modules/attendanceModule.js';
import Leave from './modules/leaveModule.js';
import Performance from './modules/performanceModule.js';
import Utils from './modules/utilsModule.js';

const modulesMap = {
  dashboard: {render: showDashboard, title: 'Dashboard'},
  addEmployee: AddEmployee,
  editEmployee: EditEmployee,
  deleteEmployee: DeleteEmployee,
  searchEmployee: SearchEmployee,
  departments: Department,
  positions: Position,
  salary: Salary,
  attendance: Attendance,
  leave: Leave,
  performance: Performance,
  settings: {render: showSettings, title: 'Settings'}
};

const contentEl = document.getElementById('content');
const pageTitle = document.getElementById('pageTitle');
const userInfo = document.getElementById('userInfo');

async function init(){
  // init DBs
  EmployeeDb.init();
  Department.init();
  Position.init();
  Attendance.init();
  Leave.init();
  Performance.init();

  // auth check
  const session = Auth.getSession();
  if(!session){
    await renderLogin();
    return;
  }
  userInfo.textContent = 'Hello, ' + session.username;
  wireMenu();
  navigate('dashboard');
}

function wireMenu(){
  document.querySelectorAll('#menu li').forEach(li=>{
    li.addEventListener('click', ()=>{
      const mod = li.dataset.module;
      // manage active menu state
      document.querySelectorAll('#menu li').forEach(x=>x.classList.remove('active'));
      if(li.id !== 'logoutBtn') li.classList.add('active');
      if(mod) navigate(mod);
      if(li.id==='logoutBtn') handleLogout();
    });
  });
}

function navigate(moduleKey){
  const mod = modulesMap[moduleKey];
  pageTitle.textContent = mod.title || moduleKey;
  contentEl.innerHTML = '';
  // set active menu item
  document.querySelectorAll('#menu li').forEach(x=>{ if(x.dataset.module===moduleKey) x.classList.add('active'); else x.classList.remove('active'); });
  if(mod && typeof mod.render === 'function'){
    mod.render(contentEl, {EmployeeDb, Department, Position, Attendance, Leave, Performance, Utils, Auth, reloadDashboard: showDashboard});
  } else if(modulesMap[moduleKey]){
    // object with render provided
  } else {
    contentEl.textContent = 'Module not found';
  }
}

function showDashboard(container){
  const el = document.createElement('div');
  const employees = EmployeeDb.getAllEmployees();
  el.innerHTML = `<h3>Overview</h3>
    <p>Total employees: ${employees.length}</p>`;
  container.appendChild(el);
}

function showSettings(container){
  container.innerHTML = '<h3>Settings</h3><p>Simple settings placeholder</p>';
}

async function renderLogin(){
  pageTitle.textContent = 'Login';
  contentEl.innerHTML = '';
  const div = document.createElement('div');
  div.innerHTML = `
    <h3>Sign in</h3>
    <form id="loginForm">
      <label>Username<input name="username" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      <div class="row"><button class="btn" type="submit">Login</button><button type="button" id="toRegister" class="btn secondary">Register</button></div>
    </form>
    <div id="loginMsg"></div>
  `;
  contentEl.appendChild(div);

  document.getElementById('loginForm').addEventListener('submit', async (e)=>{
    e.preventDefault();
    const f = e.target;
    const res = await Auth.login(f.username.value, f.password.value);
    const msg = document.getElementById('loginMsg');
    if(res.success){
      userInfo.textContent = 'Hello, ' + res.user.username;
      wireMenu();
      navigate('dashboard');
    } else {
      msg.textContent = res.message;
    }
  });

  document.getElementById('toRegister').addEventListener('click', ()=>{
    renderRegister();
  });
}

function renderRegister(){
  pageTitle.textContent = 'Register';
  contentEl.innerHTML = '';
  const div = document.createElement('div');
  div.innerHTML = `
    <h3>Register</h3>
    <form id="regForm">
      <label>Username<input name="username" required /></label>
      <label>Password<input name="password" type="password" required /></label>
      <div class="row"><button class="btn" type="submit">Register</button><button type="button" id="toLogin" class="btn secondary">Back to Login</button></div>
    </form>
    <div id="regMsg"></div>
  `;
  contentEl.appendChild(div);
  document.getElementById('regForm').addEventListener('submit', async e=>{
    e.preventDefault();
    const f = e.target;
    const res = await Auth.register(f.username.value, f.password.value);
    const msg = document.getElementById('regMsg');
    if(res.success){
      // try auto-login
      const loginRes = await Auth.login(f.username.value, f.password.value);
      if(loginRes.success){
        userInfo.textContent = 'Hello, ' + loginRes.user.username;
        wireMenu();
        navigate('dashboard');
      } else {
        msg.textContent = 'Registered. Auto-login failed; please login manually.';
      }
    } else {
      msg.textContent = res.message || 'Registration failed';
    }
  });
  document.getElementById('toLogin').addEventListener('click', ()=>renderLogin());
}

function handleLogout(){
  Auth.logout();
  userInfo.textContent = '';
  renderLogin();
}

// start
init();
