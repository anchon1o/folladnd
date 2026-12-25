/* ================= CONDUCIR A PARTIDA =================
   O máster manda escenas, peticións de tirada e ordes; cada xogador aplícaas na súa folla cun toque.
   Ninguén escribe na folla doutro: a orde queda anotada en S.ordes ao aplicala. */
const MD={ferramenta:'',quen:null,k:'dano',v:'',ped:'sk:percepcion',cd:'',et:'',ex:'',en:'',abertos:{}};
const ORDES={dano:'Quitar vida',cura:'Curar',xp:'Dar experiencia',ouro:'Dar ouro',obx:'Dar un obxecto',est:'Poñer un estado',estq:'Quitar un estado',insp:'Dar inspiración',txt:'Mandar unha mensaxe'};
const quenes=()=>MD.quen?PA.heroes.filter(h=>MD.quen.has(h.folla)):PA.heroes;
const opcPed=()=>`<option value="ini">Iniciativa</option><optgroup label="Habilidades">${SKILLS.map(([k,n])=>`<option value="sk:${k}">${n}</option>`).join('')}</optgroup><optgroup label="Salvacións">${ABIL.map(([k,n])=>`<option value="sv:${k}">Salvación de ${n}</option>`).join('')}</optgroup><optgroup label="Características">${ABIL.map(([k,n])=>`<option value="ab:${k}">Proba de ${n}</option>`).join('')}</optgroup>`.replace(`value="${MD.ped}"`,`value="${MD.ped}" selected`);
const nomePed=v=>{const[t,k]=v.split(':');return t==='ini'?'Iniciativa':t==='sk'?SKN[k]:t==='sv'?'Salvación de '+ABN[k]:'Proba de '+ABN[k]};
const quenH=()=>`<div class="quenes">${PA.heroes.map(h=>`<button class="cond ${!MD.quen||MD.quen.has(h.folla)?'on':''}" data-md="quen" data-id="${esc(h.folla)}">${esc(h.r.n)}</button>`).join('')||'<span class="muted">Aínda non hai heroes na mesa.</span>'}</div>`;
function escenaH(){const e=PA.estado&&PA.estado.escena;return e&&(e.t||e.x)?`<div class="escena"><b>${esc(e.t)}</b><p>${esc(e.x)}</p></div>`:''}
function mandoH(){const E=PA.estado,Z=PA.segredo,F=MD.ferramenta;Z.escenas=Z.escenas||[];
 const b=(k,g,n)=>`<button data-md="usa" data-id="${k}" class="${F===k?'on':''}"><i class="gi" style="--i:var(--g-${g})"></i><span>${n}</span></button>`;
 let h=`<div class="mando">${b('escena','scroll-unfurled','Escena')}${b('ped','rolling-dices','Pedir tirada')}${b('orde','swap-bag','Dar e quitar')}${b('segredo','semi-closed-eye','Segredos')}${b('sesion','campfire',E.ses?'Rematar':'Comezar')}</div>`;
 if(F==='escena')h+=`<div class="caixa">${escenaH()?`<p class="hint">O grupo está a ver:</p>${escenaH()}<div class="addrow"><button class="btn small ghost" data-md="tapa">Retirar a escena</button></div>`:''}
  <h3>Preparar unha escena</h3><input id="md-et" data-mdv="et" value="${esc(MD.et)}" maxlength="80" placeholder="A taberna do Farol" aria-label="Título"><textarea id="md-ex" data-mdv="ex" rows="3" maxlength="2000" placeholder="O que leredes en voz alta: que ven, que oen, que cheira." aria-label="Texto para o grupo">${esc(MD.ex)}</textarea><input id="md-en" data-mdv="en" value="${esc(MD.en)}" maxlength="600" placeholder="Nota só para ti" aria-label="Nota do máster">
  <div class="addrow"><button class="btn small red" data-md="amosa">Amosar ao grupo</button><button class="btn small" data-md="gardaesc">Gardar para despois</button></div>
  ${Z.escenas.map((e,i)=>`<div class="item lixo"><span><b>${esc(e.t||'Escena')}</b> <small>${esc(e.n||e.x.slice(0,60))}</small></span><span class="acc2"><button class="rb" data-md="solta" data-id="${i}">Amosar</button><button class="rb" data-md="editaesc" data-id="${i}">Editar</button><button class="ib" data-md="quitaesc" data-id="${i}" aria-label="Quitar">${ic('x',15)}</button></span></div>`).join('')}</div>`;
 if(F==='ped'){const P=E.ped,res=P?PA.heroes.filter(x=>P.quen.includes(x.folla)).map(x=>({n:x.r.n,t:PA.tiradas.find(t=>t.x.p===P.id&&t.x.f===x.folla)})):[],cd=P?+(Z.cds||{})[P.id]||0:0;
  h+=`<div class="caixa">${quenH()}<div class="linha"><select id="md-ped" data-mdv="ped" aria-label="Que tirada">${opcPed()}</select><input id="md-cd" data-mdv="cd" type="number" inputmode="numeric" value="${esc(MD.cd)}" placeholder="CD segreda" aria-label="Dificultade, só para ti"><button class="btn red" data-md="pide">Pedir</button></div>
  ${P?`<h3>${esc(P.l)}${cd?` <small>CD ${cd}</small>`:''}</h3><ol class="orde">${res.map(x=>`<li><b>${esc(x.n)}</b><small>${x.t?`<strong>${esc(x.t.x.t)}</strong>${cd?(+x.t.x.t>=cd?' supera':' non chega'):''}${x.t.x.c==='max'?' vinte natural!':x.t.x.c==='min'?' un natural':''}`:'agardando…'}</small></li>`).join('')}</ol><div class="addrow"><button class="btn small ghost" data-md="pecha">Pechar a petición</button></div>`:''}</div>`}
 if(F==='orde')h+=`<div class="caixa">${quenH()}<div class="linha"><select id="md-k" data-mdv="k" aria-label="Que">${Object.entries(ORDES).map(([k,n])=>`<option value="${k}" ${MD.k===k?'selected':''}>${n}</option>`).join('')}</select>${MD.k==='insp'?'':/^est/.test(MD.k)?`<select id="md-v" data-mdv="v" aria-label="Estado">${CONDS.map(c=>`<option ${MD.v===c?'selected':''}>${c}</option>`).join('')}</select>`:`<input id="md-v" data-mdv="v" ${/dano|cura|xp|ouro/.test(MD.k)?'type="number" inputmode="numeric" placeholder="Canto"':`maxlength="200" placeholder="${MD.k==='obx'?'Que obxecto':'Que lle dis'}"`} value="${esc(MD.v)}" aria-label="Valor">`}<button class="btn red" data-md="manda">Mandar</button></div><p class="hint">A cada xogador sáelle un aviso e aplícao na súa folla cun toque.</p>
  ${(E.ord||[]).slice(-4).reverse().map(o=>`<div class="item lixo"><span>${esc(ORDES[o.k])}${o.k==='insp'?'':': '+esc(o.v)} <small>${esc(PA.heroes.filter(x=>o.p.includes(x.folla)).map(x=>x.r.n).join(', '))}</small></span><small>${new Set(PA.tiradas.filter(t=>t.x.k==='feito'&&t.x.p===o.id).map(t=>t.x.f)).size} de ${o.p.length}</small></div>`).join('')}</div>`;
 if(F==='segredo')h+=`<div class="caixa"><h3>Só para os teus ollos</h3><textarea id="md-notas" data-mds="notas" rows="7" maxlength="60000" placeholder="Pistas, nomes, tramas, o que agocha o taberneiro…" aria-label="Notas segredas">${esc(Z.notas||'')}</textarea><p class="hint">Ningún xogador recibe isto. Garda tamén aquí o combate, para seguilo desde outro aparello.</p></div>`;
 if(F==='sesion')h+=E.ses?`<div class="caixa"><h3>Rematar a sesión ${+E.ses.n}</h3><textarea id="md-ex2" data-mdv="fin" rows="3" maxlength="3000" placeholder="Que pasou hoxe? Quedará na crónica da campaña." aria-label="Resumo">${esc(MD.fin||'')}</textarea><div class="linha"><input id="md-px" data-mdv="px" type="number" inputmode="numeric" value="${esc(MD.px||'')}" placeholder="Experiencia para cada quen" aria-label="Experiencia"><button class="btn red" data-md="remata">Rematar a sesión</button></div></div>`
  :`<div class="caixa"><p>Mentres dura a sesión, os aparellos do grupo están atentos aos teus avisos desde calquera lapela.</p><div class="addrow"><button class="btn red" data-md="comeza">Comezar a sesión ${((PA.grupo.sesions||[]).length)+1}</button></div></div>`;
 return h}
