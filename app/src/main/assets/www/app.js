const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const KEY = "fitplanner_pro_v1";
const DAYS = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
const catalog = [
 {id:"agachamento",name:"Agachamento livre",group:"Pernas",sets:3,reps:"10–12",load:0,rest:60,icon:"🏋️",tips:"Mantenha o tronco firme, pés estáveis e amplitude confortável.",tags:["joelho","lombar"]},
 {id:"legpress",name:"Leg press",group:"Pernas",sets:3,reps:"10–12",load:0,rest:60,icon:"🦵",tips:"Desça com controle sem tirar o quadril do encosto.",tags:["joelho","lombar"]},
 {id:"cadeiraext",name:"Cadeira extensora",group:"Pernas",sets:3,reps:"12–15",load:0,rest:60,icon:"🦿",tips:"Evite impulsos e controle a volta do movimento.",tags:["joelho"]},
 {id:"mesa-flexora",name:"Mesa flexora",group:"Pernas",sets:3,reps:"10–12",load:0,rest:60,icon:"🦵",tips:"Mantenha o quadril apoiado e não acelere a descida.",tags:[]},
 {id:"panturrilha",name:"Panturrilha",group:"Pernas",sets:3,reps:"12–15",load:0,rest:60,icon:"🦶",tips:"Use amplitude confortável e pause no alto.",tags:[]},
 {id:"supino",name:"Supino máquina",group:"Peito",sets:3,reps:"10–12",load:0,rest:60,icon:"🏋️",tips:"Escápulas apoiadas, punhos alinhados e movimento controlado.",tags:["ombro"]},
 {id:"chestpress",name:"Chest press",group:"Peito",sets:3,reps:"10–12",load:0,rest:60,icon:"💪",tips:"Não trave os cotovelos; mantenha o controle.",tags:["ombro"]},
 {id:"puxada",name:"Puxada frontal",group:"Costas",sets:3,reps:"10–12",load:0,rest:60,icon:"🧗",tips:"Puxe em direção à parte superior do peito sem balançar.",tags:["ombro"]},
 {id:"remada",name:"Remada sentada",group:"Costas",sets:3,reps:"10–12",load:0,rest:60,icon:"🚣",tips:"Puxe os cotovelos para trás sem arredondar a lombar.",tags:["lombar","ombro"]},
 {id:"desenvolvimento",name:"Desenvolvimento máquina",group:"Ombros",sets:3,reps:"10–12",load:0,rest:60,icon:"💪",tips:"Use amplitude sem dor e mantenha as costas apoiadas.",tags:["ombro"]},
 {id:"elevacao",name:"Elevação lateral",group:"Ombros",sets:3,reps:"12–15",load:0,rest:60,icon:"🪽",tips:"Eleve até a linha confortável dos ombros, sem impulso.",tags:["ombro"]},
 {id:"triceps",name:"Tríceps na polia",group:"Braços",sets:3,reps:"12–15",load:0,rest:60,icon:"💪",tips:"Mantenha os cotovelos próximos ao corpo.",tags:["cotovelo"]},
 {id:"biceps",name:"Rosca bíceps",group:"Braços",sets:3,reps:"10–12",load:0,rest:60,icon:"💪",tips:"Evite balançar o tronco e controle a descida.",tags:["cotovelo"]},
 {id:"abd",name:"Prancha",group:"Core",sets:3,reps:"20–30 s",load:0,rest:60,icon:"🧘",tips:"Mantenha o corpo alinhado e respire normalmente.",tags:["lombar"]}
];

