/* ================= CREADOR DE RETRATOS (interface) =================
   O debuxo faise en segundo plano (Web Worker) co motor de #rtMotor. */
const RTN={forma:{oval:'Oval',redondo:'Redondo',cadrado:'Cadrado',longo:'Alongado',corazon:'Corazón',anguloso:'Anguloso'},
 corpo:{delgado:'Fino',medio:'Medio',forte:'Rexo'},idade:{nova:'Mocidade',madura:'Madurez',vella:'Vellez'},
 pose:{tres:'Tres cuartos',fronte:'De fronte',outro:'Outro lado',altivo:'Altiva',baixo:'Sombría'},
 ollos:{amendoa:'Améndoa',redondo:'Redondos',rasgado:'Rasgados',caido:'Caídos',entornado:'Entornados',grande:'Grandes',felino:'Felinos'},
 cellas:{finas:'Finas',rectas:'Rectas',arco:'Arqueadas',espesas:'Mestas',fero:'Feras',tristes:'Tristes'},
 nariz:{recto:'Recto',pequeno:'Pequeno',ancho:'Ancho',longo:'Longo',aguia:'Aguileño',chato:'Chato'},
 boca:{neutra:'Serena',sorriso:'Sorriso',seria:'Seria',carnosa:'Carnosa',fina:'Fina',ladeada:'Pícara',cairos:'Cairos'},
 orellas:{humana:'Humana',mediana:'Mediana',medioelfo:'Medio elfa',elfa:'Élfica',orca:'Orca',gnoma:'Gnoma'},
 pelo:{curto:'Curto',raia:'Raia ao lado',atras:'Cara atrás',melena:'Melena',longo:'Longo liso',ondas:'Ondulado',rizado:'Rizado',trenzas:'Trenzas',mono:'Recollido',cresta:'Cresta',rapado:'Rapado',calvo:'Calvo'},
 barba:{ningunha:'Sen barba',tresdias:'Tres días',bigote:'Bigote',perilla:'Perilla',curta:'Curta',longa:'Longa',anana:'Con anel'},
 roupa:{camisa:'Camisa',coiro:'Coiro',placas:'Placas',malla:'Malla',tunica:'Túnica',capa:'Capa',peles:'Peles',habito:'Hábito'},
 extras:{pecas:'Pecas',cicatriz:'Cicatriz',pintura:'Pintura',tatuaxe:'Tatuaxe',parche:'Parche',lentes:'Lentes',diadema:'Diadema',pendente:'Pendentes',cornos:'Cornos'},
 fondo:{pergameo:'Pergameo',bosque:'Bosque',mar:'Mar',noite:'Noite',lume:'Lume',pedra:'Pedra'}};
const RTC={pel:['#f6d7c0','#eec0a0','#dba27c','#c1855c','#9a6240','#6f4428','#4a2e1e','#8fa66a','#5f8a5a','#b85a50','#7d5a9c','#6f93b8','#a9a9b2','#5b5870'],
 pelo:['#1d1a1a','#3b2a20','#5d3c22','#8a5a2c','#b8793a','#d9b36a','#ecdca6','#a83a20','#d8d8d8','#f4f1ea','#3f6ea8','#4f8a52','#8a4fa0','#d06a9a'],
 ollos:['#5a3a1e','#7b5a2a','#3f6f8f','#5f9fc8','#4f8a52','#8aa83a','#8a8a92','#b5802a','#a03030','#8a4fb0'],
 roupa:['#7a2e2e','#a8562a','#c9a13a','#4f7a3a','#2f6f6a','#34507f','#5a3f7a','#4a3526','#8a8f98','#c9c2b0','#26262c']};