function textoOrde(o){const v=o.v;return{dano:`Perdes ${v} PV`,cura:`Recuperas ${v} PV`,xp:`Gañas ${v} PX`,ouro:`Recibes ${v} po`,obx:`Recibes: ${v}`,est:`Quedas ${String(v).toLowerCase()}`,estq:`Xa non estás ${String(v).toLowerCase()}`,insp:'Recibes inspiración',txt:v}[o.k]||''}

/* ---------- chega algo novo ---------- */
function recibePartida(r){const vella=PA&&PA.codigo===r.codigo?PA:null;
 r.segredo=r.segredo||{};
 if(vella){if(pend.estado)r.estado=vella.estado;if(pend.segredo)r.segredo=vella.segredo;for(const k in gardaGrupo.k||{})r.grupo[k]=vella.grupo[k]}
 PA=r;const ult=r.tiradas.length?r.tiradas[0].i:0;NB.vistas=NB.vistas||{};
 if(r.master){
  const g=r.segredo.enc;if(g&&g.list&&ENC.partida!==r.codigo&&(ENC.partida||!ENC.list.length)){ENC=Object.assign({round:1,turn:0,list:[]},g,{partida:r.codigo});sSet('heroes:enc',JSON.stringify(ENC))}else if(!g&&ENC.partida&&ENC.partida!==r.codigo)ENC={round:1,turn:0,list:[],started:false,partida:r.codigo};
  let muda=false;if(ENC.partida===r.codigo)for(const h of r.heroes){const c=ENC.list.find(x=>x.pcId===h.folla);if(c&&(c.hp!==+h.r.hp||c.max!==+h.r.mx||c.ac!==+h.r.ac)){Object.assign(c,{hp:+h.r.hp,max:+h.r.mx,ac:+h.r.ac});muda=true}}
  const desde=NB.vistas[r.codigo];
  if(desde!=null)for(const t of r.tiradas.filter(t=>t.i>desde).reverse()){
   if(t.x.k==='fin'&&ENC.started&&ENC.list[ENC.turn]&&ENC.list[ENC.turn].pcId===t.x.f){pasaQuenda();muda=true}
   const P=r.estado.ped;if(P&&P.k==='ini'&&t.x.p===P.id){const h=r.heroes.find(x=>x.folla===t.x.f);if(h){let c=ENC.list.find(x=>x.pcId===t.x.f);if(!c){c={pcId:t.x.f,note:''};ENC.list.push(c)}Object.assign(c,{name:String(h.r.n),hp:+h.r.hp,max:+h.r.mx,ac:+h.r.ac,init:+t.x.t||0});sortEnc();muda=true}}}
  if(muda){saveEnc();if($('#encModal').classList.contains('open')&&!$('#encModal').contains(document.activeElement))renderEnc()}}
 else{const a=vella&&vella.estado,E=r.estado,e=x=>JSON.stringify(x&&x.escena||'');
  if(vella&&e(E)!==e(a)&&E.escena){toast('Nova escena: '+(E.escena.t||''));zoa()}
  const toca=x=>x&&x.started&&x.list&&x.list[x.turn]&&x.list[x.turn].f===S.id;if(toca(E)&&!toca(a)){toast('É a túa quenda!');zoa()}}
 if(NB.vistas[r.codigo]!==ult){NB.vistas[r.codigo]=ult;saveNB()}
 pintaAviso()}
