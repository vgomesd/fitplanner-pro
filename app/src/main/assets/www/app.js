const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const KEY = "fitplanner_pro_v1";
const DAYS = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
const catalog = [
 {id:"agachamento",name:"Agachamento livre",group:"Pernas",sets:3,reps:"10–12",load:0,rest:90,icon:"🏋️",tips:"Mantenha o tronco firme, pés estáveis e amplitude confortável.",tags:["joelho","lombar"]},
 {id:"legpress",name:"Leg press",group:"Pernas",sets:3,reps:"10–12",load:0,rest:90,icon:"🦵",tips:"Desça com controle sem tirar o quadril do encosto.",tags:["joelho","lombar"]},
 {id:"cadeiraext",name:"Cadeira extensora",group:"Pernas",sets:2,reps:"12–15",load:0,rest:60,icon:"🦿",tips:"Evite impulsos e controle a volta do movimento.",tags:["joelho"]},
 {id:"mesa-flexora",name:"Mesa flexora",group:"Pernas",sets:3,reps:"10–12",load:0,rest:60,icon:"🦵",tips:"Mantenha o quadril apoiado e não acelere a descida.",tags:[]},
 {id:"panturrilha",name:"Panturrilha",group:"Pernas",sets:3,reps:"12–15",load:0,rest:45,icon:"🦶",tips:"Use amplitude confortável e pause no alto.",tags:[]},
 {id:"supino",name:"Supino máquina",group:"Peito",sets:3,reps:"10–12",load:0,rest:90,icon:"🏋️",tips:"Escápulas apoiadas, punhos alinhados e movimento controlado.",tags:["ombro"]},
 {id:"chestpress",name:"Chest press",group:"Peito",sets:3,reps:"10–12",load:0,rest:75,icon:"💪",tips:"Não trave os cotovelos; mantenha o controle.",tags:["ombro"]},
 {id:"puxada",name:"Puxada frontal",group:"Costas",sets:3,reps:"10–12",load:0,rest:75,icon:"🧗",tips:"Puxe em direção à parte superior do peito sem balançar.",tags:["ombro"]},
 {id:"remada",name:"Remada sentada",group:"Costas",sets:3,reps:"10–12",load:0,rest:75,icon:"🚣",tips:"Puxe os cotovelos para trás sem arredondar a lombar.",tags:["lombar","ombro"]},
 {id:"desenvolvimento",name:"Desenvolvimento máquina",group:"Ombros",sets:2,reps:"10–12",load:0,rest:75,icon:"💪",tips:"Use amplitude sem dor e mantenha as costas apoiadas.",tags:["ombro"]},
 {id:"elevacao",name:"Elevação lateral",group:"Ombros",sets:2,reps:"12–15",load:0,rest:60,icon:"🪽",tips:"Eleve até a linha confortável dos ombros, sem impulso.",tags:["ombro"]},
 {id:"triceps",name:"Tríceps na polia",group:"Braços",sets:2,reps:"12–15",load:0,rest:60,icon:"💪",tips:"Mantenha os cotovelos próximos ao corpo.",tags:["cotovelo"]},
 {id:"biceps",name:"Rosca bíceps",group:"Braços",sets:2,reps:"10–12",load:0,rest:60,icon:"💪",tips:"Evite balançar o tronco e controle a descida.",tags:["cotovelo"]},
 {id:"abd",name:"Prancha",group:"Core",sets:2,reps:"20–30 s",load:0,rest:45,icon:"🧘",tips:"Mantenha o corpo alinhado e respire normalmente.",tags:["lombar"]}
];
const defaultState = {profile:null,plan:[],logs:[],lastSession:null,activeDay:null};
let state = loadState(), sessionStart=0, sessionInterval=null, timerInterval=null, timerRemaining=90, timerPaused=false, agendaWeekOffset=0;
function loadState(){try{return {...defaultState,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return {...defaultState}}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));renderDashboard();renderProgress()}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function go(screen){$$(".screen").forEach(x=>x.classList.toggle("active",x.id===screen));$$(".nav-item").forEach(x=>x.classList.toggle("active",x.dataset.screen===screen));if(screen==="workout")renderWorkout();if(screen==="agenda")renderAgenda();if(screen==="library")renderLibrary();if(screen==="progress")renderProgress();window.scrollTo(0,0)}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>go(b.dataset.screen)));
$$("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("#settingsBtn").onclick=()=>go("profile");
function selectedWeekdays(){return $$("#weekdayChoices input:checked").map(x=>+x.value).sort((a,b)=>a-b)}
function defaultWeekdays(count){const patterns={2:[1,4],3:[1,3,5],4:[1,2,4,5],5:[1,2,3,4,5],6:[1,2,3,4,5,6]};return patterns[count]||[1,2,3,4,5].slice(0,count)}
function updateWeekdayCount(){const n=selectedWeekdays().length,needed=+$("#days").value;$("#weekdayCount").textContent=`${n} de ${needed} dias selecionados${n===needed?" · correto":" · selecione "+Math.max(0,needed-n)+" dia(s) a mais"}`;$("#weekdayCount").classList.toggle("invalid",n!==needed)}
function setWeekdayChecks(days){const chosen=days||defaultWeekdays(+$("#days").value);$$("#weekdayChoices input").forEach(x=>x.checked=chosen.includes(+x.value));updateWeekdayCount()}
function profileFromForm(){return {goal:$("#goal").value,days:+$("#days").value,scheduleDays:selectedWeekdays(),duration:+$("#duration").value,level:$("#level").value,pain:$("#pain").value.trim(),notes:$("#notes").value.trim()}}
function fillProfile(p){if(!p){setWeekdayChecks(defaultWeekdays(+$("#days").value));return}$("#goal").value=p.goal;$("#days").value=p.days;$("#duration").value=p.duration;$("#level").value=p.level;$("#pain").value=p.pain||"";$("#notes").value=p.notes||"";setWeekdayChecks(p.scheduleDays?.length?p.scheduleDays:defaultWeekdays(p.days))}
function generatePlan(p){
 const beginner=p.level==="beginner", base=beginner?2:3;
 const splits={
 2:[["Treino A — Corpo inteiro",["legpress","supino","puxada","mesa-flexora","triceps","abd"]],["Treino B — Corpo inteiro",["agachamento","remada","chestpress","cadeiraext","biceps","panturrilha"]]],
 3:[["Treino A — Corpo inteiro",["legpress","supino","puxada","mesa-flexora","triceps"]],["Treino B — Corpo inteiro",["agachamento","remada","chestpress","cadeiraext","biceps"]],["Treino C — Corpo inteiro",["legpress","puxada","desenvolvimento","mesa-flexora","abd"]]],
 4:[["Treino A — Superior",["supino","puxada","remada","elevacao","triceps"]],["Treino B — Inferior",["legpress","mesa-flexora","cadeiraext","panturrilha","abd"]],["Treino C — Superior",["chestpress","remada","desenvolvimento","biceps","triceps"]],["Treino D — Inferior",["agachamento","legpress","mesa-flexora","panturrilha","abd"]]],
 5:[["Treino A — Superior",["supino","puxada","remada","elevacao","triceps"]],["Treino B — Inferior",["legpress","mesa-flexora","cadeiraext","panturrilha","abd"]],["Treino C — Superior",["chestpress","remada","desenvolvimento","biceps","triceps"]],["Treino D — Inferior",["agachamento","legpress","mesa-flexora","panturrilha","abd"]],["Treino E — Corpo inteiro",["puxada","supino","remada","legpress","biceps"]]],
 6:[["Treino A — Superior",["supino","puxada","remada","triceps"]],["Treino B — Inferior",["legpress","mesa-flexora","panturrilha","abd"]],["Treino C — Superior",["chestpress","remada","elevacao","biceps"]],["Treino D — Inferior",["agachamento","cadeiraext","mesa-flexora","panturrilha"]],["Treino E — Superior",["supino","puxada","desenvolvimento","triceps"]],["Treino F — Inferior",["legpress","mesa-flexora","abd","panturrilha"]]]
 };
 const selected=splits[p.days]||splits[5];
 const blocked=[];
 const pain=(p.pain||"").toLowerCase();
 if(/joelho/.test(pain))blocked.push("agachamento","cadeiraext");
 if(/lombar|coluna|costas/.test(pain))blocked.push("agachamento","remada");
 if(/ombro/.test(pain))blocked.push("desenvolvimento","elevacao","supino","chestpress");
 const result=selected.map(([name,ids],idx)=>({id:"day"+idx,name,weekday:(p.scheduleDays?.length===p.days?p.scheduleDays:defaultWeekdays(p.days))[idx],exercises:ids.filter(id=>!blocked.includes(id)).map(id=>({...catalog.find(e=>e.id===id),sets:beginner?Math.min(catalog.find(e=>e.id===id).sets,2):catalog.find(e=>e.id===id).sets,load:0,doneSets:[]})),cardio:{minutes:p.goal==="emagrecimento"?12:10,mode:"caminhada ou bicicleta"}}));
 return result;
}
$("#days").addEventListener("change",updateWeekdayCount);
$("#weekdayChoices").addEventListener("change",updateWeekdayCount);
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();const p=profileFromForm();if(p.scheduleDays.length!==p.days){toast(`Selecione exatamente ${p.days} dias para treinar.`);return}const previous=state.plan.flatMap(d=>d.exercises);
 const nextPlan=generatePlan(p);
 nextPlan.forEach(d=>d.exercises.forEach(ex=>{const old=previous.find(x=>x.id===ex.id);if(old){ex.name=old.name;ex.sets=old.sets;ex.reps=old.reps;ex.load=old.load;ex.rest=old.rest;ex.video=old.video;ex.doneSets=[]}}));
 state.profile=p;state.plan=nextPlan;state.activeDay=null;save();toast("Ficha e agenda atualizadas com seus dias preferidos.");go("agenda")});
