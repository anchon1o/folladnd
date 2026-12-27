/* ================= LIBRO A SALVO E PARTIDAS =================
   Todo se garda primeiro no aparello. Se o libro ten clave, cópiase tamén na nube.
   Sen contas: quen ten a clave ten o libro. Esquema en supabase-dnd.sql. */
const NUBE_URL=window.NUBE_URL||'https://ofupwqrzbtzykvnyocue.supabase.co',NUBE_CHAVE='sb_publishable_bGQqNOI6ibX5yk_5ll8C9A_QYqknqLZ';
let NB={clave:'',revs:{},susio:{},sinal:{},ret:{},ultima:0,partida:'',amosa:true,agocha:0},LIXO=[],MINAS=[],PA=null,libTab='heroes',nubeErro='',subindo=false,baixando=false,tSube,tResumo,tEnc,tGrupo,tVe;
const ALFA='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const ESCUDOS=['wolf-head','crown','death-skull','campfire','crystal-ball','crossed-swords','lyre','mountains'];
const nubeClaveNova=()=>{const b=crypto.getRandomValues(new Uint8Array(64));let s='';for(const x of b)if(x<248&&s.length<16)s+=ALFA[x%31];return s.length<16?nubeClaveNova():s.match(/.{4}/g).join('-')};
const nubeClaveLimpa=t=>{const m=String(t||'').match(/libro=([^&\s]+)/);const s=(m?m[1]:String(t||'')).toUpperCase().replace(/[^A-Z0-9]/g,'');return s.length===16?s.match(/.{4}/g).join('-'):''};
const pegada=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=(a*33)^c;b=(b*31)^c}return(a>>>0).toString(36)+(b>>>0).toString(36)+s.length};
const saveNB=()=>sSet('heroes:nube',JSON.stringify(NB)),saveLixo=()=>sSet('heroes:lixo',JSON.stringify(LIXO)),saveIndex=()=>sSet('heroes:index',JSON.stringify(index));
const meta=c=>({id:c.id,name:c.name,cls:c.cls,level:c.level});
async function leFolla(id){if(id===S.id)return S;const r=await sGet('heroes:char:'+id);if(!r)return null;try{return hydrate(JSON.parse(r))}catch(e){return null}}
const AVISOS={sen_libro:'Esa clave non abre ningún libro',clave_mala:'A clave ten 16 letras e números',sen_partida:'Non hai ningunha partida con ese código',partida_chea:'Esa partida xa ten 16 heroes',libro_cheo:'O libro da nube está cheo: borra algún heroe',folla_grande:'Esta folla é grande de máis para a nube',nube_chea:'Agora mesmo non caben máis libros na nube',moitos_libros:'Hai moita xente abrindo libros: proba dentro dun anaco',moitas_partidas:'Xa levas 20 partidas: borra algunha',sen_rede:'Sen conexión: segue gardado neste aparello',sen_instalar:'A nube aínda non está activada'};
async function nube(fn,args){
 let r;try{r=await fetch(NUBE_URL+'/rest/v1/rpc/dnd_'+fn,{method:'POST',headers:{apikey:NUBE_CHAVE,'Content-Type':'application/json'},body:JSON.stringify(fn==='crea'?args:Object.assign({p_clave:NB.clave},args))})}catch(e){throw new Error('sen_rede')}
 let j=null;try{j=await r.json()}catch(e){}
 if(r.ok)return j;
 throw new Error(r.status===404?'sen_instalar':j&&AVISOS[j.message]?j.message:r.status>=500||r.status===429?'sen_rede':'fallo')}
const avisa=e=>toast(AVISOS[e.message]||'Non saíu. Proba outra vez');

/* ---------- estado á vista ---------- */
function nubeEstado(){const el=$('#saveState');
 const n=Object.keys(NB.susio).length;
 if(el&&el.textContent!=='Gardando…')el.textContent=!NB.clave?'Só neste aparello':nubeErro?'Gardado aquí · nube en espera':n?'Subindo á nube…':'Gardado aquí e na nube';
 const f=$('#salvaBar');if(f)f.hidden=!!NB.clave||isEmpty(S)||!S.name||Date.now()<NB.agocha}

/* ---------- subir ---------- */
function nubeSyncChar(){
 if(S.name&&navigator.storage&&navigator.storage.persist&&!NB.persiste){NB.persiste=1;navigator.storage.persist().catch(()=>{})}
 if(NB.clave&&!isEmpty(S)&&NB.sinal[S.id]!==pegada(JSON.stringify(S))){NB.susio[S.id]=1;saveNB();clearTimeout(tSube);tSube=setTimeout(nubeSube,2000)}
 nubeResumo();nubeEstado()}
async function nubeSube(){
 if(subindo||baixando||!NB.clave){if(NB.clave){clearTimeout(tSube);tSube=setTimeout(nubeSube,1500)}return}
 const ids=Object.keys(NB.susio);if(!ids.length)return;subindo=true;const clave=NB.clave;
 try{for(const id of ids){
  const raw=await sGet('heroes:char:'+id);if(!raw||!index.some(x=>x.id===id)){delete NB.susio[id];continue}
  const p=pegada(raw),o=JSON.parse(raw),ret=o.portrait||'';delete o.portrait;const pr=pegada(ret);
  let res;try{res=await nube('garda',{p_id:id,p_base:NB.revs[id]||0,p_data:o,p_retrato:NB.ret[id]===pr?null:ret})}catch(e){if(['folla_grande','libro_cheo'].includes(e.message)){delete NB.susio[id];NB.sinal[id]=p;avisa(e);continue}throw e}
  if(clave!==NB.clave)return;
  if(res.conflito){await nubeConflito(id,raw);continue}
  NB.revs[id]=res.rev;NB.ret[id]=pr;NB.sinal[id]=p;
  const agora=await sGet('heroes:char:'+id);if(agora&&pegada(agora)===p)delete NB.susio[id]}
  nubeErro='';NB.ultima=Date.now()}
 catch(e){nubeErro=e.message}
 finally{subindo=false;await saveNB();nubeEstado();
  if(Object.keys(NB.susio).length){clearTimeout(tSube);tSube=setTimeout(nubeSube,nubeErro?30000:1500)}
  if(libTab==='salvo'&&$('#mobleModal').classList.contains('open'))pintaSalvo()}}