// Biblioteca ampliada: catálogo educativo com alternativas por equipamento.
const expandedCatalog = [
 ["supino-halter","Supino reto com halteres","Peito","Halteres","🏋️","Deite com os pés apoiados; desça os halteres com controle e empurre sem bater as cargas."],
 ["supino-inclinado","Supino inclinado com halteres","Peito","Halteres","🏋️","Mantenha o banco em inclinação moderada e os punhos alinhados."],
 ["crucifixo","Crucifixo máquina","Peito","Máquina","🪽","Mantenha cotovelos levemente flexionados e evite alongamento desconfortável."],
 ["crossover","Crossover na polia","Peito","Cabo","💪","Traga as mãos à frente do tronco sem projetar os ombros."],
 ["flexao","Flexão de braços","Peito","Peso corporal","🤸","Alinhe cabeça, tronco e quadril; use apoio elevado para facilitar."],
 ["pullover","Pullover na polia","Costas","Cabo","🧗","Mantenha cotovelos semiflexionados e mova os braços sem compensar a lombar."],
 ["remada-halter","Remada unilateral com halter","Costas","Halteres","🚣","Apoie uma mão e mantenha o tronco estável durante a puxada."],
 ["remada-maquina","Remada articulada","Costas","Máquina","🚣","Puxe com os cotovelos e mantenha o peito apoiado quando houver suporte."],
 ["remada-baixa-aberta","Remada baixa pegada aberta","Costas","Cabo","🚣","Evite balanço do tronco e controle o retorno."],
 ["puxada-neutra","Puxada frontal pegada neutra","Costas","Máquina","🧗","Puxe em direção ao peito sem inclinar excessivamente o tronco."],
 ["barra-assistida","Barra fixa assistida","Costas","Máquina","🧗","Use assistência suficiente para executar sem impulso."],
 ["facepull","Face pull","Ombros","Cabo","🪽","Puxe em direção ao rosto com cotovelos altos e carga leve."],
 ["posterior-maquina","Voador inverso","Ombros","Máquina","🪽","Abra os braços sem elevar os ombros em direção às orelhas."],
 ["elevacao-halter","Elevação lateral com halteres","Ombros","Halteres","💪","Use carga leve e interrompa a subida antes de perder o controle."],
 ["arnold","Desenvolvimento Arnold","Ombros","Halteres","💪","Faça apenas se a amplitude for confortável e sem dor."],
 ["rosca-martelo","Rosca martelo","Braços","Halteres","💪","Mantenha punhos neutros e cotovelos próximos ao corpo."],
 ["rosca-scott","Rosca Scott","Braços","Máquina","💪","Evite estender bruscamente os cotovelos no final da descida."],
 ["rosca-polia","Rosca bíceps na polia","Braços","Cabo","💪","Mantenha o tronco imóvel e controle a fase de retorno."],
 ["triceps-frances","Tríceps francês com halter","Braços","Halteres","💪","Mantenha cotovelos estáveis e use amplitude confortável."],
 ["triceps-corda","Tríceps corda","Braços","Cabo","💪","Estenda os cotovelos sem movimentar os ombros."],
 ["triceps-banco","Tríceps no banco","Braços","Peso corporal","💪","Pode exigir bastante do ombro; prefira alternativa sem desconforto."],
 ["agacha-goblet","Agachamento goblet","Pernas","Halteres","🦵","Segure o halter junto ao peito e use amplitude confortável."],
 ["hack","Agachamento no hack","Pernas","Máquina","🦵","Mantenha os pés estáveis e não force amplitude dolorosa."],
 ["afundo","Afundo assistido","Pernas","Peso corporal","🦵","Use apoio para equilíbrio e faça passos de amplitude confortável."],
 ["passada","Passada estacionária","Pernas","Peso corporal","🦵","Mantenha o tronco estável e reduza a amplitude se necessário."],
 ["stiff-halter","Levantamento romeno com halteres","Pernas","Halteres","🏋️","Leve o quadril para trás mantendo a coluna neutra; não busque o chão."],
 ["flexora-sentada","Cadeira flexora","Pernas","Máquina","🦵","Ajuste o eixo do aparelho ao joelho e controle a volta."],
 ["adutora","Cadeira adutora","Pernas","Máquina","🦵","Use carga moderada e movimento controlado."],
 ["abdutora","Cadeira abdutora","Glúteos","Máquina","🍑","Evite impulsos e mantenha o quadril apoiado."],
 ["hip-thrust","Elevação pélvica máquina","Glúteos","Máquina","🍑","Suba contraindo glúteos sem hiperestender a lombar."],
 ["gluteo-polia","Coice de glúteo na polia","Glúteos","Cabo","🍑","Mantenha o tronco estável e evite arquear a lombar."],
 ["ponte","Ponte de glúteos","Glúteos","Peso corporal","🍑","Eleve o quadril até alinhar tronco e coxas sem dor."],
 ["pant-sentado","Panturrilha sentada","Pernas","Máquina","🦶","Faça pausa breve no alto e desça com controle."],
 ["pant-leg","Panturrilha no leg press","Pernas","Máquina","🦶","Movimente o tornozelo sem travar os joelhos."],
 ["deadbug","Dead bug","Core","Peso corporal","🧘","Mantenha a lombar estável e mova braços e pernas lentamente."],
 ["bird-dog","Bird dog","Core","Peso corporal","🧘","Estenda braço e perna opostos sem girar o quadril."],
 ["prancha-lateral","Prancha lateral","Core","Peso corporal","🧘","Mantenha o corpo alinhado; apoie os joelhos para facilitar."],
 ["abdominal-maquina","Abdominal máquina","Core","Máquina","🧘","Flexione o tronco sem puxar o pescoço."],
 ["pallof","Pallof press","Core","Cabo","🧘","Resista à rotação e mantenha quadril e tronco alinhados."],
 ["ab-crunch","Abdominal curto","Core","Peso corporal","🧘","Faça movimento curto sem tracionar a cabeça."],
 ["bike","Bicicleta ergométrica","Cardio","Máquina","🚴","Comece leve e ajuste o ritmo para esforço conversável."],
 ["esteira","Caminhada na esteira","Cardio","Máquina","🚶","Aumente gradualmente duração e inclinação conforme tolerância."],
 ["eliptico","Transport/elíptico","Cardio","Máquina","🏃","Mantenha postura confortável e ritmo constante."],
 ["remo-cardio","Remo ergométrico","Cardio","Máquina","🚣","Aprenda a sequência pernas, tronco e braços com baixa resistência."],
 ["step","Subida em step baixo","Cardio","Peso corporal","🪜","Use altura baixa e apoio próximo; evite se houver dor no joelho."],
 ["band-row","Remada com elástico","Costas","Elástico","🟢","Prenda o elástico com segurança e puxe sem elevar os ombros."],
 ["band-pull","Pull-apart com elástico","Ombros","Elástico","🟢","Abra o elástico na linha do peito com cotovelos suaves."],
 ["band-curl","Rosca com elástico","Braços","Elástico","🟢","Pise no centro do elástico e mantenha os cotovelos estáveis."],
 ["band-squat","Agachamento com elástico","Pernas","Elástico","🟢","Use resistência leve e amplitude confortável."],
 ["good-morning","Bom dia com elástico","Pernas","Elástico","🟢","Faça dobradiça de quadril mantendo coluna neutra e resistência leve."],
 ["wall-push","Flexão na parede","Peito","Peso corporal","🤸","Ajuste a distância dos pés para controlar a dificuldade."],
 ["calf-body","Panturrilha em pé","Pernas","Peso corporal","🦶","Use apoio para equilíbrio e amplitude confortável."],
 ["march","Marcha estacionária","Cardio","Peso corporal","🚶","Mantenha ritmo leve a moderado e postura ereta."],
 ["supino-maquina-inclinado","Supino inclinado na máquina","Peito","Máquina","🏋️","Ajuste o banco e mantenha as escápulas apoiadas durante o movimento."],
 ["extensao-quadril-cabo","Extensão de quadril na polia","Glúteos","Cabo","🍑","Mantenha o tronco estável e evite compensar com a lombar."],
 ["rotacao-toracica","Rotação torácica no solo","Mobilidade","Peso corporal","🧘","Faça o movimento lentamente, sem forçar a amplitude."]
].map(([id,name,group,equipment,icon,tips])=>({id,name,group,equipment,sets:3,reps:group==="Cardio"?"8–15 min":"10–12",load:0,rest:group==="Cardio"?60:60,icon,tips,tags:[]}));
catalog.push(...expandedCatalog);