const zoa=()=>{try{navigator.vibrate&&navigator.vibrate([60,40,60])}catch(e){}};
function pasaQuenda(){ENC.turn++;if(ENC.turn>=ENC.list.length){ENC.turn=0;ENC.round++}}

/* ---------- aviso ao xogador, visible en calquera lapela ---------- */
let avisoVisto='';
function pintaAviso(){let el=$('#avisoM');if(!el){document.body.insertAdjacentHTML('beforeend','<aside class="aviso noprint" id="avisoM" role="status" hidden></aside>');el=$('#avisoM')}
 el.hidden=true;if(!PA||!NB.clave)return;const meus=PA.heroes.filter(h=>h.meu),eu=meus.find(h=>h.folla===S.id),E=PA.estado||{},feitas=S.ordes||[],corte=Date.now()-12*36e5;
 const bot=(k,t,c='red')=>`<button class="btn small ${c}" data-md="${k}">${t}</button>`;let h='',id='';
 if(eu){const P=E.ped,o=(E.ord||[]).find(o=>o.p.includes(S.id)&&o.t>corte&&!feitas.includes(o.id));
  if(o){id=o.id;h=`<b>${o.k==='txt'?'O máster diche':'O máster'}</b><p>${esc(textoOrde(o))}</p>${bot('aplica',o.k==='txt'?'Lido':'Aplicar')}${o.k==='txt'?'':bot('ignora','Ignorar','ghost')}`}
  else if(P&&P.t>corte&&P.quen.includes(S.id)&&!feitas.includes(P.id)){id=P.id;h=`<b>O máster pide</b><p>${esc(P.l)}</p>${bot('tira','Tirar')}${bot('ignoraped','Agora non','ghost')}`}
  else if(E.started&&E.list&&E.list[E.turn]&&E.list[E.turn].f===S.id&&!PA.master){id='q'+E.round+'-'+E.turn;h=`<b>É a túa quenda</b><p>Rolda ${+E.round||1}</p>${bot('fin','Rematar a quenda')}`}}
 else if(!PA.master){const x=meus.find(m=>(E.ord||[]).some(o=>o.p.includes(m.folla)&&o.t>Date.now()-36e5)||E.ped&&E.ped.quen.includes(m.folla));if(x&&index.some(i=>i.id===x.folla)&&x.folla!==S.id&&E.ses){id='c'+x.folla;h=`<b>${esc(PA.nome)}</b><p>Hai avisos para ${esc(x.r.n)}</p><button class="btn small red" data-nb="abre" data-id="${esc(x.folla)}">Abrir a folla</button>`}}
 if(!h)return;el.innerHTML=h;el.hidden=false;if(id!==avisoVisto){avisoVisto=id;if(id[0]!=='q')zoa()}}
