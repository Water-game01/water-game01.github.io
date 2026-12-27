/* ملف اللاعب المشترك — يُحفظ في التخزين المحلي، ومعه نسخة في الذاكرة ونسخة في الرابط
   حتى يعمل داخل متصفحات التطبيقات (Gmail/واتساب) ووضع التصفح الخاص حيث يُحظر التخزين. */
const Profile = {
  KEY:'raseedak_v1_profile', _mem:null,
  get(){
    if (this._mem) return this._mem;
    try{ const p=JSON.parse(localStorage.getItem(this.KEY)); if(p&&p.nick){ this._mem=p; return p; } }catch(e){}
    try{ const p=JSON.parse(sessionStorage.getItem(this.KEY)); if(p&&p.nick){ this._mem=p; return p; } }catch(e){}
    try{ const q=new URLSearchParams(location.search); const n=(q.get('n')||'').trim(); if(n){ const p={nick:n.slice(0,14), dept:q.get('d')||'', char:'drop', fromUrl:true}; this._mem=p; this.save(p); return p; } }catch(e){}
    return null;
  },
  save(p){ this._mem=p; try{ localStorage.setItem(this.KEY, JSON.stringify(p)); }catch(e){} try{ sessionStorage.setItem(this.KEY, JSON.stringify(p)); }catch(e){} },
  clear(){ this._mem=null; try{ localStorage.removeItem(this.KEY); }catch(e){} try{ sessionStorage.removeItem(this.KEY); }catch(e){} },
  /* رابط اللعب يحمل الاسم والإدارة احتياطًا */
  playUrl(p){ return 'play.html?n='+encodeURIComponent(p.nick)+'&d='+encodeURIComponent(p.dept||''); },
  require(){ const p=this.get(); if(!p){ location.replace('index.html'); } return p; }
};