const DATA_SCHEMA = 2;
const defaultState = {profile:null,plan:[],logs:[],lastSession:null,activeDay:null,metrics:[],dataSchema:DATA_SCHEMA};
let state = loadState(), sessionStart=0, sessionInterval=null, timerInterval=null, timerRemaining=60, timerPaused=false, agendaWeekOffset=0;
function loadState(){try{const raw=JSON.parse(localStorage.getItem(KEY)||"{}");const restored={...defaultState,...raw,metrics:Array.isArray(raw.metrics)?raw.metrics:[],plan:Array.isArray(raw.plan)?raw.plan:[],logs:Array.isArray(raw.logs)?raw.logs:[]};
 // Migração única: aplica 3 séries/60 s aos dados antigos, sem sobrescrever edições futuras.
 if((raw.dataSchema||0)<DATA_SCHEMA){restored.plan=restored.plan.map(day=>({...day,exercises:(Array.isArray(day.exercises)?day.exercises:[]).map(ex=>({...ex,sets:3,rest:60,doneSets:(Array.isArray(ex.doneSets)?ex.doneSets:[]).slice(0,3)}))}));restored.dataSchema=DATA_SCHEMA;localStorage.setItem(KEY,JSON.stringify(restored));}
 return restored}catch{return {...defaultState}}}