/* enc: centro x, centro y e alto da xanela en unidades da escultura */
const RT_CATS=[
 {k:'rostro',n:'Rostro',i:'character',campos:['forma'],enc:[-.08,-.05,2.55],so:{},cores:[['pel','Pel',RTC.pel]]},
 {k:'pelo',n:'Pelo',i:'comb',campos:['pelo'],enc:[-.02,-.02,3.0],so:{},cores:[['corPelo','Cor',RTC.pelo]]},
 {k:'barba',n:'Barba',i:'beard',campos:['barba'],enc:[-.10,-.62,1.9],so:{},cores:[['corPelo','Cor',RTC.pelo]]},
 {k:'ollos',n:'Ollos',i:'semi-closed-eye',campos:['ollos'],enc:[-.27,.04,.90],so:{_cara:1,_ollo:1,pelo:'calvo',extras:[]},cores:[['corOllos','Cor',RTC.ollos]]},
 {k:'cellas',n:'Cellas',i:'angry-eyes',campos:['cellas'],enc:[-.27,.12,1.0],so:{_cara:1,_ollo:1,pelo:'calvo',extras:[]}},
 {k:'nariz',n:'Nariz',i:'nose-side',campos:['nariz'],enc:[-.32,-.16,.95],so:{_cara:1,_ollo:1,pelo:'calvo',extras:[]}},
 {k:'boca',n:'Boca',i:'lips',campos:['boca'],enc:[-.27,-.52,.80],so:{_cara:1,_ollo:1,pelo:'calvo',extras:[]}},
 {k:'orellas',n:'Orellas',i:'elf-ear',campos:['orellas'],enc:[.46,.08,1.35],so:{_cara:1,_ollo:1,pelo:'rapado',extras:[]}},
 {k:'roupa',n:'Roupa',i:'cape',campos:['roupa'],enc:[0,-1.62,2.35],so:{},cores:[['corRoupa','Cor',RTC.roupa],['cor2','Detalle',['#d1a23a'].concat(RTC.roupa)]]},
 {k:'porte',n:'Porte',i:'strong',campos:['pose','corpo','idade'],enc:[0,-.40,3.7],so:{},pose:1},
 {k:'extras',n:'Extras',i:'jewel-crown',campos:['extras'],multi:1,enc:[-.02,-.02,2.9],so:{}},
 {k:'fondo',n:'Fondo',i:'mountains',campos:['fondo'],enc:[0,-.40,3.86],so:{}}];
const RT_BASE={forma:'oval',corpo:'medio',idade:'nova',pose:'tres',pel:'#dba27c',orellas:'humana',ollos:'amendoa',corOllos:'#5a3a1e',cellas:'rectas',nariz:'recto',boca:'neutra',pelo:'curto',corPelo:'#3b2a20',barba:'ningunha',roupa:'camisa',corRoupa:'#c9c2b0',cor2:'#d1a23a',extras:[],fondo:'pergameo'};
/* ---- taller: dous obreiros, un para a vista grande e outro para as miniaturas ---- */
const Taller={url:null,w:[],cola:[[],[]],activo:[null,null],motor:null,
 fn(){if(!this.motor)this.motor=new Function($('#rtMotor').textContent+';return retratoPx')();return this.motor},
 obreiro(i){if(this.w[i]!==undefined)return this.w[i];try{if(!this.url)this.url=URL.createObjectURL(new Blob([$('#rtMotor').textContent+';onmessage=e=>{const{A,W,H,o}=e.data;const d=retratoPx(A,W,H,o);postMessage(d.buffer,[d.buffer])}'],{type:'text/javascript'}));const w=new Worker(this.url);w.onmessage=e=>this.feito(i,e.data);w.onerror=e=>{e.preventDefault&&e.preventDefault();this.w[i]=null;const t=this.activo[i];this.activo[i]=null;if(t)this.cola[i].unshift(t);this.anda(i)};this.w[i]=w}catch(e){this.w[i]=null}return this.w[i]},
 feito(i,buf){const t=this.activo[i];this.activo[i]=null;if(t)t.fin(new ImageData(new Uint8ClampedArray(buf),t.W,t.H));this.anda(i)},
 anda(i){if(this.activo[i]||!this.cola[i].length)return;const t=this.activo[i]=this.cola[i].shift(),w=this.obreiro(i);if(w)w.postMessage({A:t.A,W:t.W,H:t.H,o:t.o});else setTimeout(()=>{if(this.activo[i]===t)this.feito(i,this.fn()(t.A,t.W,t.H,t.o).buffer)},0)},
 pide(i,A,W,H,o,limpa){return new Promise(fin=>{if(limpa)this.cola[i]=[];this.cola[i].push({A,W,H,o,fin});this.anda(i)})}};