/* Outro aparello gardou antes: quedan as dúas follas, non se perde nada. */
async function nubeConflito(id,raw){
 const f=await nube('le',{p_id:id});if(!f)return;
 const o=JSON.parse(raw),meu=Object.assign({},o);delete meu.portrait;
 const ordena=x=>Array.isArray(x)?x.map(ordena):x&&typeof x==='object'?Object.keys(x).sort().reduce((a,k)=>(a[k]=ordena(x[k]),a),{}):x;
 if(JSON.stringify(ordena(meu))!==JSON.stringify(ordena(f.data))){
  const c=Object.assign({},o,{id:uid(),name:(o.name||'Heroe')+' (copia)'});await sSet('heroes:char:'+c.id,JSON.stringify(c));index.push(meta(c));NB.susio[c.id]=1;
  setTimeout(()=>toast(`${o.name||'O heroe'} cambiara tamén noutro aparello: gardei as dúas follas`),400)}
 await ponFolla(id,f)}
async function ponFolla(id,f){const o=hydrate(Object.assign({},f.data,{id,portrait:f.retrato||''})),raw=JSON.stringify(o);
 await sSet('heroes:char:'+id,raw);const m=index.find(x=>x.id===id);if(m)Object.assign(m,meta(o));else index.push(meta(o));LIXO=LIXO.filter(x=>x.id!==id);
 NB.revs[id]=f.rev;NB.sinal[id]=pegada(raw);NB.ret[id]=pegada(f.retrato||'');delete NB.susio[id];await saveIndex();await saveLixo();
 if(S.id===id){clearTimeout(saveT);S=o;resetUndo();renderAll()}else renderCharSel()}

/* ---------- baixar ---------- */
async function nubeBaixa(ruido){
 if(!NB.clave||baixando||subindo)return;baixando=true;let novos=0;
 try{
  if(!isEmpty(S)&&JSON.stringify(S)!==await sGet('heroes:char:'+S.id))await saveNow();
  const L=await nube('lista',{});const alla=new Set(L.map(x=>x.id));
  for(const x of L){const aqui=index.some(i=>i.id===x.id),rev=NB.revs[x.id]||0,lx=LIXO.find(i=>i.id===x.id);
   if(x.borrado){if(aqui&&!NB.susio[x.id]&&x.rev>rev){NB.revs[x.id]=x.rev;await aoLixo(x.id)}else if(!aqui&&!lx){LIXO.push({id:x.id,name:x.nome,cls:x.cls,level:x.lv,t:Date.parse(x.borrado),nube:1});NB.revs[x.id]=x.rev}continue}
   if(x.rev===rev&&(aqui||lx))continue;
   if(NB.susio[x.id]&&aqui)continue; // ao subir detectarase o conflito
   const f=await nube('le',{p_id:x.id});if(!f)continue;
   if(x.id===S.id&&JSON.stringify(S)!==await sGet('heroes:char:'+S.id))continue;
   await ponFolla(x.id,f);novos++}
  for(const m of index)if(!alla.has(m.id)){const c=await leFolla(m.id);if(c&&!isEmpty(c)){delete NB.revs[m.id];delete NB.ret[m.id];NB.susio[m.id]=1}}
  if(isEmpty(S)&&index.some(x=>x.id!==S.id)){const v=S.id;index=index.filter(x=>x.id!==v);await sDel('heroes:char:'+v);await saveIndex();await loadChar(index[0].id)}
  nubeErro='';NB.ultima=Date.now();if(novos&&ruido)toast(novos===1?'Un heroe ao día desde a nube':`${novos} heroes ao día desde a nube`)}
 catch(e){nubeErro=e.message;if(ruido)avisa(e)}
 finally{baixando=false;await saveNB();await saveLixo();nubeEstado();if(Object.keys(NB.susio).length)nubeSube();if($('#mobleModal').classList.contains('open'))pintaLibro()}}

/* ---------- papeleira ---------- */
async function aoLixo(id){const m=index.find(x=>x.id===id);if(!m)return;index=index.filter(x=>x.id!==id);LIXO.unshift(Object.assign({},m,{t:Date.now()}));delete NB.susio[id];await saveLixo();await saveIndex();
 if(S.id===id){clearTimeout(saveT);if(index[0])await loadChar(index[0].id);else{S=blank();resetUndo();renderAll();await saveNow()}}else renderCharSel()}
async function borraHeroe(id){const c=await leFolla(id);if(!c)return;
 if(!confirm(`Mandar a ${c.name||'este personaxe'} á papeleira? Poderás recuperalo durante 60 días.`))return;
 if(id===S.id)await saveNow();if(isEmpty(c)&&index.length>1){index=index.filter(x=>x.id!==id);await saveIndex();await sDel('heroes:char:'+id);if(S.id===id)await loadChar(index[0].id)}
 else await aoLixo(id);
 toast('Na papeleira');if(NB.clave)nube('borra',{p_id:id}).then(r=>{if(r&&r.rev){NB.revs[id]=r.rev;saveNB()}}).catch(()=>{NB.borrar=(NB.borrar||[]).concat(id);saveNB()});
 if($('#mobleModal').classList.contains('open'))pintaLibro()}
async function recupera(id){const x=LIXO.find(i=>i.id===id);if(!x)return;
 try{let raw=await sGet('heroes:char:'+id);
  if(NB.clave&&NB.revs[id]){const r=await nube('borra',{p_id:id,p_volver:true});NB.revs[id]=r.rev;NB.borrar=(NB.borrar||[]).filter(y=>y!==id);if(!raw){const f=await nube('le',{p_id:id});if(f)await ponFolla(id,f);raw=await sGet('heroes:char:'+id)}}
  if(!raw)throw new Error('sen_rede');LIXO=LIXO.filter(i=>i.id!==id);if(!index.some(i=>i.id===id))index.push(meta(JSON.parse(raw)));if(NB.clave)NB.susio[id]=NB.sinal[id]===pegada(raw)?undefined:1;if(!NB.susio[id])delete NB.susio[id];
  await saveLixo();await saveIndex();await saveNB();renderCharSel();pintaLibro();nubeSube();toast(`${x.name||'O heroe'} volveu ao libro`)}catch(e){avisa(e)}}