function currentDay(){const today=new Date().getDay();return state.plan.find(x=>x.weekday===today)||state.plan.find(x=>!state.logs.some(l=>l.dayId===x.id))||state.plan[0]}
function renderDashboard(){
 const p=state.profile;$("#welcomeText").textContent=p?`Objetivo: ${goalLabel(p.goal)} · ${p.days} dias por semana · ${p.duration} min`:"Monte seu plano e acompanhe cada conquista.";
 const weekStart=new Date();weekStart.setDate(weekStart.getDate()-((weekStart.getDay()+6)%7));weekStart.setHours(0,0,0,0);
 const weekLogs=state.logs.filter(l=>new Date(l.date)>=weekStart);
 $("#weekCount").textContent=`${weekLogs.length}/${p?.days||0}`;$("#weekSub").textContent=p?"Meta semanal":"Configure seu plano";
 $("#totalCount").textContent=state.logs.length;$("#progressTotal").textContent=state.logs.length;
 $("#avgTime").textContent=state.logs.length?Math.round(state.logs.reduce((a,l)=>a+l.minutes,0)/state.logs.length)+" min":"—";
 $("#exerciseCount").textContent=state.plan.reduce((a,d)=>a+d.exercises.length,0);
 const strip=$("#weekStrip");strip.innerHTML="";
 for(let i=0;i<7;i++){const d=new Date(weekStart);d.setDate(d.getDate()+i);const done=weekLogs.some(l=>new Date(l.date).toDateString()===d.toDateString());strip.innerHTML+=`<div class="day-chip ${done?"done":""} ${d.toDateString()===new Date().toDateString()?"today":""}">${DAYS[d.getDay()]}<b>${d.getDate()}</b>${done?"✓":"·"}</div>`}
 const next=currentDay();$("#nextTitle").textContent=next?next.name:"Configure seu treino";$("#nextDesc").textContent=next?`${next.exercises.length} exercícios · ${p?.duration||40} min · cardio ao final`:"Informe seus objetivos para montar sua ficha.";
 $("#nextPill").textContent=next?"PRÓXIMO TREINO":"COMECE AQUI";$("#startNextBtn").textContent=next?"Iniciar treino →":"Montar meu treino →";
 $("#startNextBtn").onclick=()=>{if(!p){go("profile");return}state.activeDay=next.id;save();go("workout")};
 const bars=$("#volumeBars");if(bars){const vals=[.22,.35,.4,.55,.48,.7,.88];bars.innerHTML=vals.map(v=>`<span style="height:${v*100}%"></span>`).join("")}
}