function save(){state.dataSchema=DATA_SCHEMA;localStorage.setItem(KEY,JSON.stringify(state));renderDashboard();renderProgress()}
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
 const beginner=p.level==="beginner";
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
 const result=selected.map(([name,ids],idx)=>({id:"day"+idx,name,weekday:(p.scheduleDays?.length===p.days?p.scheduleDays:defaultWeekdays(p.days))[idx],exercises:ids.filter(id=>!blocked.includes(id)).map(id=>({...catalog.find(e=>e.id===id),sets:3,rest:60,load:0,doneSets:[]})),cardio:{minutes:p.goal==="emagrecimento"?12:10,mode:"caminhada ou bicicleta"}}));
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
 renderMetrics();
 $("#progressTotal").textContent=state.logs.length;
 const today=new Date();let streak=0;for(let i=0;i<30;i++){const d=new Date(today);d.setDate(d.getDate()-i);if(state.logs.some(l=>new Date(l.date).toDateString()===d.toDateString()))streak++;else if(i>0)break}$("#streak").textContent=streak+" dias";
 const latest={};state.logs.forEach(l=>l.exercises.forEach(e=>{if(e.sets.length){const max=Math.max(...e.sets.map(s=>+s.load||0));if(!latest[e.id]||new Date(l.date)>new Date(latest[e.id].date))latest[e.id]={name:e.name,load:max,date:l.date}}}));
 const hist=$("#loadHistory");const entries=Object.values(latest);hist.innerHTML=entries.length?entries.map(e=>`<div class="load-row"><span>${esc(e.name)}<small class="muted"> · ${new Date(e.date).toLocaleDateString("pt-BR")}</small></span><strong>${e.load} kg</strong></div>`).join(""):'<p class="muted">Seus registros aparecerão aqui após os treinos.</p>';
 const rec=[];state.plan.forEach(d=>d.exercises.forEach(e=>{const history=state.logs.filter(l=>l.exercises?.some(x=>x.id===e.id&&x.sets?.length)).sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,2).map(l=>l.exercises.find(x=>x.id===e.id));if(!history.length)return;const target=parseRep(String(e.reps).split(/[–-]/).pop());const hit=history.length===2&&history.every(x=>x.sets.length>=e.sets&&x.sets.every(s=>parseRep(s.reps)>=target));if(hit)rec.push({name:e.name,load:e.load,type:"up",text:"Meta atingida em duas sessões consecutivas. Se a execução foi controlada e sem dor, considere o menor aumento disponível (em geral 2–5%)."});else if(history.length>=2)rec.push({name:e.name,load:e.load,type:"hold",text:"Mantenha a carga e busque completar as séries e repetições previstas com boa técnica antes de aumentar."})}));
 $("#recommendations").innerHTML=rec.length?rec.slice(0,6).map(r=>`<div class="recommendation"><b>${r.type==="up"?"↑ Possível progressão":"＝ Manter carga"}: ${esc(r.name)}</b>${r.text}</div>`).join(""):'<div class="recommendation"><b>Construa sua consistência</b>Registre as séries e repetições. O app compara as duas sessões mais recentes por exercício; aumentos só devem ser considerados se a técnica estiver controlada e não houver dor.</div>';
 const days=$("#historyDays");days.innerHTML="";for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const done=state.logs.some(l=>new Date(l.date).toDateString()===d.toDateString());days.innerHTML+=`<div class="history-day ${done?"done":""}">${DAYS[d.getDay()]}<br><b>${d.getDate()}</b><br>${done?"✓":"—"}</div>`}
}
function parseRep(s){const n=String(s).match(/\d+/g);return n?+n[n.length-1]:0}
function renderLibrary(){const q=($("#exerciseSearch").value||"").toLowerCase(),group=$("#libraryGroup")?.value||"",equipment=$("#libraryEquipment")?.value||"";const all=[...new Map([...catalog,...state.plan.flatMap(d=>d.exercises)].map(e=>[e.id,e])).values()].filter(e=>(e.name+" "+e.group+" "+(e.equipment||"")).toLowerCase().includes(q)&&(!group||e.group===group)&&(!equipment||e.equipment===equipment));$("#libraryCount").textContent=`${all.length} exercícios encontrados na biblioteca`;$("#libraryList").innerHTML=all.map(e=>`<article class="library-card"><div class="exercise-thumb">${e.icon}</div><div class="grow"><h3>${esc(e.name)}</h3><p>${esc(e.group)} · ${esc(e.equipment||"Equipamento variado")} · ${e.sets} séries · ${esc(e.reps)}</p><p>${esc(e.tips)}</p><a class="video-link" href="${videoUrl(e)}" target="_blank" rel="noopener">▶ Assistir demonstração no YouTube</a></div></article>`).join("")||'<p class="muted">Nenhum exercício encontrado.</p>'}
$("#exerciseSearch").oninput=renderLibrary;$("#libraryGroup").onchange=renderLibrary;$("#libraryEquipment").onchange=renderLibrary;