async function limpaLixo(){const vello=LIXO.filter(x=>x.t<Date.now()-60*864e5);for(const x of vello)await sDel('heroes:char:'+x.id);if(vello.length){LIXO=LIXO.filter(x=>!vello.includes(x));await saveLixo()}}

/* ---------- activar, unir, soltar ---------- */
async function nubeActiva(){if(NB.clave)return true;const k=nubeClaveNova();
 try{await nube('crea',{p_clave:k})}catch(e){avisa(e);return false}
 NB=Object.assign(NB,{clave:k,revs:{},susio:{},sinal:{},ret:{}});await saveNow();for(const m of index){const c=await leFolla(m.id);if(c&&!isEmpty(c))NB.susio[m.id]=1}await saveNB();await nubeSube();return true}
async function nubeAbre(t,calado){const k=nubeClaveLimpa(t);if(!k){toast(AVISOS.clave_mala);return false}if(k===NB.clave){nubeBaixa(true);return true}
 if(NB.clave&&!calado&&!confirm('Este aparello xa ten outro libro na nube. Se segues, os heroes de aquí xúntanse co libro novo. O outro segue intacto coa súa clave.'))return false;
 const vella=NB.clave;NB.clave=k;try{await nube('lista',{})}catch(e){NB.clave=vella;avisa(e);return false}
 Object.assign(NB,{revs:{},susio:{},sinal:{},ret:{},partida:'',borrar:[]});PA=null;MINAS=[];await saveNB();await nubeBaixa(false);if(!calado)toast('Libro aberto neste aparello');return true}
async function nubeSolta(){Object.assign(NB,{clave:'',revs:{},susio:{},sinal:{},ret:{},partida:'',borrar:[]});nubeErro='';PA=null;MINAS=[];await saveNB();renderLive();pintaAviso();nubeEstado();pintaLibro()}
const ligazon=(q,v)=>location.origin+location.pathname+'#'+q+'='+v;
async function pintaQR(el,t){if(!el)return;const ok=window.qrcode||await loadLib('https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js');if(!ok||!window.qrcode||!el.isConnected)return;try{const q=qrcode(0,'M');q.addData(t);q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){}}
async function manda(texto,url){if(navigator.share)try{await navigator.share({title:'Libro de Heroes',text:texto,url});return}catch(e){if(e.name==='AbortError')return}copia(url)}
const copia=t=>navigator.clipboard?.writeText(t).then(()=>toast('Copiado'),()=>prompt('Copia isto:',t));

/* ---------- partidas ---------- */
const nubeHeroes=()=>PA?PA.heroes:[];
const MINI={};
function mini(src){if(!src)return Promise.resolve('');const k=pegada(src);if(MINI[k]!=null)return Promise.resolve(MINI[k]);return new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=110;c.height=132;const s=Math.max(110/im.width,132/im.height);c.getContext('2d').drawImage(im,(110-im.width*s)/2,(132-im.height*s)/2,im.width*s,im.height*s);res(MINI[k]=c.toDataURL('image/jpeg',.74))};im.onerror=()=>res('');im.src=src})}
async function resumo(ch){const L=clamp(+ch.level||1,1,20);return{n:ch.name||'Heroe',c:ch.cls||'',l:L,r:ch.race||'',x:ch.player||'',hp:+ch.hpCur||0,mx:+ch.hpMax||0,tp:+ch.hpTemp||0,ac:+ch.ac||0,pp:10+mod(ch.abil.sab||10)+pbOf(L)*(ch.skills.percepcion||0),ini:mod(ch.abil.des||10)+(+ch.initBonus||0),st:(ch.conds||[]).slice(0,6),k:ch.conc||'',i:!!ch.inspiration,b:Object.fromEntries(SKILLS.map(([k,,a])=>[k,mod(ch.abil[a]||10)+pbOf(L)*(ch.skills[k]||0)])),v:Object.fromEntries(ABIL.map(([k])=>[k,mod(ch.abil[k]||10)+(ch.saveProf[k]?pbOf(L):0)])),m:await mini(ch.portrait)}}
let ultimoResumo='';
function nubeResumo(){if(!NB.clave||!MINAS.some(p=>p.follas.includes(S.id)))return;clearTimeout(tResumo);tResumo=setTimeout(async()=>{const r=await resumo(S),k=S.id+JSON.stringify(r);if(k===ultimoResumo)return;try{await nube('resumo',{p_folla:S.id,p_resumo:r});ultimoResumo=k;partidaVe(true)}catch(e){}},1200)}
let PEDIDA='';
function nubeTirada(r){if(!NB.clave||!PA||!NB.partida)return;const meu=PA.heroes.some(h=>h.meu&&h.folla===S.id);if(!meu&&!PA.master)return;if(!PEDIDA&&(PA.master&&!meu?!NB.amosaMaster:!NB.amosa))return;
 mandaTirada({l:String(r.label).slice(0,80),t:r.total,d:String(r.detail||'').slice(0,160),c:r.crit||'',p:PEDIDA||undefined},meu)}
const mandaTirada=(x,meu=true)=>nube('tira',{p_codigo:NB.partida,p_quen:meu?S.name||'Heroe':'Máster',p_que:Object.assign(x,{f:meu?S.id:''})}).then(()=>partidaVe(true)).catch(avisa);
/* o grupo ve o combate do máster, pero non os PV exactos dos inimigos */
const comoVai=c=>!c.max?'':+c.hp<=0?'caído':+c.hp/+c.max<=.25?'malferido':+c.hp<+c.max?'ferido':'enteiro';
function nubePushEnc(){if(!NB.clave||!PA||!PA.master||(ENC.partida&&ENC.partida!==PA.codigo))return;ENC.partida=PA.codigo;
 Object.assign(PA.estado,{started:!!ENC.started,round:ENC.round,turn:ENC.turn,list:ENC.list.slice(0,60).map(c=>({name:String(c.name||'').slice(0,60),px:c.pcId?1:0,f:c.pcId||'',v:comoVai(c)}))});PA.segredo.enc=ENC;gardaMaster('estado');gardaMaster('segredo')}
