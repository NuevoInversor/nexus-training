(() => {
  const VERSION='v3.11';
  const ID='transicion-post-m4-2026-12-15';
  const START='2026-12-15';
  const END='2026-12-21';
  const REVISION='transition-post-m4-v1';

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
    {id:'dia-1',name:'Upper A',emphasis:'18 series · RIR 3 · mantener volumen habitual con intensidad moderada',_nexusTransitionRevision:REVISION,exercises:[
      E('press-banca','Press banca con barra','kg/lado',120,4,'6','3','16,25','Peso de referencia. Ajustar si fuese necesario para mantener RIR 3 y técnica limpia.'),
      E('remo-maquina','Remo pecho apoyado / máquina','kg/lado',120,4,'8','3','30','Mantener RIR 3; sin progresión de carga esta semana.'),
      E('press-inclinado','Press inclinado con mancuernas','kg manc.',120,3,'8','3','20','Primar una colocación segura de las mancuernas.'),
      E('jalon-neutro','Jalón al pecho agarre neutro','kg',120,3,'10','3','40','Técnica limpia; no buscar repeticiones extra.'),
      E('curl-biceps','Curl bíceps en banco inclinado','kg manc.',90,2,'10','3','12','Mantener margen; no buscar fallo.'),
      E('extension-triceps-polea','Extensión de tríceps en polea','kg',90,2,'10','3','22,5','Mantener margen; no buscar fallo.')
    ]},

    {id:'dia-5',name:'Especialización',emphasis:'Dominadas, deltoides, brazos y core · hipertrofia RIR 3 · core técnico',_nexusTransitionRevision:REVISION,exercises:[
      E('dominadas-especializacion','Dominadas peso corporal','peso corporal',120,2,'4','3','Peso corporal','Sin lastre; mantener RIR 3.'),
      E('elevaciones-laterales-especializacion','Elevaciones laterales en polea','kg',90,3,'17','3','2,5','Mantener técnica y margen.'),
      E('pajaros-peck-deck-especializacion','Pájaros en Peck Deck','kg',90,3,'16','3','10','Mantener técnica y margen.'),
      E('curl-biceps-polea','Curl de bíceps en polea','kg',90,2,'10','3','22,5','Sin acercarse al fallo.'),
      E('extension-triceps-overhead','Extensión de tríceps overhead','kg',90,2,'10','3','22,5','Sin acercarse al fallo.'),
      E('pallof-press-especializacion','Pallof Press','kg',60,3,'12/lado','técnico','12,5','12,5 kg de referencia; ajustar a 10 kg si la técnica lo requiere. Core controlado, sin buscar fatiga.'),
      E('abd-wheel-especializacion','Ab Wheel','peso corporal',75,3,'10','~3','Peso corporal','Descanso 60-90 s. Mantener recorrido controlado y aproximadamente RIR 3.')
    ]},

    {id:'dia-3',name:'Upper B',emphasis:'19 series · RIR 2-3 · si el pádel genera fatiga general, mantener RIR 3',_nexusTransitionRevision:REVISION,exercises:[
      E('dominadas','Dominadas asistidas','kg ayuda',120,4,'8','2-3','14','14 kg de asistencia como referencia. Ajustar asistencia para respetar RIR 2-3 y técnica limpia.'),
      E('press-militar','Press militar con barra','kg/lado + barra',120,4,'6','2-3','6,25','Barra + 6,25 kg/lado. Si hay fatiga del pádel, mantener RIR 3.'),
      E('remo-polea-baja','Remo en polea baja','kg',120,3,'10','2-3','40','Si hay fatiga general, mantener RIR 3.'),
      E('aperturas-maquina','Aperturas en máquina','kg',90,3,'10','2-3','22,5','No buscar fallo muscular.'),
      E('fondos-paralela','Fondos en paralelas','peso corporal',120,3,'10','2-3','Peso corporal','Usar asistencia si fuese necesaria para mantener el RIR indicado.'),
      E('facepull','Face Pull','kg',90,2,'16','2-3','20','No forzar repeticiones si compromete la técnica.')
    ]}
  ];

  const PLAN={
    id:ID,
    name:'Transición post-Mesociclo 4',
    startDate:START,
    endDate:END,
    weekDates:{'1':START},
    weeklyRir:{'1':'Upper A / Especialización RIR 3 · Upper B RIR 2-3'},
    exerciseRir:{},
    revision:REVISION,
    progressionRule:'Semana independiente tras completar la media maratón del 13/12/2026. Mantener el volumen habitual del tren superior con intensidad moderada, favorecer la recuperación de piernas y no iniciar todavía el Mesociclo 5. No compensar sesiones omitidas.',
    deloadGuidelines:'Sin Lower A, Lower B, C1 ni C3. Pádel el jueves solo si la recuperación de gemelos e isquiotibiales lo permite. Natación opcional el sábado. Priorizar recuperación y ausencia de molestias.'
  };
  ROUTINES.forEach(r=>r.exercises.forEach(e=>{PLAN.exerciseRir[e.key]=clone(e.weeklyRir);}));

  const SCHEDULE=[
    ['Mar 15/12','Upper A · 18 series · RIR 3'],
    ['Mié 16/12','Especialización · RIR 3 · core técnico'],
    ['Jue 17/12','Pádel · condicionado a recuperación de gemelos/isquiotibiales'],
    ['Vie 18/12','Upper B · 19 series · RIR 2-3; RIR 3 si hay fatiga del pádel'],
    ['Sáb 19/12','Natación opcional · 25-35 min · RPE 2-3'],
    ['Dom 20/12','Descanso o caminata suave'],
    ['Lun 21/12','Descanso · no recuperar entrenamientos omitidos']
  ];

  const ACTIVITIES=[
    {
      key:'padel',date:'2026-12-17',label:'Pádel · partido programado',icon:'padel',types:['padel'],duration:'',
      detail:'Solo si la recuperación de piernas lo permite.',
      notes:'Partido programado. Jugar con normalidad únicamente si las agujetas en gemelos y femorales han remitido suficientemente y puedes caminar, subir escaleras, desplazarte lateralmente y acelerar/frenar suavemente sin dolor ni alteración de la pisada. Si siguen agujetas relevantes: reducir intensidad o no jugar. Interrumpir si aparece dolor localizado o progresivo. Sustituye cualquier trabajo intenso de piernas o cardio C1.'
    },
    {
      key:'swim',date:'2026-12-19',label:'Natación opcional',icon:'swim',types:['swim'],duration:'25-35 min',
      detail:'RPE 2-3 · muy suave · sin objetivo de distancia ni velocidad.',
      notes:'5 min calentamiento suave + 15-20 min cómodos con descansos cuando sean necesarios + 5 min vuelta a la calma. Si hay fatiga de hombros por los Upper, omitir o sustituir por caminata.'
    },
    {
      key:'walk',date:'2026-12-20',label:'Caminata suave opcional',icon:'walk',types:['walk'],duration:'',
      detail:'Solo como recuperación activa; también puede ser descanso completo.',
      notes:'Domingo de recuperación. Caminata suave opcional. Sin objetivo de distancia ni ritmo; no recuperar entrenamientos omitidos.'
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
      if(cur?.id!==r.id||cur?._nexusTransitionRevision!==REVISION||cur.exercises?.length!==r.exercises.length)return false;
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
    if(typeof getCurrentWeekWorkout!=='function'||getCurrentWeekWorkout.__nexusTransitionV311)return;
    const original=getCurrentWeekWorkout;
    getCurrentWeekWorkout=function(routineId){
      if(plan?.id===ID){
        return (workouts||[]).find(w=>w?.planId===ID&&w?.routineId===routineId&&Number(w?.mesocycleWeek)===1)||null;
      }
      return original.apply(this,arguments);
    };
    getCurrentWeekWorkout.__nexusTransitionV311=true;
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
    if(typeof previousWeekExercise!=='function'||previousWeekExercise.__nexusTransitionV311)return;
    const original=previousWeekExercise;
    previousWeekExercise=function(routineId,key,currentWeek){
      if(plan?.id===ID&&Number(currentWeek)===1)return latestPriorExercise(routineId,key)||original.apply(this,arguments);
      return original.apply(this,arguments);
    };
    previousWeekExercise.__nexusTransitionV311=true;
  }

  function patchRepRanges(){
    if(typeof getTargetRepRange!=='function'||getTargetRepRange.__nexusTransitionV311)return;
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
    getTargetRepRange.__nexusTransitionV311=true;
  }

  function patchStart(){
    if(typeof startWorkout!=='function'||startWorkout.__nexusTransitionV311)return;
    const original=startWorkout;
    startWorkout=function(routineId){
      if(isDavid()&&activeDate()){
        activate();
        if(!ROUTINES.some(r=>r.id===routineId)){
          if(typeof toast==='function')toast('Esta sesión no está programada durante la semana de transición');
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
    startWorkout.__nexusTransitionV311=true;
  }

  function patchCardio(){
    if(typeof getCardioNexusSession!=='function'||getCardioNexusSession.__nexusTransitionV311)return;
    const original=getCardioNexusSession;
    getCardioNexusSession=function(week,session){
      if(isDavid()&&activeDate()&&plan?.id===ID)return null;
      return original.apply(this,arguments);
    };
    getCardioNexusSession.__nexusTransitionV311=true;
  }

  function activityDone(item){
    try{return (activities||[]).some(a=>a?.date===item.date&&item.types.includes(a?.type));}
    catch(_){return false;}
  }

  window.openTransitionActivity=function(key){
    const item=ACTIVITIES.find(x=>x.key===key);
    if(!item||typeof openActivityModal!=='function')return;
    openActivityModal();
    const d=document.getElementById('activityDateInput');
    const t=document.getElementById('activityTypeInput');
    const du=document.getElementById('activityDurationInput');
    const n=document.getElementById('activityNotesInput');
    const cn=document.getElementById('cardioNexusToggle');
    if(d)d.value=item.date;
    if(t)t.value=item.key;
    if(du)du.value=item.duration;
    if(n)n.value=item.notes;
    if(cn)cn.checked=false;
    try{if(typeof renderCardioNexusPreview==='function')renderCardioNexusPreview();}catch(_){}
  };

  function ensureProgramCard(){
    if(!isDavid()||!activeDate()){
      document.getElementById('nexusDavidTransitionCard')?.remove();
      return;
    }
    const base=document.getElementById('mesocycleSummary')?.closest('.card');
    if(!base)return;
    let card=document.getElementById('nexusDavidTransitionCard');
    if(!card){
      card=document.createElement('div');
      card.id='nexusDavidTransitionCard';
      card.className='card';
      base.insertAdjacentElement('afterend',card);
    }
    card.innerHTML=`
      <div class="eyebrow" style="color:#2563eb">Semana activa · 15-21 dic</div>
      <h3 style="margin:5px 0 7px">Transición post-Mesociclo 4</h3>
      <div class="muted small">Semana independiente · no inicia Mesociclo 5 · prioridad: recuperación de piernas tras la media maratón.</div>
      <div class="small" style="margin-top:9px"><strong>Reglas:</strong> sin Lower A/B, sin C1 y sin C3 · no buscar RIR 1 · no recuperar sesiones omitidas.</div>
      <div class="small" style="margin-top:8px"><strong>Fuerza:</strong> Upper A RIR 3 · Especialización RIR 3 · Upper B RIR 2-3 (RIR 3 si el pádel genera fatiga).</div>
      <div class="small" style="margin-top:10px">${SCHEDULE.map(([d,x])=>`<div style="margin-top:4px"><strong>${esc2(d)}:</strong> ${esc2(x)}</div>`).join('')}</div>
    `;
    const pill=document.getElementById('routineList')?.closest('.card')?.querySelector('.pill');
    if(pill)pill.textContent='3 días fuerza';
  }

  function ensureActivityCard(){
    if(!isDavid()||!activeDate()){
      document.getElementById('nexusTransitionActivityCard')?.remove();
      return;
    }
    const lastCard=document.getElementById('lastWorkoutHome')?.closest('.card');
    if(!lastCard)return;
    let card=document.getElementById('nexusTransitionActivityCard');
    if(!card){
      card=document.createElement('div');
      card.id='nexusTransitionActivityCard';
      card.className='card nexus-cardio-week';
      lastCard.insertAdjacentElement('beforebegin',card);
    }
    card.innerHTML=`
      <div class="nexus-cardio-week-head">
        <div><h3 style="margin:0">Recuperación y actividad</h3><div class="muted small" style="margin-top:3px">No son sesiones C1/C2/C3</div></div>
        <span class="pill">3 opciones</span>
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
              ${done?'✓ Hecho':`<button class="btn btn-secondary" style="padding:7px 9px;font-size:10px" onclick="openTransitionActivity('${item.key}')">Registrar</button>`}
            </div>
          </div>`;
        }).join('')}
      </div>
    `;
  }

  function patchRenderHome(){
    if(typeof renderHome!=='function'||renderHome.__nexusTransitionV311)return;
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
    renderHome.__nexusTransitionV311=true;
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