let RA=null,rtCat='rostro',rtHist=[],rtVez=0,rtMini=new Map();
const rtPick=a=>a[Math.floor(Math.random()*a.length)],rtK=o=>rtPick(Object.keys(o));
function rtAzar(){const rara=Math.random()<.2,ex=[];Object.keys(RTN.extras).forEach(k=>{if(Math.random()<(k==='cornos'||k==='parche'?.05:k==='lentes'?.08:.12))ex.push(k)});
 const A={forma:rtK(RTN.forma),corpo:rtK(RTN.corpo),idade:rtPick(['nova','nova','nova','madura','vella']),pose:rtPick(['tres','tres','outro','fronte','altivo','baixo']),pel:rara?rtPick(RTC.pel.slice(7)):rtPick(RTC.pel.slice(0,7)),orellas:Math.random()<.5?'humana':rtK(RTN.orellas),ollos:rtK(RTN.ollos),corOllos:rtPick(RTC.ollos),cellas:rtK(RTN.cellas),nariz:rtK(RTN.nariz),boca:rtK(RTN.boca),pelo:rtK(RTN.pelo),corPelo:Math.random()<.85?rtPick(RTC.pelo.slice(0,8)):rtPick(RTC.pelo),barba:Math.random()<.4?rtK(RTN.barba):'ningunha',roupa:rtK(RTN.roupa),corRoupa:rtPick(RTC.roupa),cor2:Math.random()<.6?'#d1a23a':rtPick(RTC.roupa),extras:ex,fondo:rtK(RTN.fondo)};
 if(A.corpo==='delgado'&&A.barba!=='ningunha'&&Math.random()<.7)A.barba='ningunha';if(A.idade==='vella'&&Math.random()<.8)A.corPelo=rtPick(['#d8d8d8','#f4f1ea']);if(A.boca==='cairos'&&!rara)A.boca='neutra';if(A.ollos==='felino'&&!rara)A.ollos='amendoa';return A}
/* punto de partida segundo a especie e a clase da folla */
function rtSuxire(){const A=rtAzar(),e=(S.race||'').toLowerCase(),c=(S.cls||'').toLowerCase();A.extras=A.extras.filter(x=>x!=='cornos');
 if(!RTC.pel.slice(0,7).includes(A.pel))A.pel=rtPick(RTC.pel.slice(0,6));if(A.boca==='cairos')A.boca='neutra';A.orellas='humana';
 if(e.includes('elf')){A.orellas=e.includes('medio')?'medioelfo':'elfa';A.barba='ningunha';if(A.idade==='vella')A.idade='madura';A.ollos=rtPick(['rasgado','amendoa','grande'])}
 else if(e.includes('orc')){A.orellas='orca';A.pel=rtPick(['#8fa66a','#5f8a5a']);A.boca='cairos';A.corpo='forte';A.cellas=rtPick(['fero','espesas'])}
 else if(e.includes('gnom'))A.orellas='gnoma';else if(e.includes('median'))A.orellas='mediana';
 else if(e.includes('tifl')||e.includes('tief')){A.pel=rtPick(['#b85a50','#7d5a9c','#6f93b8']);A.extras.push('cornos');A.orellas='medioelfo'}
 else if(e.includes('anan')){A.barba=rtPick(['anana','longa']);A.corpo='forte';A.forma=rtPick(['redondo','cadrado']);A.nariz='ancho'}
 for(const[k,v]of[['guerr','placas'],['palad','placas'],['cl','malla'],['mago','tunica'],['feitic','tunica'],['brux','tunica'],['caro','coiro'],['explor','capa'],['druid','capa'],['rbaro','peles'],['monx','habito'],['bardo','camisa']])if(k==='cl'?/^cl[eé]rig/.test(c):c.includes(k)){A.roupa=v;break}
 return A}