/* o máster garda estado (vese) e segredo (só el) por separado */
const pend={estado:0,segredo:0},tM={};
function gardaMaster(k){if(!PA||!PA.master)return;pend[k]=1;clearTimeout(tM[k]);const cod=PA.codigo;tM[k]=setTimeout(async()=>{const v=JSON.stringify(PA&&PA.codigo===cod?PA[k]:null);if(v==='null')return;try{await nube('partida_garda',{p_codigo:cod,['p_'+k]:JSON.parse(v)});if(PA&&JSON.stringify(PA[k])===v)pend[k]=0;partidaVe(true)}catch(e){avisa(e);tM[k]=setTimeout(()=>gardaMaster(k),8000)}},450)}
async function partidasMinas(){if(!NB.clave){MINAS=[];return}try{MINAS=await nube('partidas_minas',{});if(NB.partida&&!MINAS.some(p=>p.codigo===NB.partida)){NB.partida='';PA=null}if(!NB.partida&&MINAS.length===1)NB.partida=MINAS[0].codigo;saveNB()}catch(e){nubeErro=e.message}}
let vendo=false;
async function partidaVe(xa){
 clearTimeout(tVe);if(!NB.clave||!NB.partida)return;
 const perto=!!(PA&&PA.estado&&PA.estado.ses)||document.body.classList.contains('on-m')||$('#mobleModal').classList.contains('open')||$('#encModal').classList.contains('open');
 if(!document.hidden&&!vendo&&(perto||xa)){vendo=true;const cod=NB.partida;
  try{const r=await nube('partida_ve',{p_codigo:cod,p_rev:PA&&PA.codigo===cod?PA.rev:0});if(cod===NB.partida&&!r.igual){recibePartida(r);renderLive();if(libTab==='partida'&&$('#mobleModal').classList.contains('open'))pintaPartida()}}
  catch(e){if(e.message==='sen_partida'&&cod===NB.partida){NB.partida='';PA=null;saveNB();renderLive();toast('Esa partida xa non existe');if($('#mobleModal').classList.contains('open'))openLibro('partidas')}}
  vendo=false}
 tVe=setTimeout(partidaVe,perto&&!document.hidden?5000:20000)}
async function entraPartida(cod,id){const ch=await leFolla(id);if(!ch||isEmpty(ch)){toast('Escolle un heroe con nome');return}if(!await nubeActiva())return;cod=String(cod).toUpperCase().replace(/^.*PARTIDA=/,'').replace(/[^A-Z0-9]/g,'');
 try{await nube('partida_entra',{p_codigo:cod,p_folla:id,p_resumo:await resumo(ch)});NB.partida=cod;PA=null;await partidasMinas();toast(`${ch.name} sentou á mesa`);abrePartida(cod)}catch(e){avisa(e)}}
async function abrePartida(cod){NB.partida=cod;if(PA&&PA.codigo!==cod){PA=null;MD.ferramenta=''}saveNB();libTab='partida';openModal('mobleModal');pintaLibro();await partidaVe(true)}
function gardaGrupo(k){clearTimeout(tGrupo);const cod=NB.partida,v=PA.grupo;gardaGrupo.k=Object.assign(gardaGrupo.k||{},{[k]:1});tGrupo=setTimeout(()=>{const p={};for(const x in gardaGrupo.k)p[x]=v[x];gardaGrupo.k={};nube('partida_garda',{p_codigo:cod,p_grupo:p}).catch(avisa)},700)}

/* ---------- interface: o moble dos libros ---------- */
const cadroH=(src,cls='')=>`<span class="pm ${cls}">${/^data:image\/[a-z+]+;base64,[\w+/=]+$/i.test(src||'')?`<img src="${src}" alt="">`:'<i class="gi" style="--i:var(--g-visored-helm)"></i>'}</span>`;
const escudo=n=>`<span class="escudo"><i class="gi" style="--i:var(--g-${ESCUDOS[(+n||0)%ESCUDOS.length]})"></i></span>`;
const cando=t=>{const d=(Date.now()-new Date(t))/6e4;return d<1?'agora mesmo':d<60?`hai ${Math.round(d)} min`:d<1440?`hai ${Math.round(d/60)} h`:new Date(t).toLocaleDateString('gl',{day:'numeric',month:'short'})};
function openLibro(t){libTab=t||'heroes';openModal('mobleModal');pintaLibro();if(t==='partidas')partidasMinas().then(()=>{if(libTab==='partidas')pintaPartidas()})}
function pintaLibro(){$$('#mobleTabs button').forEach(b=>b.classList.toggle('on',b.dataset.moble===(libTab==='partida'?'partidas':libTab)));({heroes:pintaHeroes,partidas:pintaPartidas,partida:pintaPartida,salvo:pintaSalvo})[libTab]()}
let seqH=0;
async function pintaHeroes(){const s=++seqH,cs=[];for(const m of index){const c=await leFolla(m.id);if(c&&(!isEmpty(c)||c.id===S.id))cs.push(c)}if(s!==seqH||libTab!=='heroes')return;
 $('#mobleBody').innerHTML=`<div class="andel">${cs.map(c=>`<div class="heroe ${c.id===S.id?'on':''}"><button class="abrir" data-nb="abre" data-id="${esc(c.id)}">${cadroH(c.portrait)}<b>${esc(c.name||'Sen nome')}</b><small>${esc([c.race,c.cls?c.cls+' '+c.level:''].filter(Boolean).join(', ')||'Folla en branco')}</small>${MINAS.filter(p=>p.follas.includes(c.id)).map(p=>`<em>${esc(p.nome)}</em>`).join('')}</button>
  <span class="acc"><button class="rb" data-nb="dup" data-id="${esc(c.id)}">Duplicar</button>${NB.clave&&NB.revs[c.id]>1?`<button class="rb" data-nb="hist" data-id="${esc(c.id)}">Volver atrás</button>`:''}<button class="rb" data-nb="lixo" data-id="${esc(c.id)}">Borrar</button></span></div>`).join('')}
  <div class="heroe"><button class="abrir" data-nb="novo"><span class="pm novo"><i class="gi" style="--i:var(--g-quill-ink)"></i></span><b>Novo heroe</b><small>Co asistente ou en branco</small></button></div></div><div id="histBox"></div>
  ${LIXO.length?`<h3>Papeleira</h3><p class="hint">Quedan aquí 60 días.</p>${LIXO.map(x=>`<div class="item lixo"><span>${esc(x.name||'Sen nome')} <small>${esc(x.cls||'')} · ${cando(x.t)}</small></span><button class="rb" data-nb="volve" data-id="${esc(x.id)}">Recuperar</button></div>`).join('')}`:''}`}
