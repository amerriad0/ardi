/* مصادقة توضيحية داخل المتصفح فقط؛ ليست آلية أمان للإنتاج. */
window.ARDI_AUTH = {
  enabled: true,
  demoUser: 'admin',
  demoPass: 'ardi2026',
  key: 'ardi-session',
  login(u, p){
    if(u === this.demoUser && p === this.demoPass){
      sessionStorage.setItem(this.key, JSON.stringify({user:u, role:'مدير النظام', at:Date.now()}));
      return true;
    }
    return false;
  },
  session(){
    if(!this.enabled) return {user:'admin', role:'مدير النظام'};
    try{ return JSON.parse(sessionStorage.getItem(this.key)); }catch(e){ return null; }
  },
  require(){ if(this.enabled && !this.session()) location.replace('login.html'); },
  logout(){ sessionStorage.removeItem(this.key); location.replace(this.enabled ? 'login.html' : 'index.html'); }
};