function openRetrato(){RA=Object.assign({},RT_BASE,S.retrato?JSON.parse(JSON.stringify(S.retrato)):rtSuxire());rtHist=[];rtCat='rostro';openModal('rtModal');$('#rtQuitar').hidden=!S.portrait;rtTabs();rtPinta(true)}
const rtPon=(cv,im)=>{cv.width=im.width;cv.height=im.height;cv.getContext('2d').putImageData(im,0,0)};
/* vista grande: primeiro un bosquexo rápido e despois a lámina fina */
async function rtVista(soBosquexo){const v=++rtVez,cv=$('#rtLenzo'),A=JSON.parse(JSON.stringify(RA));$('#rtPrev').classList.add('traballa');
 const im=await Taller.pide(0,A,300,360,{lod:.55,buril:34},true);if(v!==rtVez)return;rtPon(cv,im);if(soBosquexo)return;
 const f=await Taller.pide(0,A,750,900,{lod:1.1},true);if(v!==rtVez)return;rtPon(cv,f);$('#rtPrev').classList.remove('traballa')}
function rtTabs(){$('#rtTabs').innerHTML=RT_CATS.map(c=>`<button data-rtcat="${c.k}" class="${c.k===rtCat?'on':''}" aria-pressed="${c.k===rtCat}"><i class="gi" style="--i:var(--g-${c.i})"></i><span>${c.n}</span></button>`).join('')}
let rtGen=0;
function rtOpcions(){const g=++rtGen,c=RT_CATS.find(x=>x.k===rtCat);Taller.cola[1]=[];let h='';const pend=[];
 for(const campo of c.campos){h+=`<div class="rt-fila" data-campo="${campo}">`;for(const k of Object.keys(RTN[campo])){const on=c.multi?RA.extras.includes(k):RA[campo]===k&&!(campo==='pose'&&RA.vira);h+=`<button class="rt-op ${on?'on':''}" data-rtop="${k}" data-campo="${campo}" aria-pressed="${on}"><span class="m"><canvas width="8" height="8"></canvas></span><small>${RTN[campo][k]}</small></button>`;pend.push([campo,k])}h+='</div>'}
 for(const[campo,et,lista]of(c.cores||[]))h+=`<div class="rt-cores"><em>${et}</em>${lista.map(x=>`<button class="rt-cor ${RA[campo]===x?'on':''}" data-rtcor="${campo}" data-v="${x}" style="--c:${x}" aria-label="${et} ${x}"></button>`).join('')}</div>`;
 const p=$('#rtPanel');p.dataset.filas=c.campos.length+(c.cores||[]).length;p.innerHTML=h;p.querySelectorAll('.rt-op.on').forEach(s=>{const f=s.parentElement;f.scrollLeft=s.offsetLeft-f.clientWidth/2+s.clientWidth/2});
 const cvs=[...p.querySelectorAll('.rt-op canvas')],orde=pend.map((x,i)=>i).sort((a,b)=>cvs[b].closest('.rt-op').classList.contains('on')-cvs[a].closest('.rt-op').classList.contains('on'));
 for(const i of orde){const[campo,k]=pend[i],B=Object.assign({},RA,c.multi?{extras:[k]}:{[campo]:k});if(!c.pose){B.pose='tres';delete B.vira}else if(campo==='pose')delete B.vira;Object.assign(B,c.so);if(c.so.extras)B.extras=[];const fino=!!c.so._cara,key=JSON.stringify([c.k,campo,B]);
  const pon=im=>{if(g===rtGen&&cvs[i].isConnected){rtPon(cvs[i],im);cvs[i].parentElement.classList.add('listo')}};
  if(rtMini.has(key)){pon(rtMini.get(key));continue}
  Taller.pide(1,B,132,132,{lod:fino?.8:.42,enc:c.enc,buril:fino?70:24,sn:fino?520:220}).then(im=>{if(rtMini.size>260)rtMini.delete(rtMini.keys().next().value);rtMini.set(key,im);pon(im)})}
 $('#rtDes').disabled=!rtHist.length}
