/* ملف اللاعب المشترك بين اللعبتين — يُنشأ بعد مسح البطاقة وكتابة الاسم */
const Profile = {
  KEY:'raseedak_v1_profile',
  get(){ try{ return JSON.parse(localStorage.getItem(this.KEY)); }catch(e){ return null; } },
  save(p){ try{ localStorage.setItem(this.KEY, JSON.stringify(p)); }catch(e){} },
  clear(){ try{ localStorage.removeItem(this.KEY); }catch(e){} },
  /* يُعيد الزائر إلى مسح البطاقة إن لم يسجّل بعد */
  require(){ const p=this.get(); if(!p){ location.replace('index.html'); } return p; }
};