function pintaSalvo(){const k=NB.clave;
 $('#mobleBody').innerHTML=(k?`<div class="salvo"><div><h3>O teu libro está a salvo</h3><p>${nubeErro?esc(AVISOS[nubeErro]||'A nube non responde; volvo probar soa'):Object.keys(NB.susio).length?'Subindo os últimos cambios…':`Todo gardado na nube ${NB.ultima?cando(NB.ultima):''}.`}</p>
   <p class="hint">Esta clave é a única chave do libro: sérveche para abrilo noutro aparello ou se borras o navegador. Gárdaa nun sitio seguro. Quen a teña pode ver e cambiar os teus heroes.</p>
   <output class="clave">${esc(k)}</output><div class="addrow"><button class="btn red" data-nb="copiaclave">Copiar a clave</button><button class="btn" data-nb="mandaclave">Mandarme a ligazón</button><button class="btn" data-nb="agora">Poñer ao día</button></div></div><div class="qr" id="qrLibro" aria-label="QR para abrir o libro noutro aparello"></div></div>
   <p class="hint">Escanea o QR co outro aparello e o libro ábrese alí.</p>`
  :`<h3>Pon o teu libro a salvo</h3><p>Agora os heroes só viven neste navegador: se o borras ou cambias de aparello, pérdense. Cun toque quedan tamén na nube, e ábrelos onde queiras.</p><p class="hint">Sen conta nin correo. Dámosche unha clave e quen a teña abre o libro.</p>
   <div class="addrow"><button class="btn red" data-nb="activa">Poñer a salvo</button></div>`)
  +`<h3>${k?'Abrir outro libro':'Xa teño un libro na nube'}</h3><div class="linha"><input id="claveIn" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX" aria-label="Clave do libro"><button class="btn" data-nb="abreclave">Abrir</button></div>
  <h3>Copia nun ficheiro</h3><p class="hint">Todos os heroes xuntos, para gardar onde queiras. Non precisa conexión.</p><div class="addrow"><button class="btn" data-nb="fich">Gardar ficheiro</button><button class="btn" data-nb="cargafich">Cargar ficheiro</button></div>
  ${k?`<div class="addrow fin"><button class="btn ghost small" data-nb="solta">Desligar este aparello</button><button class="btn ghost small" data-nb="esquece">Borrar o libro da nube</button></div>`:''}`;
 if(k)pintaQR($('#qrLibro'),ligazon('libro',k.replace(/-/g,'')))}
