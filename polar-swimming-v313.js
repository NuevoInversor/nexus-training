(() => {
  const POLAR_SWIM_ID='103';

  function normalizeSwimming(){
    try{
      if(typeof activities==='undefined' || !Array.isArray(activities)) return false;
      let changed=false;
      for(const a of activities){
        if(String(a?.polar?.sportId||'')!==POLAR_SWIM_ID) continue;
        if(a.type!=='swim'){
          a.type='swim';
          changed=true;
        }
      }
      if(!changed) return false;
      if(typeof save==='function' && typeof STORAGE!=='undefined') save(STORAGE.activities,activities);
      try{ if(typeof renderHistory==='function') renderHistory(); }catch(_){}
      return true;
    }catch(e){
      console.warn('Nexus swimming Polar mapping:',e);
      return false;
    }
  }

  function refresh(){ normalizeSwimming(); }

  window.addEventListener('nexus:profile-selected',()=>setTimeout(refresh,120));
  window.addEventListener('nexus:polar-synced',()=>setTimeout(refresh,120));
  window.addEventListener('nexus:boot-complete',()=>setTimeout(refresh,120));
  window.addEventListener('focus',()=>setTimeout(refresh,120));
  document.addEventListener('visibilitychange',()=>{
    if(document.visibilityState==='visible') setTimeout(refresh,120);
  });

  refresh();
  let n=0;
  const fast=setInterval(()=>{
    refresh();
    if(++n>=16) clearInterval(fast);
  },500);
})();