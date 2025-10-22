// Utility helpers exported as default
const Utils = {
  uid: (prefix='id')=> prefix + '_' + Math.random().toString(36).slice(2,9),
  wait: (ms=300)=> new Promise(res=>setTimeout(res, ms)),
  formatDate: (d)=> new Date(d).toLocaleDateString(),
  parseDate: (s)=> new Date(s),
  clone: (v)=> JSON.parse(JSON.stringify(v)),
  validateSalary: (v)=> !isNaN(v) && Number(v) > 0
};

export default Utils;
