import Utils from './utilsModule.js';

const KEY = 'hrm_users_v1';
const SESSION = 'hrm_session_v1';

// Simple password "hash" using closure (not secure, for demo)
function makeHasher(){
  const salt = 's@lt_' + Math.floor(Math.random()*1000);
  return (pwd)=> btoa(pwd + salt).slice(0,20);
}
const hash = makeHasher();

const Auth = {
  async init(){
    const users = JSON.parse(localStorage.getItem(KEY) || 'null');
    if(!users){
      const demo = [{id: 'u_admin', username: 'admin', password: hash('admin123'), role: 'admin'}];
      localStorage.setItem(KEY, JSON.stringify(demo));
    }
  },
  async register(username, password){
    await Utils.wait(200);
    if(!username || !password) return {success:false, message:'Missing fields'};
    const users = JSON.parse(localStorage.getItem(KEY) || '[]');
    if(users.find(u=>u.username===username)) return {success:false, message:'Username exists'};
    const user = {id: Utils.uid('u'), username, password: hash(password), role: 'hr'};
    users.push(user);
    localStorage.setItem(KEY, JSON.stringify(users));
    return {success:true, user};
  },
  async login(username, password){
    await Utils.wait(300);
    const users = JSON.parse(localStorage.getItem(KEY) || '[]');
    const u = users.find(x=>x.username===username && x.password===hash(password));
    if(!u) return {success:false, message:'Invalid credentials'};
    const token = Utils.uid('sess');
    localStorage.setItem(SESSION, JSON.stringify({token, username: u.username, id: u.id}));
    return {success:true, user: u};
  },
  logout(){
    localStorage.removeItem(SESSION);
  },
  getSession(){
    return JSON.parse(localStorage.getItem(SESSION) || 'null');
  }
};

Auth.init();
export default Auth;