// Backup integral em JSON: perfil, ficha, histórico, métricas e configurações locais.
function downloadText(filename,text){const blob=new Blob([text],{type:"application/json;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
$("#exportBackupBtn").onclick=()=>{const payload={app:"FitPlanner PRO",schema:1,exportedAt:new Date().toISOString(),version:"1.4.0",dataSchema:DATA_SCHEMA,state};const filename=`fitplanner-backup-${new Date().toISOString().slice(0,10)}.json`;const content=JSON.stringify(payload,null,2);if(window.AndroidBridge?.saveBackup)window.AndroidBridge.saveBackup(filename,content);else downloadText(filename,content);toast("Preparando exportação do backup.")};
$("#importBackupBtn").onclick=()=>$("#backupFile").click();
$("#backupFile").onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const data=JSON.parse(await file.text());if(data.app!=="FitPlanner PRO"||!data.state||!Array.isArray(data.state.plan)||!Array.isArray(data.state.logs))throw new Error("Arquivo incompatível");if(!confirm("Restaurar este backup? Os dados atuais serão substituídos."))return;state={...defaultState,...data.state,dataSchema:DATA_SCHEMA,plan:Array.isArray(data.state.plan)?data.state.plan:[],logs:Array.isArray(data.state.logs)?data.state.logs:[],metrics:Array.isArray(data.state.metrics)?data.state.metrics:[]};save();if(state.profile)fillProfile(state.profile);renderDashboard();renderProgress();renderAgenda();renderLibrary();toast("Backup restaurado com sucesso.")}catch(err){alert("Não foi possível restaurar o arquivo. Verifique se ele é um backup válido do FitPlanner PRO.")}finally{e.target.value=""}};
function renderMetrics(){const wrap=$("#metricsHistory");if(!wrap)return;const rows=[...(state.metrics||[])].sort((a,b)=>b.date.localeCompare(a.date));wrap.innerHTML=rows.length?rows.slice(0,12).map(m=>`<div class="metric-row"><b>${new Date(m.date+"T12:00:00").toLocaleDateString("pt-BR")}</b><span>${m.weight?`Peso ${m.weight} kg`:""} ${m.waist?`· Cintura ${m.waist} cm`:""} ${m.chest?`· Peito ${m.chest} cm`:""} ${m.arm?`· Braço ${m.arm} cm`:""} ${m.thigh?`· Coxa ${m.thigh} cm`:""}</span></div>`).join(""):'<p class="muted">Adicione sua primeira medição.</p>';const chart=$("#weightChart"),weights=rows.filter(m=>m.weight).slice(0,8).reverse();if(chart)chart.innerHTML=weights.length?`<div class="weight-chart-bars">${weights.map(m=>`<div class="weight-bar-wrap"><b>${m.weight}</b><span style="height:${Math.max(12,Math.min(100,(m.weight/Math.max(...weights.map(x=>x.weight)))*100))}%"></span><small>${new Date(m.date+"T12:00:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"2-digit"})}</small></div>`).join("")}</div><p class="muted">Peso corporal · kg</p>`:'<p class="muted">O gráfico de peso aparecerá após registrar medições com peso.</p>'}
$("#metricDate").value=new Date().toISOString().slice(0,10);
$("#metricsForm").addEventListener("submit",e=>{e.preventDefault();const item={date:$("#metricDate").value,weight:+$("#metricWeight").value||null,waist:+$("#metricWaist").value||null,chest:+$("#metricChest").value||null,arm:+$("#metricArm").value||null,thigh:+$("#metricThigh").value||null};if(!Object.values(item).some((v,i)=>i>0&&v))return toast("Informe ao menos uma medida.");state.metrics=(state.metrics||[]).filter(x=>x.date!==item.date);state.metrics.push(item);save();renderMetrics();e.target.reset();$("#metricDate").value=new Date().toISOString().slice(0,10);toast("Medições salvas.")});

$("#resetBtn").onclick=()=>{if(confirm("Apagar perfil, ficha e histórico deste aparelho? Esta ação não pode ser desfeita.")){localStorage.removeItem(KEY);state={...defaultState,metrics:[]};fillProfile(null);save();go("dashboard");toast("Dados apagados.")}};
function init(){if(state.profile)fillProfile(state.profile);else setWeekdayChecks(defaultWeekdays(+$("#days").value));renderDashboard();renderProgress();if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
init();