const marca=id=>{S.ordes=(S.ordes||[]).concat(id).slice(-60)};
const ordeAgora=()=>(PA.estado.ord||[]).find(o=>o.p.includes(S.id)&&o.t>Date.now()-12*36e5&&!(S.ordes||[]).includes(o.id));
async function aplicaOrde(o){marca(o.id);const v=o.v,n=Math.max(0,Math.floor(+v||0));
 if(o.k==='dano'){const t=S.dmgType;S.dmgType='';takeDamage(n);S.dmgType=t}
 if(o.k==='cura'){if(!(+S.hpCur)){S.deathS=0;S.deathF=0}S.hpCur=Math.min(+S.hpMax||0,(+S.hpCur||0)+n);chron(`Recupera ${n} PV`)}
 if(o.k==='xp'){S.xp=(+S.xp||0)+n;S.diary.unshift({date:new Date().toISOString().slice(0,10),title:o.s?`${PA.nome}, sesión ${o.s}`:PA.nome,xp:n,text:'',applied:true});renderDiary()}
 if(o.k==='ouro')S.coins.po=(+S.coins.po||0)+n;
 if(o.k==='obx'){S.items.push({name:String(v),qty:1,wt:0});renderItems()}
 if(o.k==='est'&&!S.conds.includes(v))S.conds=[...S.conds,v];
 if(o.k==='estq')S.conds=S.conds.filter(c=>c!==v);
 if(o.k==='insp')S.inspiration=true;
 fill();derived();await saveNow();if(o.k!=='dano'&&o.k!=='txt')toast(textoOrde(o));mandaTirada({k:'feito',l:'',t:'',p:o.id});pintaAviso()}
function tiraPedida(P){PEDIDA=P.id;try{const[t,k]=P.k.split(':'),d100=SYS.mech==='d100';
  if(t==='ini')rollD20(mod(S.abil.des)+(+S.initBonus||0),'Iniciativa');
  else if(t==='sk'&&SKN[k])d100?rollD100(skVal(k),SKN[k]):rollD20(skillB(k),SKN[k]);
  else if(ABN[k])d100?rollD100(S.abil[k],P.l):rollD20(mod(S.abil[k])+(t==='sv'&&S.saveProf[k]?pbNow():0),P.l);
  else{toast('A túa folla non ten esa tirada');return}
 }finally{PEDIDA=''}marca(P.id);save();pintaAviso()}
/* na mesa do máster, sumar ou restar PV a un heroe da partida mándao como orde */
function ordeDesdeMesa(c,k,n){if(!PA||!PA.master||!c.pcId||!PA.heroes.some(h=>h.folla===c.pcId))return false;novaOrde([c.pcId],k,n);toast(`${c.name}: ${k==='dano'?'−':'+'}${n} PV, á espera de que o aplique`);return true}
function novaOrde(p,k,v,s){PA.estado.ord=(PA.estado.ord||[]).filter(o=>o.t>Date.now()-12*36e5).slice(-30).concat({id:uid(),t:Date.now(),p,k,v,s});gardaMaster('estado')}