function startOfAgendaWeek(offset=0){
 const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7)+offset*7);return d;
}
function sameLocalDay(a,b){return new Date(a).toDateString()===b.toDateString()}
function moveWorkoutSlot(dayId,direction){
 const ordered=[...state.plan].sort((a,b)=>a.weekday-b.weekday);
 const index=ordered.findIndex(d=>d.id===dayId),target=index+direction;
 if(index<0||target<0||target>=ordered.length)return;
 const a=ordered[index],b=ordered[target];
 const temp=a.weekday;a.weekday=b.weekday;b.weekday=temp;
 save();renderAgenda();toast("Ordem dos treinos atualizada.");
}
function renderAgenda(){
 const start=startOfAgendaWeek(agendaWeekOffset), end=new Date(start);end.setDate(end.getDate()+6);
 const fmt=d=>d.toLocaleDateString("pt-BR",{day:"2-digit",month:"short"});
 $("#agendaWeekLabel").textContent=agendaWeekOffset===0?"Esta semana":agendaWeekOffset===1?"Próxima semana":agendaWeekOffset===-1?"Semana anterior":`${fmt(start)} – ${fmt(end)}`;
 $("#agendaWeekSub").textContent=`${fmt(start)} até ${fmt(end)}`;
 const wrap=$("#agendaDays");wrap.innerHTML="";
 if(!state.profile||!state.plan.length){
  wrap.innerHTML='<article class="panel agenda-empty"><div class="agenda-empty-icon">▦</div><h3>Sua agenda ainda está vazia</h3><p class="muted">Configure seu objetivo, dias disponíveis e duração para visualizar seus treinos da semana.</p><button class="primary-btn full" onclick="go(\'profile\')">Montar minha ficha →</button></article>';return;
 }
 for(let i=0;i<7;i++){
  const date=new Date(start);date.setDate(start.getDate()+i);
  const dayPlan=state.plan.find(p=>p.weekday===date.getDay());
  const log=dayPlan&&state.logs.find(l=>l.dayId===dayPlan.id&&sameLocalDay(l.date,date));
  const today=sameLocalDay(date,new Date());
  const isPast=date<new Date(new Date().setHours(0,0,0,0));
  let status=log?"Concluído":dayPlan?(isPast?"Pendente":"Programado"):"Descanso";
  const statusClass=log?"completed":dayPlan?"scheduled":"rest";
  const dateLabel=date.toLocaleDateString("pt-BR",{weekday:"short"}).replace(".","");
  const card=document.createElement("article");card.className=`agenda-day-card ${today?"is-today":""} ${statusClass}`;
  if(dayPlan){
   const preview=dayPlan.exercises.slice(0,4).map(e=>`<li>${esc(e.name)} <span>${e.sets} × ${esc(e.reps)}</span></li>`).join("");
   const extra=dayPlan.exercises.length>4?`<li class="more-exercises">+ ${dayPlan.exercises.length-4} exercícios</li>`:"";
   card.innerHTML=`<div class="agenda-day-top"><div class="agenda-date"><span>${dateLabel}</span><b>${String(date.getDate()).padStart(2,"0")}</b></div><div class="agenda-day-title"><h3>${esc(dayPlan.name)}</h3><p>${dayPlan.exercises.length} exercícios · ${state.profile.duration} min estimados</p></div><span class="agenda-status ${statusClass}">${status}</span></div><ul class="agenda-exercises">${preview}${extra}</ul><div class="agenda-card-footer"><span>♥ Cardio: ${dayPlan.cardio.minutes} min ao final</span><div class="agenda-actions"><button class="small-btn agenda-move" data-move="${dayPlan.id}" data-dir="-1" aria-label="Mover treino para cima">↑</button><button class="small-btn agenda-move" data-move="${dayPlan.id}" data-dir="1" aria-label="Mover treino para baixo">↓</button><button class="small-btn agenda-open" data-day="${dayPlan.id}">${log?"Ver ficha":"Ver treino"} →</button></div></div>`;
  }else{
   card.innerHTML=`<div class="agenda-day-top"><div class="agenda-date"><span>${dateLabel}</span><b>${String(date.getDate()).padStart(2,"0")}</b></div><div class="agenda-day-title"><h3>Dia de recuperação</h3><p>Sem musculação programada</p></div><span class="agenda-status rest">Descanso</span></div><p class="agenda-rest-copy">Recuperação, mobilidade leve e sono também fazem parte do progresso.</p>`;
  }
  wrap.appendChild(card);
 }
 wrap.querySelectorAll(".agenda-open").forEach(btn=>btn.addEventListener("click",()=>{state.activeDay=btn.dataset.day;go("workout")}));
 wrap.querySelectorAll(".agenda-move").forEach(btn=>btn.addEventListener("click",()=>moveWorkoutSlot(btn.dataset.move,+btn.dataset.dir)));
}
$("#agendaPrev").onclick=()=>{agendaWeekOffset--;renderAgenda()};
$("#agendaNext").onclick=()=>{agendaWeekOffset++;renderAgenda()};
function goalLabel(g){return ({emagrecimento:"Emagrecimento",hipertrofia:"Hipertrofia",forca:"Força",saude:"Saúde geral"})[g]||g}
function renderWorkout(){
 if(!state.profile){$("#workoutTitle").textContent="Configure seu treino";$("#workoutSubtitle").textContent="Preencha seu perfil para gerar uma ficha.";$("#exerciseList").innerHTML='<div class="panel"><p class="muted">Seu plano personalizado aparecerá aqui.</p><button class="primary-btn full" id="configureFromWorkout">Configurar perfil →</button></div>';$("#configureFromWorkout").onclick=()=>go("profile");return}
 let day=state.plan.find(d=>d.id===state.activeDay)||currentDay();if(!day)return;
 state.activeDay=day.id;$("#workoutTitle").textContent=day.name;$("#workoutSubtitle").textContent=`${state.profile.duration} min planejados · cardio depois da musculação`;
 $("#cardioText").textContent=`${day.cardio.minutes} min de ${day.cardio.mode}. Ajuste a intensidade para conseguir conversar durante o exercício.`;
 const done=day.exercises.reduce((a,e)=>a+e.doneSets.filter(Boolean).length,0),total=day.exercises.reduce((a,e)=>a+e.sets,0);
 $("#doneCount").textContent=`${done}/${total}`;$("#sessionProgress").style.width=(total?done/total*100:0)+"%";
 if(!sessionStart)sessionStart=Date.now();if(sessionInterval)clearInterval(sessionInterval);sessionInterval=setInterval(()=>$("#sessionClock").textContent=fmtTime(Math.floor((Date.now()-sessionStart)/1000)),1000);
 $("#exerciseList").innerHTML=day.exercises.map(e=>`<article class="exercise-card" data-ex="${e.id}"><div class="exercise-top"><div class="exercise-thumb">${e.icon}</div><div class="exercise-info"><h3>${esc(e.name)}</h3><p>${esc(e.group)} · ${e.tips}</p><div class="exercise-meta"><span>${e.sets} séries</span><span>${esc(e.reps)} reps</span><span>${e.load} kg</span></div></div></div><div class="set-list">${Array.from({length:e.sets},(_,i)=>`<div class="set-row ${e.doneSets[i]?"done":""}"><b>Série ${i+1}</b><input aria-label="Repetições série ${i+1}" class="rep-input" type="text" value="${esc(e.doneSets[i]?.reps||e.reps)}" data-i="${i}"><input aria-label="Carga em kg série ${i+1}" class="load-input" type="number" min="0" step="0.5" value="${e.doneSets[i]?.load??e.load}" data-i="${i}"><button class="check-set ${e.doneSets[i]?"checked":""}" data-i="${i}">${e.doneSets[i]?"✓":"○"}</button></div>`).join("")}</div><div class="exercise-tools"><button class="small-btn" data-edit="${e.id}">✎ Editar</button><a class="small-btn" target="_blank" rel="noopener" href="${videoUrl(e)}">▶ Ver vídeo</a><button class="small-btn" data-rest="${e.rest}">⏱ ${e.rest}s descanso</button></div></article>`).join("");
 $$("#exerciseList .exercise-card").forEach(card=>{
  const ex=day.exercises.find(x=>x.id===card.dataset.ex);
  card.querySelectorAll(".check-set").forEach(btn=>btn.onclick=()=>{const i=+btn.dataset.i;const row=btn.closest(".set-row");const reps=row.querySelector(".rep-input").value;const load=+row.querySelector(".load-input").value;ex.doneSets[i]=ex.doneSets[i]?null:{reps,load,date:new Date().toISOString()};if(!ex.doneSets[i])ex.doneSets[i]=undefined;ex.doneSets=ex.doneSets.slice(0,ex.sets);save();renderWorkout();if(ex.doneSets[i])startTimer(ex.rest)});
  card.querySelectorAll(".load-input").forEach(inp=>inp.onchange=()=>{const i=+inp.dataset.i;const v=Math.max(0,+inp.value||0);if(ex.doneSets[i])ex.doneSets[i].load=v;else ex.load=v;save()});
  card.querySelectorAll(".rep-input").forEach(inp=>inp.onchange=()=>{const i=+inp.dataset.i;if(ex.doneSets[i])ex.doneSets[i].reps=inp.value;save()});
  card.querySelector("[data-edit]").onclick=()=>openEdit(ex);
  card.querySelector("[data-rest]").onclick=()=>startTimer(ex.rest);
 });
}
function videoUrl(e){return e.video||"https://www.youtube.com/results?search_query="+encodeURIComponent(e.name+" execução correta academia")}
function fmtTime(s){return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
function startTimer(seconds){timerRemaining=seconds;timerPaused=false;$("#timerDialog").showModal();updateTimer();$("#pauseTimer").textContent="Pausar";if(timerInterval)clearInterval(timerInterval);timerInterval=setInterval(()=>{if(!timerPaused){timerRemaining--;updateTimer();if(timerRemaining<=0){clearInterval(timerInterval);$("#timerMessage").textContent="Descanso concluído. Próxima série!";if(navigator.vibrate)navigator.vibrate([180,80,180])}}},1000)}
function updateTimer(){$("#timerValue").textContent=fmtTime(Math.max(0,timerRemaining))}
$("#closeTimer").onclick=()=>{$("#timerDialog").close();clearInterval(timerInterval)};
$("#pauseTimer").onclick=()=>{timerPaused=!timerPaused;$("#pauseTimer").textContent=timerPaused?"Continuar":"Pausar"};
$("#minusTimer").onclick=()=>{timerRemaining=Math.max(0,timerRemaining-15);updateTimer()};
$("#plusTimer").onclick=()=>{timerRemaining+=15;updateTimer()};
function openEdit(ex){$("#editId").value=ex.id;$("#editName").value=ex.name;$("#editSets").value=ex.sets;$("#editReps").value=ex.reps;$("#editLoad").value=ex.load;$("#editRest").value=ex.rest;$("#editVideo").value=ex.video||"";$("#editDialog").showModal()}
$("#editForm").addEventListener("submit",e=>{if(e.submitter?.value==="cancel")return;e.preventDefault();const id=$("#editId").value;state.plan.forEach(d=>d.exercises.forEach(x=>{if(x.id===id){x.name=$("#editName").value.trim();x.sets=Math.max(1,Math.min(10,+$("#editSets").value||1));x.reps=$("#editReps").value;x.load=Math.max(0,+$("#editLoad").value||0);x.rest=Math.max(15,Math.min(300,+$("#editRest").value||60));x.video=$("#editVideo").value.trim();x.doneSets=(x.doneSets||[]).slice(0,x.sets)}}));$("#editDialog").close();save();renderWorkout();toast("Exercício atualizado.")});
$("#editWorkoutBtn").onclick=()=>{go("profile");toast("Você pode ajustar seu perfil ou editar cada exercício na ficha.")};
$("#finishWorkoutBtn").onclick=()=>{const day=state.plan.find(d=>d.id===state.activeDay);if(!day)return;const total=day.exercises.reduce((a,e)=>a+e.sets,0),done=day.exercises.reduce((a,e)=>a+e.doneSets.filter(Boolean).length,0);if(done<total&&!confirm(`Você concluiu ${done} de ${total} séries. Deseja finalizar mesmo assim?`))return;const minutes=Math.max(1,Math.round((Date.now()-sessionStart)/60000));state.logs.push({date:new Date().toISOString(),dayId:day.id,name:day.name,minutes,exercises:day.exercises.map(e=>({id:e.id,name:e.name,load:e.load,sets:e.doneSets.filter(Boolean)}))});day.exercises.forEach(e=>e.doneSets=[]);state.lastSession=new Date().toISOString();save();sessionStart=0;clearInterval(sessionInterval);toast("Treino registrado. Excelente trabalho!");go("progress")};
function renderProgress(){
 $("#progressTotal").textContent=state.logs.length;
 const today=new Date();let streak=0;for(let i=0;i<30;i++){const d=new Date(today);d.setDate(d.getDate()-i);if(state.logs.some(l=>new Date(l.date).toDateString()===d.toDateString()))streak++;else if(i>0)break}$("#streak").textContent=streak+" dias";
 const latest={};state.logs.forEach(l=>l.exercises.forEach(e=>{if(e.sets.length){const max=Math.max(...e.sets.map(s=>+s.load||0));if(!latest[e.id]||new Date(l.date)>new Date(latest[e.id].date))latest[e.id]={name:e.name,load:max,date:l.date}}}));
 const hist=$("#loadHistory");const entries=Object.values(latest);hist.innerHTML=entries.length?entries.map(e=>`<div class="load-row"><span>${esc(e.name)}<small class="muted"> · ${new Date(e.date).toLocaleDateString("pt-BR")}</small></span><strong>${e.load} kg</strong></div>`).join(""):'<p class="muted">Seus registros aparecerão aqui após os treinos.</p>';
 const rec=[];state.plan.forEach(d=>d.exercises.forEach(e=>{const history=state.logs.flatMap(l=>l.exercises.filter(x=>x.id===e.id&&x.sets.length));if(history.length>=2){const a=history.slice(-2);const good=a.every(x=>x.sets.length>=e.sets&&x.sets.every(s=>parseRep(s.reps)>=parseRep(e.reps.split(/[–-]/)[0])));if(good)rec.push({name:e.name,load:e.load,text:"Você atingiu a meta nas últimas sessões. Considere aumentar 2–5% (ou o menor incremento disponível), mantendo técnica e sem dor."})}}));
 $("#recommendations").innerHTML=rec.length?rec.slice(0,5).map(r=>`<div class="recommendation"><b>↑ Possível progressão: ${esc(r.name)}</b>${r.text}</div>`).join(""):'<div class="recommendation"><b>Construa sua consistência</b>Registre as séries e repetições. Quando completar todas as séries no topo da faixa de repetições em duas sessões, com técnica controlada e sem dor, o app sugerirá um pequeno aumento de carga.</div>';
 const days=$("#historyDays");days.innerHTML="";for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const done=state.logs.some(l=>new Date(l.date).toDateString()===d.toDateString());days.innerHTML+=`<div class="history-day ${done?"done":""}">${DAYS[d.getDay()]}<br><b>${d.getDate()}</b><br>${done?"✓":"—"}</div>`}
}
function parseRep(s){const n=String(s).match(/\d+/g);return n?+n[n.length-1]:0}
function renderLibrary(){const q=($("#exerciseSearch").value||"").toLowerCase();const all=[...new Map([...catalog,...state.plan.flatMap(d=>d.exercises)].map(e=>[e.id,e])).values()].filter(e=>e.name.toLowerCase().includes(q));$("#libraryList").innerHTML=all.map(e=>`<article class="library-card"><div class="exercise-thumb">${e.icon}</div><div class="grow"><h3>${esc(e.name)}</h3><p>${esc(e.group)} · ${esc(e.tips)}</p><a class="video-link" href="${videoUrl(e)}" target="_blank" rel="noopener">▶ Assistir demonstração no YouTube</a></div></article>`).join("")||'<p class="muted">Nenhum exercício encontrado.</p>'}
$("#exerciseSearch").oninput=renderLibrary;
$("#resetBtn").onclick=()=>{if(confirm("Apagar perfil, ficha e histórico deste aparelho? Esta ação não pode ser desfeita.")){localStorage.removeItem(KEY);state={...defaultState};fillProfile(null);save();go("dashboard");toast("Dados apagados.")}};
function init(){if(state.profile)fillProfile(state.profile);else setWeekdayChecks(defaultWeekdays(+$("#days").value));renderDashboard();renderProgress();if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
init();