const opcHeroes=()=>index.filter(m=>m.name).map(m=>`<option value="${esc(m.id)}" ${m.id===S.id?'selected':''}>${esc(m.name)}</option>`).join('');
let codPend='',escNovo=0;
function pintaPartidas(){if(libTab!=='partidas')return;const h=opcHeroes();
 $('#mobleBody').innerHTML=(MINAS.length?`<div class="mesas">${MINAS.map(p=>`<button class="mesa" data-nb="partida" data-id="${esc(p.codigo)}">${escudo(p.escudo)}<span><b>${esc(p.nome)}</b><small>${p.master?'Es o máster. ':''}${esc(p.heroes.join(', ')||'Aínda sen heroes')}</small></span></button>`).join('')}</div>`
   :'<p>Unha partida xunta os heroes do voso grupo: vedes a vida de cada quen, as tiradas, a iniciativa, o cofre e as misións, cada un desde o seu aparello.</p>')
  +`<div class="two"><div><h3>Entrar nunha partida</h3>${h?`<div class="linha"><input id="codIn" maxlength="60" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Código" value="${esc(codPend)}" aria-label="Código da partida"><select id="codHeroe" aria-label="Heroe">${h}</select><button class="btn red" data-nb="entra">Sentar</button></div>`:'<p class="hint">Primeiro ponlle nome ao teu heroe.</p>'}</div>
  <div><h3>Crear unha partida</h3><div class="linha"><input id="nomeP" maxlength="60" placeholder="A Compaña do Farol" aria-label="Nome da partida"><button class="btn" data-nb="crea">Crear</button></div><div class="escudos">${ESCUDOS.map((e,i)=>`<button data-nb="esc" data-id="${i}" class="${i===escNovo?'on':''}" aria-label="Escudo ${i+1}">${escudo(i)}</button>`).join('')}</div><p class="hint">Quen a crea é o máster.</p></div></div>
  ${NB.clave?'':'<p class="hint">Ao crear ou entrar, o teu libro gárdase tamén na nube.</p>'}`}
const vida=r=>{const mx=Math.max(1,+r.mx||1),p=clamp((+r.hp||0)/mx*100,0,100);return`<div class="hpbar"><i style="width:${p}%"></i></div>`};
function tiradasH(n){return PA.tiradas.filter(t=>!t.x.k).slice(0,n).map(t=>`<li class="${t.x.c==='max'?'c':t.x.c==='min'?'f':''}"><b>${esc(t.x.t)}</b><span class="lb">${esc(t.q)}: ${esc(t.x.l)}<span class="dt">${esc(t.x.d)}</span></span></li>`).join('')}
function iniH(E){return`<ol class="orde">${E.list.map((c,i)=>`<li class="${E.started&&i===+E.turn?'turn':''} ${c.v==='caído'?'down':''}"><b>${esc(c.name)}</b><small>${esc(c.v)}</small></li>`).join('')}</ol>`}
function pintaPartida(){
 const B=$('#mobleBody');if(!PA||PA.codigo!==NB.partida){B.innerHTML='<p class="muted">Abrindo a partida…</p>';return}
 if(document.activeElement&&document.activeElement.tagName==='SELECT'&&B.contains(document.activeElement)){pintaPartida.pend=1;return}
 const a=document.activeElement,foco=a&&B.contains(a)&&/INPUT|TEXTAREA/.test(a.tagName)?a.dataset.pg||a.id:'',sel=foco&&a.type!=='number'?[a.selectionStart,a.selectionEnd]:null,meuValor=foco?a.value:'',top=B.scrollTop;
 const G=PA.grupo;G.cofre=G.cofre||[];G.misions=G.misions||[];const E=PA.estado||{},libres=index.filter(m=>m.name&&!PA.heroes.some(h=>h.meu&&h.folla===m.id));
 B.innerHTML=`<div class="cabeza">${escudo(PA.escudo)}<div><h3>${esc(PA.nome)}</h3><small>${PA.master?'Es o máster':'Xogas nesta partida'}</small></div><div class="cod"><output class="clave">${esc(PA.codigo)}</output><button class="btn small red" data-nb="convida">Convidar</button></div></div><div class="qr" id="qrP" hidden></div>
 ${PA.master?mandoH():escenaH()}
 <div class="grupo">${PA.heroes.map(h=>{const r=h.r;return`<div class="membro ${+r.hp<=0?'down':''}">${cadroH(r.m)}<div class="quen"><b>${esc(r.n)}</b><small>${esc([r.c?r.c+' '+(+r.l||1):'',r.x].filter(Boolean).join(' · '))}</small>${vida(r)}<span class="num"><b>${+r.hp||0}/${+r.mx||0}</b> PV${+r.tp?` +${+r.tp}`:''} · CA <b>${+r.ac||0}</b> · Perc. <b>${+r.pp||0}</b></span>${(r.st||[]).length||r.k?`<span class="est">${esc([...(Array.isArray(r.st)?r.st:[]),r.k?'Concentra: '+r.k:''].filter(Boolean).join(', '))}</span>`:''}${PA.master&&r.b?`<details><summary>Bonos</summary><small>${Object.entries(r.b).filter(([k,v])=>SKN[k]).map(([k,v])=>`${esc(SKN[k])} ${sg(+v)}`).join(', ')}</small></details>`:''}</div>${h.meu||PA.master?`<button class="ib" data-nb="sae" data-id="${esc(h.folla)}" data-moblero="${esc(h.libro)}" data-meu="${h.meu?1:''}" aria-label="Erguer a ${esc(r.n)} da mesa">${ic('x',15)}</button>`:''}</div>`}).join('')||'<p class="sub-empty">Convida o grupo: cada quen entra co código e o seu heroe.</p>'}</div>
 ${libres.length?`<div class="linha"><select id="sentaH" aria-label="Heroe">${libres.map(m=>`<option value="${esc(m.id)}" ${m.id===S.id?'selected':''}>${esc(m.name)}</option>`).join('')}</select><button class="btn small" data-nb="senta">Sentar á mesa</button></div>`:''}
 <div class="two"><div><h3>Combate</h3>${E.list&&E.list.length?`<p class="hint">${E.started?'Rolda '+(+E.round||1):'Aínda non comezou'}</p>${iniH(E)}`:'<p class="sub-empty">Sen combate agora.</p>'}${PA.master?'<div class="addrow"><button class="btn small" data-nb="enc">Abrir a mesa do máster</button></div>':''}</div>
 <div><h3>Tiradas</h3>${PA.tiradas.length?`<ol class="hist">${tiradasH(8)}</ol>`:'<p class="sub-empty">Aínda non rodou ningún dado.</p>'}<label class="chk"><input type="checkbox" data-nbc="${PA.master?'amosaMaster':'amosa'}" ${(PA.master?NB.amosaMaster:NB.amosa)?'checked':''}>${PA.master?'O grupo ve as miñas tiradas':'Amosar as miñas tiradas'}</label></div>
 <div><h3>Cofre común</h3><label class="inline">Ouro <input type="number" inputmode="numeric" data-pg="ouro" value="${+G.ouro||0}" style="width:90px"> po</label>${G.cofre.map((x,i)=>`<div class="item cof"><input data-pg="cofre.${i}.n" value="${esc(x.n)}" placeholder="Obxecto" aria-label="Obxecto"><input type="number" inputmode="numeric" data-pg="cofre.${i}.q" value="${+x.q||0}" aria-label="Cantidade"><button class="ib" data-nb="quita" data-id="cofre.${i}" aria-label="Quitar">${ic('x',15)}</button></div>`).join('')}<button class="btn small" data-nb="mais" data-id="cofre">Engadir obxecto</button></div>
 <div><h3>Misións</h3>${G.misions.map((q,i)=>`<div class="item mis"><input type="checkbox" data-pg="misions.${i}.f" ${q.f?'checked':''} aria-label="Feita"><input data-pg="misions.${i}.n" value="${esc(q.n)}" placeholder="Que hai que facer" class="${q.f?'feita':''}" aria-label="Misión"><button class="ib" data-nb="quita" data-id="misions.${i}" aria-label="Quitar">${ic('x',15)}</button></div>`).join('')}<button class="btn small" data-nb="mais" data-id="misions">Engadir misión</button></div></div>
 ${(G.sesions||[]).length?`<h3>Crónica da campaña</h3>${G.sesions.map(x=>`<div class="sesion"><b>Sesión ${+x.n}</b> <small>${cando(x.t)}${+x.xp?`, ${+x.xp} PX cada quen`:''}</small><p>${esc(x.x)}</p></div>`).join('')}`:''}<h3>Diario do grupo</h3><textarea rows="5" data-pg="notas" placeholder="Que pasou na última sesión? Que quedou pendente?">${esc(G.notas||'')}</textarea>
 <div class="addrow fin"><button class="btn ghost small" data-nb="atras">Todas as partidas</button>${PA.master?'<button class="btn ghost small" data-nb="borrap">Borrar a partida</button>':''}</div>`;
 B.querySelectorAll('.membro').forEach((m,i)=>{const d=m.querySelector('details'),k=PA.heroes[i]&&PA.heroes[i].folla;if(d){d.open=!!MD.abertos[k];d.ontoggle=()=>{MD.abertos[k]=d.open}}});B.scrollTop=top;if(foco){const n=B.querySelector(`[data-pg="${foco}"]`)||(foco&&document.getElementById(foco));if(n){n.focus({preventScroll:true});if(n.value!==meuValor){n.value=meuValor;n.dispatchEvent(new Event('input',{bubbles:true}))}if(sel)try{n.setSelectionRange(...sel)}catch(e){}}}}
function renderLive(){const box=$('#mLive');if(!box)return;if(!PA||!NB.partida){box.hidden=true;return}box.hidden=false;const E=PA.estado||{},outros=PA.heroes.filter(h=>!(h.meu&&h.folla===S.id));
 box.innerHTML=`<h2><i class="gi" style="--i:var(--g-${ESCUDOS[(+PA.escudo||0)%8]})"></i>${esc(PA.nome)} <button class="btn small" data-nb="partida" data-id="${esc(PA.codigo)}">Abrir</button></h2>${escenaH()}<div class="tira">${outros.map(h=>`<div class="comp ${+h.r.hp<=0?'down':''}">${cadroH(h.r.m)}<b>${esc(h.r.n)}</b>${vida(h.r)}<small>${+h.r.hp||0}/${+h.r.mx||0}</small></div>`).join('')||'<p class="sub-empty">Aínda non hai compañeiros na mesa.</p>'}</div><div class="two">${E.list&&E.list.length?`<div><h3>${E.started?'Rolda '+(+E.round||1):'Iniciativa'}</h3>${iniH(E)}</div>`:''}${PA.tiradas.length?`<div><h3>Tiradas</h3><ol class="hist">${tiradasH(3)}</ol></div>`:''}</div>`}

/* ---------- accións ---------- */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-nb],[data-moble]');if(!b)return;const id=b.dataset.id,k=b.dataset.nb;
 if(b.dataset.moble){openLibro(b.dataset.moble);return}
 if(b.disabled)return;const lento=['activa','abreclave','entra','crea','agora','senta','volve'].includes(k);if(lento)b.disabled=true;
 try{
 if(k==='abre'){if(id!==S.id){await saveNow();await loadChar(id);const p=MINAS.find(x=>x.follas.includes(id));if(p&&!MINAS.some(x=>x.codigo===NB.partida&&(x.master||x.follas.includes(id)))){NB.partida=p.codigo;PA=null;saveNB()}nubeResumo();renderLive();pintaAviso();partidaVe(true)}closeModal(b)}
 if(k==='novo'){closeModal(b);openModal('newModal')}
 if(k==='dup'){if(id===S.id)await saveNow();const c=JSON.parse(JSON.stringify(await leFolla(id)));c.id=uid();c.name=(c.name||'Heroe')+' (copia)';const raw=JSON.stringify(c);await sSet('heroes:char:'+c.id,raw);index.push(meta(c));await saveIndex();if(NB.clave){NB.susio[c.id]=1;nubeSube()}renderCharSel();pintaHeroes()}
 if(k==='lixo')borraHeroe(id);
 if(k==='volve')await recupera(id);
 if(k==='hist'){const L=await nube('historial',{p_id:id}),n=(index.find(x=>x.id===id)||{}).name;$('#histBox').innerHTML=`<h3>Versións anteriores de ${esc(n)}</h3>${L.map(v=>`<div class="item lixo"><span>${cando(v.t)} <small>nivel ${esc(v.lv)} · ${esc(v.pv)} PV</small></span><button class="rb" data-nb="rev" data-id="${esc(id)}" data-rev="${+v.rev}">Volver a esta</button></div>`).join('')||'<p class="sub-empty">Aínda non hai versións anteriores. Gárdase unha cada media hora de xogo.</p>'}`;$('#histBox').scrollIntoView({block:'nearest'})}
 if(k==='rev'){const v=await nube('historial',{p_id:id,p_rev:+b.dataset.rev});if(!v)return;const c=await leFolla(id),o=hydrate(Object.assign({},v,{id,portrait:c?c.portrait:''}));if(S.id===id){await saveNow();S=o;open.clear();renderAll();await saveNow()}else{await sSet('heroes:char:'+id,JSON.stringify(o));Object.assign(index.find(x=>x.id===id),meta(o));await saveIndex();NB.susio[id]=1;nubeSube()}toast('Volveu a versión anterior');pintaHeroes()}
 if(k==='activa'){if(await nubeActiva()){toast(nubeErro?AVISOS[nubeErro]||'Volvo probar nun anaco':'O teu libro xa está a salvo');openLibro('salvo')}}
 if(k==='despois'){NB.agocha=Date.now()+7*864e5;saveNB();nubeEstado()}
 if(k==='copiaclave')copia(NB.clave);
 if(k==='mandaclave')manda('A clave do meu Libro de Heroes',ligazon('libro',NB.clave.replace(/-/g,'')));
 if(k==='agora'){await nubeBaixa(true);await nubeSube()}
 if(k==='abreclave'){if(await nubeAbre($('#claveIn').value))openLibro('heroes')}
 if(k==='solta'&&confirm('Os heroes quedan neste aparello, pero deixan de subir á nube. Garda a clave antes de seguir. Desligar?'))nubeSolta();
 if(k==='esquece'&&confirm('Borrar da nube todo o libro e as partidas das que es máster? Neste aparello non se borra nada. Non se pode desfacer.')){await nube('esquece',{});await nubeSolta();toast('Borrado da nube')}
 if(k==='fich'){await saveNow();const f=[];for(const m of index){const c=await leFolla(m.id);if(c&&!isEmpty(c))f.push(c)}const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([JSON.stringify({libro:'heroes',feito:new Date().toISOString(),follas:f})],{type:'application/json'}));l.download=`libro-de-heroes-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),2000)}
 if(k==='cargafich')$('#mobleFile').click();
 if(k==='esc'){escNovo=+id;b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))}
 if(k==='crea'){const n=$('#nomeP').value;if(await nubeActiva()){const c=await nube('partida_crea',{p_nome:n,p_escudo:escNovo});await partidasMinas();abrePartida(c)}}
 if(k==='entra'){const c=$('#codIn').value;if(!c.trim()){toast('Escribe o código da partida');return}await entraPartida(c,$('#codHeroe').value);codPend=''}
 if(k==='senta')await entraPartida(NB.partida,$('#sentaH').value);
 if(k==='partida')abrePartida(id);
 if(k==='atras')openLibro('partidas');
 if(k==='enc'){closeModal(b);renderEnc();openModal('encModal')}
 if(k==='convida'){const u=ligazon('partida',PA.codigo),q=$('#qrP');q.hidden=false;pintaQR(q,u);manda(`Únete á partida «${PA.nome}» co código ${PA.codigo}`,u)}
 if(k==='sae'){const h=PA.heroes.find(x=>x.folla===id&&x.libro===b.dataset.moblero);if(!h||!confirm(`Erguer a ${h.r.n} da mesa?`))return;await nube('partida_sae',{p_codigo:PA.codigo,p_libro:h.meu?null:h.libro,p_folla:id});await partidasMinas();PA?await partidaVe(true):openLibro('partidas')}
 if(k==='borrap'&&confirm(`Borrar «${PA.nome}» para todo o grupo? Os heroes de cada quen non se tocan.`)){await nube('partida_borra',{p_codigo:PA.codigo});NB.partida='';PA=null;await partidasMinas();renderLive();openLibro('partidas')}
 if(k==='mais'){PA.grupo[id].push(id==='cofre'?{n:'',q:1}:{n:'',f:false});gardaGrupo(id);pintaPartida();const u=$$(`[data-pg^="${id}."][data-pg$=".n"]`);u[u.length-1].focus()}
 if(k==='quita'){const[l,i]=id.split('.');PA.grupo[l].splice(+i,1);gardaGrupo(l);pintaPartida()}
 }catch(er){console.warn(er);avisa(er)}finally{if(lento)b.disabled=false}});
