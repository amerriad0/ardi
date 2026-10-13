/* ===== حماية الدخول (واجهة فقط) =====
   enabled:false  => الدخول مغلق مؤقتاً والداشبورد بيفتح مباشرة.
   لما تبدك ترجّعه غيّرها لـ true.
   تنبيه: هاي حماية شكلية بالمتصفح. للإنتاج لازم تحقق حقيقي من السيرفر. */
window.ARDI_AUTH = {
  enabled: false,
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
