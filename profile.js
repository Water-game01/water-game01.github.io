/* ملف اللاعب المشترك — يُحفظ في التخزين المحلي، ومعه نسخة في الذاكرة ونسخة في الرابط
   حتى يعمل داخل متصفحات التطبيقات (Gmail/واتساب) ووضع التصفح الخاص حيث يُحظر التخزين. */
const Profile = {
  KEY:'raseedak_v1_profile', _mem:null,
  /* تنظيف موحّد لكل مصدر: التخزين أو الرابط */
  clean(p){
    if(!p || typeof p!=='object') return null;
    const nick=String(p.nick||'').replace(/[<>&"'`]/g,'').trim().slice(0,14);
    if(!nick) return null;
    const depts=(typeof DEPARTMENTS!=='undefined')?DEPARTMENTS:[];
    const dept=depts.includes(p.dept)?p.dept:(depts[0]||'');
    const char=['drop','pin','flip'].includes(p.char)?p.char:'drop';
    return {nick, dept, char, code:String(p.code||'').replace(/[^A-Za-z0-9-]/g,'').slice(0,12), since:String(p.since||'').slice(0,10), fromUrl:!!p.fromUrl};
  },
  get(){
    if (this._mem) return this._mem;
    try{ const p=this.clean(JSON.parse(localStorage.getItem(this.KEY))); if(p){ this._mem=p; return p; } }catch(e){}
    try{ const p=this.clean(JSON.parse(sessionStorage.getItem(this.KEY))); if(p){ this._mem=p; return p; } }catch(e){}
    try{ const q=new URLSearchParams(location.search); const p=this.clean({nick:q.get('n'), dept:q.get('d'), char:'drop', fromUrl:true}); if(p){ this._mem=p; this.save(p); return p; } }catch(e){}
    return null;
  },
  save(p){ p=this.clean(p); if(!p) return; this._mem=p; try{ localStorage.setItem(this.KEY, JSON.stringify(p)); }catch(e){} try{ sessionStorage.setItem(this.KEY, JSON.stringify(p)); }catch(e){} },
  clear(){ this._mem=null; try{ localStorage.removeItem(this.KEY); }catch(e){} try{ sessionStorage.removeItem(this.KEY); }catch(e){} },
  /* رابط اللعب يحمل الاسم والإدارة احتياطًا */
  playUrl(p){ return 'play.html?n='+encodeURIComponent(p.nick)+'&d='+encodeURIComponent(p.dept||''); },
  require(){ const p=this.get(); if(!p){ location.replace('index.html'); } return p; }
};