document.addEventListener('click',async e=>{const b=e.target.closest('[data-md]');if(!b||!PA)return;const k=b.dataset.md,id=b.dataset.id,E=PA.estado,Z=PA.segredo;let pinta=true;
 if(k==='usa')MD.ferramenta=MD.ferramenta===id?'':id;
 if(k==='quen'){if(!MD.quen)MD.quen=new Set(PA.heroes.map(h=>h.folla));MD.quen.has(id)?MD.quen.delete(id):MD.quen.add(id);if(MD.quen.size===PA.heroes.length)MD.quen=null}
 if(k==='amosa'||k==='gardaesc'){if(!MD.et.trim()&&!MD.ex.trim()){toast('Escribe primeiro a escena');return}if(k==='amosa'){E.escena={t:MD.et,x:MD.ex};gardaMaster('estado');toast('O grupo xa a ve')}else{Z.escenas.push({t:MD.et,x:MD.ex,n:MD.en});gardaMaster('segredo');toast('Escena gardada')}MD.et=MD.ex=MD.en=''}
 if(k==='solta'){const x=Z.escenas[+id];E.escena={t:x.t,x:x.x};gardaMaster('estado');toast('O grupo xa a ve')}
 if(k==='editaesc'){const x=Z.escenas.splice(+id,1)[0];Object.assign(MD,{et:x.t,ex:x.x,en:x.n||''});gardaMaster('segredo')}
 if(k==='quitaesc'){Z.escenas.splice(+id,1);gardaMaster('segredo')}
 if(k==='tapa'){delete E.escena;gardaMaster('estado')}
 if(k==='pide'||k==='manda'){const p=quenes().map(h=>h.folla);if(!p.length){toast('Escolle polo menos un heroe');return}
  if(k==='pide'){E.ped={id:uid(),t:Date.now(),k:MD.ped,l:nomePed(MD.ped),quen:p};Z.cds=+MD.cd?{[E.ped.id]:+MD.cd}:{};gardaMaster('estado');gardaMaster('segredo');toast('Pedido ao grupo')}
  else{const v=/^est/.test(MD.k)?MD.v&&CONDS.includes(MD.v)?MD.v:CONDS[0]:MD.v;if(MD.k!=='insp'&&!String(v).trim()){toast('Falta dicir canto ou que');return}if(/dano|cura|xp|ouro/.test(MD.k)&&!(+v>0)){toast('Ten que ser un número maior ca cero');return}novaOrde(p,MD.k,/dano|cura|xp|ouro/.test(MD.k)?Math.floor(+v):v);if(!/^est/.test(MD.k))MD.v='';toast('Mandado')}}
 if(k==='pecha'){delete E.ped;gardaMaster('estado')}
 if(k==='comeza'){E.ses={t:Date.now(),n:(PA.grupo.sesions||[]).length+1};gardaMaster('estado');MD.ferramenta='escena';toast('Comeza a sesión')}
 if(k==='remata'){const n=E.ses.n,px=Math.max(0,Math.floor(+MD.px||0));PA.grupo.sesions=[{n,t:Date.now(),x:(MD.fin||'').trim(),xp:px}].concat(PA.grupo.sesions||[]).slice(0,80);gardaGrupo('sesions');if(px&&PA.heroes.length)novaOrde(PA.heroes.map(h=>h.folla),'xp',px,n);delete E.ses;delete E.escena;delete E.ped;gardaMaster('estado');MD.fin=MD.px='';MD.ferramenta='';toast('Sesión rematada')}
 if(k==='aplica'){const o=ordeAgora();if(o)aplicaOrde(o);pinta=false}
 if(k==='ignora'){const o=ordeAgora();if(o){marca(o.id);save()}pintaAviso();pinta=false}
 if(k==='tira'){if(E.ped)tiraPedida(E.ped);pinta=false}
 if(k==='ignoraped'){marca(E.ped.id);save();pintaAviso();pinta=false}
 if(k==='fin'){b.disabled=true;mandaTirada({k:'fin',l:'',t:''});$('#avisoM').hidden=true;pinta=false}
 if(pinta&&libTab==='partida')pintaPartida()});
$('#mobleBody').addEventListener('input',e=>{const t=e.target;if(t.dataset.mdv)MD[t.dataset.mdv]=t.value;if(t.dataset.mds&&PA){PA.segredo[t.dataset.mds]=t.value;gardaMaster('segredo')}});
$('#mobleBody').addEventListener('change',e=>{if(e.target.tagName!=='SELECT')return;if(e.target.dataset.mdv)MD[e.target.dataset.mdv]=e.target.value;if(e.target.dataset.mdv==='k')MD.v='';if(e.target.dataset.mdv){e.target.blur();pintaPartida()}});
$('#mobleBody').addEventListener('focusout',e=>{if(e.target.tagName==='SELECT'&&pintaPartida.pend){pintaPartida.pend=0;setTimeout(()=>{if(libTab==='partida')pintaPartida()},60)}});
