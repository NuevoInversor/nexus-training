(() => {
  const VERSION='v3.12';
  const ID='transicion-navidena-2026-12-21';
  const START='2026-12-21';
  const END='2026-12-27';
  const REVISION='christmas-transition-v1';

  const clone=x=>JSON.parse(JSON.stringify(x));
  const iso=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
  const esc2=s=>typeof esc==='function'?esc(s):String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));

  function isDavid(){
    const gate=document.getElementById('profileGate');
    const btn=document.getElementById('profileSwitchBtn');
    return !!btn && btn.textContent.trim()==='David' && (!gate || gate.classList.contains('hidden'));
  }
  function activeDate(){const d=iso();return d>=START&&d<=END;}

  function E(key,name,unit,rest,sets,reps,rir,weight,note=''){
    return {
      key,name,unit,rest,sets,reps,
      weeklySets:{'1':sets},
      weeklyReps:{'1':reps},
      weeklyRir:{'1':rir},
      weeklyWeight:{'1':weight},
      weeklyTargetNote:{'1':note},
      programNote:note
    };
  }

  const ROUTINES=[
    {id:'dia-2',name:'Lower A',emphasis:'Reintroducción controlada de piernas · gimnasio habitual · RIR 4',_nexusChristmasRevision:REVISION,exercises:[
      E('sentadilla-trasera','Sentadilla trasera','kg/lado',120,2,'6','4','20-22,5','Recuperación activa. Si persisten agujetas importantes o hay dolor al calentar, reducir u omitir piernas y priorizar movilidad.'),
      E('prensa-inclinada','Prensa inclinada','kg/lado',120,2,'8','4','25-30','Mantener RIR 4; no buscar fatiga residual antes de la carrera del 24/12.'),
      E('extension-cuadriceps','Extensión de cuádriceps','kg',90,2,'12','4','25','Sin acercarse al fallo.'),
      E('curl-femoral-tumbado','Curl femoral tumbado','kg',90,2,'8','4','20','Mantener margen; si hay molestias residuales, reducir volumen.'),
      E('gemelos-sentado','Gemelos sentado','kg',90,2,'12','4','Carga ligera','Objetivo 1-2 series. La segunda es opcional; realizar solo si los gemelos están recuperados.'),
      E('pallof-press','Pallof Press','kg',60,2,'12/lado','técnico','10-12,5','Ejecución controlada.'),
      E('plancha','Plancha abdominal','',60,2,'45 s','técnico','Sin carga','Sin llegar al fallo.')
    ]},

    {id:'dia-1',name:'Upper A',emphasis:'18 series · gimnasio habitual · RIR 3 · sin progresar cargas',_nexusChristmasRevision:REVISION,exercises:[
      E('press-banca','Press banca con barra','kg/lado',120,4,'6','3','16,25','No subir cargas esta semana.'),
      E('remo-maquina','Remo pecho apoyado / máquina','kg/lado',120,4,'8','3','30','Mantener RIR 3.'),
      E('press-inclinado','Press inclinado con mancuernas','kg manc.',120,3,'8','3','20','Dar prioridad a colocar las mancuernas con seguridad.'),
      E('jalon-neutro','Jalón al pecho agarre neutro','kg',120,3,'10','3','Mantener técnica limpia; no buscar repeticiones extra.'),
      E('curl-biceps','Curl bíceps en banco inclinado','kg manc.',90,2,'10','3','No progresar carga esta semana.'),
      E('extension-triceps-polea','Extensión de tríceps en polea','kg',90,2,'10','3','No progresar carga esta semana.')
    ]},

    {id:'dia-3',name:'Upper B · Pueblo',emphasis:'17 series · material del pueblo · RIR 3 · cargas a determinar',_nexusChristmasRevision:REVISION,exercises:[
      E('jalon-polea-alta-pueblo','Jalón al pecho en polea alta','kg',120,4,'10','3','Por determinar','Las cargas de las máquinas del pueblo no equivalen a las del gimnasio. Ajustar el peso para RIR 3 y registrar la carga real.'),
      E('press-militar-mancuernas-pueblo','Press militar con mancuernas','kg manc.',120,3,'8-10','3','Por determinar','Ajustar carga a RIR 3 y registrar el peso real utilizado.'),
      E('remo-unilateral-mancuerna-pueblo','Remo unilateral con mancuerna','kg manc.',120,3,'10/lado','3','Por determinar','Ajustar carga a RIR 3; registrar el peso real para futuras sesiones en el pueblo.'),
      E('press-inclinado-mancuernas-pueblo','Press inclinado con mancuernas','kg manc.',120,3,'8-10','3','Por determinar','Ajustar carga a RIR 3; priorizar colocación segura.'),
      E('press-cerrado-flexiones-pueblo','Press cerrado con barra / flexiones','kg / corporal',90,2,'10','3','Según variante','Usar press cerrado solo si existe soporte seguro para colocar y descargar la barra. Si no, realizar flexiones a RIR 3.'),
      E('facepull-polea-alta-pueblo','Face Pull en polea alta','kg',90,2,'15','3','Por determinar','Ajustar carga a RIR 3 y registrar la carga real de la polea.')
    ]}
  ];

  const PLAN={
    id:ID,
    name:'Transición navideña',
    startDate:START,
    endDate:END,
    weekDates:{'1':START},
    weeklyRir:{'1':'Lower A RIR 4 · Upper A RIR 3 · Upper B RIR 3'},
    exerciseRir:{},
    revision:REVISION,
    progressionRule:'Bloque independiente posterior al Mesociclo 4. Reintroducir piernas tras la media maratón, mantener hipertrofia del tren superior y adaptar el trabajo al material disponible en el pueblo. No iniciar todavía el Mesociclo 5.',
    deloadGuidelines:'No recuperar sesiones omitidas. Sin Especialización, Lower B, C1 ni C3 esta semana. La carrera navideña del 24/12 sustituye al cardio planificado. Ajustar el siguiente bloque según fatiga y la carrera navideña del 31/12.'
  };
  ROUTINES.forEach(r=>r.exercises.forEach(e=>{PLAN.exerciseRir[e.key]=clone(e.weeklyRir);}));

  const SCHEDULE=[
    ['Lun 21/12','Lower A · gimnasio habitual · RIR 4'],
    ['Mar 22/12','Upper A · gimnasio habitual · 18 series · RIR 3'],
    ['Mié 23/12','Descanso / desplazamiento al pueblo'],
    ['Jue 24/12','Carrera navideña · 5-6 km · Z2 · RPE 3-4'],
    ['Vie 25/12','Descanso'],
    ['Sáb 26/12','Upper B · casa del pueblo · 17 series · RIR 3'],
    ['Dom 27/12','Descanso o caminata suave']
  ];

  const ACTIVITIES=[
    {
      key:'christmas-run',date:'2026-12-24',label:'Carrera navideña',icon:'run',types:['run'],duration:'5-6 km',
      detail:'Z2 · RPE 3-4 · ritmo orientativo 6:15-6:45/km, subordinado a pulsaciones, terreno y sensaciones.',
      notes:'Carrera popular 5-6 km. Objetivo: disfrutar sin buscar marca ni esprint final. Si hay molestias musculares de la media maratón o de Lower A, reducir intensidad o caminar. Sustituye al cardio planificado; no añadir C1 ni C3 esta semana.'
    },
    {
      key:'walk',date:'2026-12-27',label:'Caminata suave opcional',icon:'walk',types:['walk'],duration:'',
      detail:'Solo como recuperación activa; también puede ser descanso completo.',
      notes:'Domingo de recuperación. Caminata suave opcional, sin objetivo de distancia ni ritmo. No recuperar sesiones omitidas.'
    }
  ];

  function buildRoutines(){return clone(ROUTINES);}

  function persist(){
    try{
      if(typeof save==='function'&&typeof STORAGE!=='undefined'){
        save(STORAGE.plan,plan);
        save(STORAGE.routines,routines);
      }else if(typeof STORAGE!=='undefined'){
        localStorage.setItem(STORAGE.plan,JSON.stringify(plan));
        localStorage.setItem(STORAGE.routines,JSON.stringify(routines));
      }
    }catch(_){}
  }

  function validState(){
    if(typeof plan==='undefined'||typeof routines==='undefined'||!Array.isArray(routines))return false;
    if(plan?.id!==ID||plan?.revision!==REVISION||routines.length!==ROUTINES.length)return false;
    return ROUTINES.every((r,i)=>{
      const cur=routines[i];
      if(cur?.id!==r.id||cur?._nexusChristmasRevision!==REVISION||cur.exercises?.length!==r.exercises.length)return false;
      return r.exercises.every((e,j)=>{
        const q=cur.exercises[j];
        return q?.key===e.key&&Number(q?.sets)===Number(e.sets)&&String(q?.reps)===String(e.reps)&&String(q?.weeklyWeight?.['1']??'')===String(e.weeklyWeight?.['1']??'')&&String(q?.weeklyRir?.['1']??'')===String(e.weeklyRir?.['1']??'');
      });
    });
  }

  function forceState(){
    if(typeof plan==='undefined'||typeof routines==='undefined')return;
    plan=clone(PLAN);
    routines=buildRoutines();
    persist();
  }

  function activate(){
    if(!isDavid()||!activeDate()||typeof plan==='undefined'||typeof routines==='undefined')return false;
    if(!validState())forceState();
    return true;
  }

  function patchCurrentWeekWorkout(){
    if(typeof getCurrentWeekWorkout!=='function'||getCurrentWeekWorkout.__nexusChristmasV312)return;
    const original=getCurrentWeekWorkout;
    getCurrentWeekWorkout=function(routineId){
      if(plan?.id===ID){
        return (workouts||[]).find(w=>w?.planId===ID&&w?.routineId===routineId&&Number(w?.mesocycleWeek)===1)||null;
      }
      return original.apply(this,arguments);
    };
    getCurrentWeekWorkout.__nexusChristmasV312=true;
  }

  function latestPriorExercise(routineId,key){
    try{
      const list=(workouts||[])
        .filter(w=>w?.planId!==ID&&w?.finishedAt&&w?.exercises?.some(e=>e.key===key))
        .slice()
        .sort((a,b)=>new Date(b.finishedAt||b.startedAt||0)-new Date(a.finishedAt||a.startedAt||0));
      const same=list.find(w=>w.routineId===routineId);
      const w=same||list[0];
      return w?.exercises?.find(e=>e.key===key)||null;
    }catch(_){return null;}
  }

  function patchPrevious(){
    if(typeof previousWeekExercise!=='function'||previousWeekExercise.__nexusChristmasV312)return;
    const original=previousWeekExercise;
    previousWeekExercise=function(routineId,key,currentWeek){
      if(plan?.id===ID&&Number(currentWeek)===1)return latestPriorExercise(routineId,key)||original.apply(this,arguments);
      return original.apply(this,arguments);
    };
    previousWeekExercise.__nexusChristmasV312=true;
  }

  function patchRepRanges(){
    if(typeof getTargetRepRange!=='function'||getTargetRepRange.__nexusChristmasV312)return;
    const original=getTargetRepRange;
    getTargetRepRange=function(key,week,fallback=''){
      if(plan?.id===ID){
        let e=null;
        try{e=activeWorkout?.exercises?.find(x=>x.key===key)||null;}catch(_){}
        if(!e){
          try{for(const r of routines||[]){const q=r.exercises?.find(x=>x.key===key);if(q){e=q;break;}}}catch(_){}
        }
        const v=e?.weeklyReps?.['1']??e?.targetReps??e?.reps;
        if(v!==undefined&&v!==null&&String(v)!=='')return String(v);
      }
      return original.apply(this,arguments);
    };
    getTargetRepRange.__nexusChristmasV312=true;
  }

  function patchStart(){
    if(typeof startWorkout!=='function'||startWorkout.__nexusChristmasV312)return;
    const original=startWorkout;
    startWorkout=function(routineId){
      if(isDavid()&&activeDate()){
        activate();
        if(!ROUTINES.some(r=>r.id===routineId)){
          if(typeof toast==='function')toast('Esta sesión no está programada durante la transición navideña');
          return;
        }
        try{
          if(activeWorkout&&activeWorkout.planId!==ID){
            const hasRecorded=(activeWorkout.exercises||[]).some(e=>(e.sets||[]).some(s=>{
              const reps=String(s?.reps??'').trim()!=='';
              const rir=String(s?.rir??'').trim()!=='';
              const weight=e?.unit==='peso corporal'||String(s?.weight??'').trim()!=='';
              return s?.completed||s?.completedAt||(reps&&rir&&weight);
            }));
            if(!hasRecorded){
              activeWorkout=null;
              localStorage.removeItem(STORAGE.active);
            }
          }
        }catch(_){}
      }
      return original.apply(this,arguments);
    };
    startWorkout.__nexusChristmasV312=true;
  }

  function patchCardio(){
    if(typeof getCardioNexusSession!=='function'||getCardioNexusSession.__nexusChristmasV312)return;
    const original=getCardioNexusSession;
    getCardioNexusSession=function(week,session){
      if(isDavid()&&activeDate()&&plan?.id===ID)return null;
      return original.apply(this,arguments);
    };
    getCardioNexusSession.__nexusChristmasV312=true;
  }

  function activityDone(item){
    try{return (activities||[]).some(a=>a?.date===item.date&&item.types.includes(a?.type));}
    catch(_){return false;}
  }

  window.openChristmasTransitionActivity=function(key){
    const item=ACTIVITIES.find(x=>x.key===key);
    if(!item||typeof openActivityModal!=='function')return;
    openActivityModal();
    const d=document.getElementById('activityDateInput');
    const t=document.getElementById('activityTypeInput');
    const du=document.getElementById('activityDurationInput');
    const n=document.getElementById('activityNotesInput');
    const cn=document.getElementById('cardioNexusToggle');
    if(d)d.value=item.date;
    if(t)t.value=item.key==='christmas-run'?'run':item.key;
    if(du)du.value=item.duration;
    if(n)n.value=item.notes;
    if(cn)cn.checked=false;
    try{if(typeof renderCardioNexusPreview==='function')renderCardioNexusPreview();}catch(_){}
  };

  function ensureProgramCard(){
    if(!isDavid()||!activeDate()){
      document.getElementById('nexusDavidChristmasCard')?.remove();
      return;
    }
    const base=document.getElementById('mesocycleSummary')?.closest('.card');
    if(!base)return;
    let card=document.getElementById('nexusDavidChristmasCard');
    if(!card){
      card=document.createElement('div');
      card.id='nexusDavidChristmasCard';
      card.className='card';
      base.insertAdjacentElement('afterend',card);
    }
    card.innerHTML=`
      <div class="eyebrow" style="color:#2563eb">Semana activa · 21-27 dic</div>
      <h3 style="margin:5px 0 7px">Transición navideña</h3>
      <div class="muted small">Bloque independiente posterior al Mesociclo 4 · no inicia Mesociclo 5.</div>
      <div class="small" style="margin-top:9px"><strong>Objetivo:</strong> reintroducir piernas, mantener hipertrofia Upper y adaptar cargas al material del pueblo.</div>
      <div class="small" style="margin-top:8px"><strong>Reglas:</strong> sin Especialización, Lower B, C1 ni C3 · no recuperar sesiones omitidas · registrar cargas reales del pueblo.</div>
      <div class="small" style="margin-top:10px">${SCHEDULE.map(([d,x])=>`<div style="margin-top:4px"><strong>${esc2(d)}:</strong> ${esc2(x)}</div>`).join('')}</div>
    `;
    const pill=document.getElementById('routineList')?.closest('.card')?.querySelector('.pill');
    if(pill)pill.textContent='3 días fuerza';
  }

  function ensureActivityCard(){
    if(!isDavid()||!activeDate()){
      document.getElementById('nexusChristmasActivityCard')?.remove();
      return;
    }
    const lastCard=document.getElementById('lastWorkoutHome')?.closest('.card');
    if(!lastCard)return;
    let card=document.getElementById('nexusChristmasActivityCard');
    if(!card){
      card=document.createElement('div');
      card.id='nexusChristmasActivityCard';
      card.className='card nexus-cardio-week';
      lastCard.insertAdjacentElement('beforebegin',card);
    }
    card.innerHTML=`
      <div class="nexus-cardio-week-head">
        <div><h3 style="margin:0">Actividad de la semana</h3><div class="muted small" style="margin-top:3px">La carrera del 24 sustituye al cardio planificado</div></div>
        <span class="pill">2 opciones</span>
      </div>
      <div class="nexus-cardio-week-list">
        ${ACTIVITIES.map(item=>{
          const done=activityDone(item);
          const icon=typeof svgIcon==='function'?svgIcon(item.icon):'';
          return `<div class="nexus-cardio-session">
            <div class="nexus-cardio-session-icon">${icon}</div>
            <div>
              <div class="nexus-cardio-session-title">${esc2(item.label)}</div>
              <div class="nexus-cardio-session-training">${item.duration?esc2(item.duration)+' · ':''}${esc2(item.detail)}</div>
              <div class="small muted" style="margin-top:3px">${esc2(item.date.split('-').reverse().join('/'))}</div>
            </div>
            <div class="nexus-cardio-session-meta ${done?'nexus-cardio-done':''}">
              ${done?'✓ Hecho':`<button class="btn btn-secondary" style="padding:7px 9px;font-size:10px" onclick="openChristmasTransitionActivity('${item.key}')">Registrar</button>`}
            </div>
          </div>`;
        }).join('')}
      </div>
    `;
  }

  function patchRenderHome(){
    if(typeof renderHome!=='function'||renderHome.__nexusChristmasV312)return;
    const original=renderHome;
    renderHome=function(){
      if(isDavid()&&activeDate())activate();
      const result=original.apply(this,arguments);
      try{
        if(plan?.id===ID)document.getElementById('nexusCardioWeekCard')?.remove();
        ensureProgramCard();
        ensureActivityCard();
      }catch(_){}
      return result;
    };
    renderHome.__nexusChristmasV312=true;
  }

  function tick(){
    patchCurrentWeekWorkout();
    patchPrevious();
    patchRepRanges();
    patchStart();
    patchCardio();
    patchRenderHome();
    if(isDavid()&&activeDate())activate();
    if(plan?.id===ID)document.getElementById('nexusCardioWeekCard')?.remove();
    ensureProgramCard();
    ensureActivityCard();
  }

  function boot(){
    tick();
    let n=0;
    const fast=setInterval(()=>{tick();if(++n>=24)clearInterval(fast);},500);
    setInterval(tick,30000);
    window.addEventListener('focus',()=>setTimeout(tick,80));
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(tick,80);});
    window.addEventListener('nexus:profile-selected',()=>setTimeout(tick,120));
    window.addEventListener('nexus:boot-complete',()=>setTimeout(tick,120));
  }

  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
})();