function rtPinta(){rtVista();rtOpcions()}
function rtCambia(f){rtHist.push(JSON.stringify(RA));if(rtHist.length>40)rtHist.shift();f();rtPinta()}
$('#rtTabs').addEventListener('click',e=>{const b=e.target.closest('[data-rtcat]');if(!b)return;rtCat=b.dataset.rtcat;const t=$('#rtTabs'),sl=t.scrollLeft;rtTabs();t.scrollLeft=sl;const n=t.querySelector('.on');t.scrollTo({left:n.offsetLeft-t.clientWidth/2+n.clientWidth/2,behavior:'smooth'});rtOpcions()});
$('#rtPanel').addEventListener('click',e=>{const o=e.target.closest('[data-rtop]'),c=e.target.closest('[data-rtcor]'),C=RT_CATS.find(x=>x.k===rtCat);
 if(o)rtCambia(()=>{const v=o.dataset.rtop,k=o.dataset.campo;if(C.multi){const s=new Set(RA.extras);s.has(v)?s.delete(v):s.add(v);RA.extras=[...s]}else{RA[k]=v;if(k==='pose')delete RA.vira}});
 else if(c)rtCambia(()=>{RA[c.dataset.rtcor]=c.dataset.v})});
$('#rtAzar').addEventListener('click',()=>rtCambia(()=>{RA=Object.assign({},RT_BASE,rtSuxire())}));
$('#rtDes').addEventListener('click',()=>{if(rtHist.length){RA=JSON.parse(rtHist.pop());rtPinta()}});
/* arrastrar sobre o retrato xira a cabeza */
(()=>{const el=$('#rtPrev');let ini=null,moveu=false;const POS={tres:[-.40,.02],fronte:[0,0],outro:[.42,.02],altivo:[-.28,-.17],baixo:[-.22,.15]};
 el.addEventListener('pointerdown',e=>{if(!RA)return;ini={x:e.clientX,y:e.clientY,v:RA.vira||POS[RA.pose]||POS.tres,antes:JSON.stringify(RA)};moveu=false;el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!ini)return;const dx=e.clientX-ini.x,dy=e.clientY-ini.y;if(!moveu&&Math.abs(dx)+Math.abs(dy)<8)return;moveu=true;RA.vira=[Math.max(-.95,Math.min(.95,ini.v[0]+dx/el.clientWidth*2.2)),Math.max(-.30,Math.min(.30,ini.v[1]+dy/el.clientHeight*1.1))];rtVista(true)});
 const fin=()=>{if(!ini)return;if(moveu){rtHist.push(ini.antes);$('#rtDes').disabled=false;rtVista();if(rtCat==='porte')rtOpcions()}ini=null};el.addEventListener('pointerup',fin);el.addEventListener('pointercancel',fin)})();
$('#rtFoto').addEventListener('click',()=>{$('#rtModal').classList.remove('open');$('#portraitFile').click()});
$('#rtQuitar').addEventListener('click',()=>{S.portrait='';S.avatar=null;S.retrato=null;renderPortrait();save();$('#rtModal').classList.remove('open');toast('Retrato quitado')});
$('#rtUsar').addEventListener('click',async()=>{const b=$('#rtUsar'),A=JSON.parse(JSON.stringify(RA));b.disabled=true;b.textContent='Estampando…';++rtVez;
 try{const im=await Taller.pide(0,A,1100,1320,{lod:1.35,sn:620},true),c=document.createElement('canvas');rtPon(c,im);const d=document.createElement('canvas');d.width=600;d.height=720;const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,600,720);
  S.retrato=A;S.avatar=null;S.portrait=d.toDataURL('image/jpeg',.9);S.portraitFit='cover';renderPortrait();save();$('#rtModal').classList.remove('open');toast('Retrato gardado')}
 finally{b.disabled=false;b.textContent='Usar este retrato'}});