$('#mobleBody').addEventListener('input',e=>{const p=e.target.dataset.pg;if(!p||!PA)return;const v=e.target.type==='checkbox'?e.target.checked:e.target.type==='number'?+e.target.value||0:e.target.value;const[l,i,k]=p.split('.');if(k){if(PA.grupo[l][+i])PA.grupo[l][+i][k]=v}else PA.grupo[l]=v;gardaGrupo(l);if(k==='f')pintaPartida()});
$('#mobleBody').addEventListener('change',e=>{const k=e.target.dataset.nbc;if(k){NB[k]=e.target.checked;saveNB()}});
$('#mobleFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const j=JSON.parse(await f.text()),L=Array.isArray(j.follas)?j.follas:[j];let n=0;await saveNow();for(const x of L){if(!x||typeof x!=='object'||!x.abil)continue;const c=hydrate(x);if(!c.id||index.some(m=>m.id===c.id)||LIXO.some(m=>m.id===c.id)){const v=c.id&&await sGet('heroes:char:'+c.id);if(v===JSON.stringify(c)&&index.some(m=>m.id===c.id))continue;c.id=uid()}await sSet('heroes:char:'+c.id,JSON.stringify(c));index.push(meta(c));if(NB.clave)NB.susio[c.id]=1;n++}await saveIndex();await saveNB();renderCharSel();nubeSube();toast(n?`${n} heroes cargados`:'Non hai heroes novos nese ficheiro');openLibro('heroes')}catch(er){toast('Ese ficheiro non é unha copia válida')}});
$('.brand').addEventListener('click',()=>openLibro('salvo'));const mv=$('#mLive'),onde=$('.mini-id');if(mv&&onde){const blo=onde.closest('.blk')||onde;blo.after(mv)}
$('#bLibro').addEventListener('click',()=>openLibro('heroes'));

/*CONDUCIR*/
/* ---------- arranque ---------- */
async function nubeArranca(){
 try{const r=await sGet('heroes:nube');if(r)NB=Object.assign(NB,JSON.parse(r));const l=await sGet('heroes:lixo');if(l)LIXO=JSON.parse(l)}catch(e){}
 $('.ident').insertAdjacentHTML('beforebegin','<div class="lvlbanner salva noprint" id="salvaBar" hidden><span>Este libro só está neste aparello.</span><button class="btn small red" data-nb="activa">Poñer a salvo</button><button class="btn small ghost" data-nb="despois">Agora non</button></div>');
 await limpaLixo();nubeEstado();
 const h=location.hash,L=h.match(/libro=([\w-]+)/i),P=h.match(/partida=(\w+)/i);if(L||P)history.replaceState(null,'',location.pathname+location.search);
 if(L){if(nubeClaveLimpa(L[1])!==NB.clave&&(!index.some(m=>m.name)||confirm('Abrir neste aparello o libro desta ligazón? Os heroes que xa tes aquí únense a el.'))){if(await nubeAbre(L[1]))openLibro('heroes')}else openLibro('salvo')}
 else if(NB.clave){for(const id of NB.borrar||[])try{await nube('borra',{p_id:id});NB.borrar=NB.borrar.filter(x=>x!==id)}catch(e){}await nubeBaixa(false)}
 if(NB.clave){await partidasMinas();partidaVe(true)}
 if(P){codPend=P[1].toUpperCase();const m=MINAS.find(x=>x.codigo===codPend);if(m){codPend='';abrePartida(m.codigo)}else openLibro('partidas')}
 window.addEventListener('online',()=>{nubeErro='';nubeSube()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if($('#saveState').textContent==='Gardando…')saveNow()}else if(NB.clave){if(Date.now()-NB.ultima>15000)nubeBaixa(false);partidaVe(true)}});
 window.addEventListener('pagehide',()=>{if($('#saveState').textContent==='Gardando…')saveNow()});
}
/* carné de Cagando: garda a clave do libro para abrilo en calquera móbil (cagar.vercel.app/carne-xogo.js) */
window.CARNE_LIBRO={listo:new Promise(f=>{const vai=()=>nubeArranca().catch(()=>{}).then(f);if(window.__listo)vai();else document.addEventListener('libro-listo',vai,{once:true})}),le:()=>NB.clave,abre:k=>nubeAbre(k,true),crea:nubeActiva};
