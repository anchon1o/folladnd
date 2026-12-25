/* ================= CREADOR DE HEROES (interface) =================
   O debuxo faise en segundo plano (Web Worker) co motor de #rtMotor. */
const RTN={
 especie:{humano:'Humano',elfo:'Elfo',medioelfo:'Medio elfo',anano:'Anano',mediano:'Mediano',gnomo:'Gnomo',draconato:'Draconato',tiflin:'Tiflin',aasimar:'Aasimar',goliat:'Goliat',orco:'Orco',trasno:'Trasno',felido:'Félido',lagarto:'Lagarto',automata:'Autómata'},
 oficio:{barbaro:'Bárbaro',bardo:'Bardo',bruxo:'Bruxo',clerigo:'Clérigo',druida:'Druída',explorador:'Explorador',feiticeiro:'Feiticeiro',guerreiro:'Guerreiro',mago:'Mago',monxe:'Monxe',paladin:'Paladín',picaro:'Pícaro'},
 corpo:{delgado:'Fino',medio:'Medio',forte:'Rexo',robusto:'Robusto'},silueta:{recta:'Recta',curva:'Con curvas'},idade:{nova:'Mocidade',madura:'Madurez',vella:'Vellez'},
 postura:{repouso:'Tranquila',heroica:'Heroica',garda:'En garda',maxia:'Conxurando'},
 pelTipo:{lisa:'Lisa',vitiligo:'Vitiligo',manchada:'Manchada',escamas:'Escamas',pelaxe:'Pelaxe',pedra:'Pedra',cortiza:'Cortiza',metal:'Metal',estrelada:'Estrelada'},
 forma:{oval:'Oval',redondo:'Redondo',cadrado:'Cadrado',longo:'Alongado',corazon:'Corazón',anguloso:'Anguloso'},
 pose:{tres:'Tres cuartos',fronte:'De fronte',outro:'Outro lado',altivo:'Altiva',baixo:'Sombría'},
 ollos:{amendoa:'Améndoa',redondo:'Redondos',rasgado:'Rasgados',caido:'Caídos',entornado:'Entornados',grande:'Grandes',felino:'Felinos'},ollar:{normal:'Normais',luz:'Luminosos'},
 cellas:{finas:'Finas',rectas:'Rectas',arco:'Arqueadas',espesas:'Mestas',fero:'Feras',tristes:'Tristes'},
 nariz:{recto:'Recto',pequeno:'Pequeno',ancho:'Ancho',longo:'Longo',aguia:'Aguileño',chato:'Chato'},
 boca:{neutra:'Serena',sorriso:'Sorriso',seria:'Seria',carnosa:'Carnosa',fina:'Fina',ladeada:'Pícara',cairos:'Cairos'},
 orellas:{humana:'Humanas',mediana:'Medianas',medioelfo:'Medio elfas',elfa:'Élficas',orca:'Orcas',gnoma:'Gnomas',trasno:'De trasno',felina:'Felinas',ningunha:'Ningunhas'},
 cornos:{ningun:'Sen cornos',curvos:'Curvos',carneiro:'De carneiro',rectos:'Rectos',dragon:'De dragón'},
 pelo:{curto:'Curto',raia:'Raia ao lado',atras:'Cara atrás',melena:'Melena',longo:'Longo liso',ondas:'Ondulado',rizado:'Rizado',trenzas:'Trenzas',mono:'Recollido',cresta:'Cresta',rapado:'Rapado',calvo:'Calvo'},
 barba:{ningunha:'Sen barba',tresdias:'Tres días',bigote:'Bigote',perilla:'Perilla',curta:'Curta',longa:'Longa',anana:'Con anel'},
 roupa:{camisa:'Camisa',xubon:'Xubón',coiro:'Coiro',malla:'Malla e tabardo',placas:'Placas',tunica:'Túnica',habito:'Hábito',peles:'Peles',follas:'Follaxe'},
 capa:{ningunha:'Sen capa',capa:'Capa',pel:'Capa de pel'},tocado:{ningun:'Sen nada',helmo:'Helmo',viquingo:'Con cornos',carapucha:'Carapucha',sombreiro:'De mago',chapeu:'Con pluma',pano:'Pano'},
 man:{ningunha:'Baleira',espada:'Espada',espadon:'Espadón',daga:'Daga',machado:'Machado',machadon:'Machadón',maza:'Maza',martelo:'Martelo',lanza:'Lanza',foucina:'Foucina',arco:'Arco',baston:'Bastón',vara:'Vara',laude:'Laúde'},
 man2:{ningunha:'Baleira',escudo:'Escudo',rodela:'Rodela',daga:'Daga',espada:'Espada',facho:'Facho',libro:'Grimorio',orbe:'Orbe'},
 emblema:{sol:'Sol',lua:'Lúa',lis:'Lis',torre:'Torre'},
 extras:{pecas:'Pecas',cicatriz:'Cicatriz',pintura:'Pintura',tatuaxe:'Tatuaxe',parche:'Parche',lentes:'Lentes',diadema:'Diadema',pendente:'Pendentes',halo:'Halo'},
 fondo:{pergameo:'Campo',bosque:'Bosque',mar:'Praia',noite:'Noite',lume:'Lava',pedra:'Fortaleza'},acabado:{pintada:'Miniatura pintada',comic:'Cómic',gravado:'Gravado'}};
const RTC={pel:['#f8dfcb','#f1c9a8','#e0ab84','#cf9468','#b57a4e','#94603c','#734528','#54311e','#3a2318','#c9b8a4','#8fa66a','#5f8a5a','#8aa04a','#a8424a','#c25a3a','#7d5a9c','#5a78b0','#6f93b8','#4f8a8a','#a9a9b2','#5b5870','#c98a45','#e8dcc4','#2f2c33','#9a8f86','#b08a4a','#8a6a48'],
 pelo:['#1d1a1a','#3b2a20','#5d3c22','#8a5a2c','#b8793a','#d9b36a','#ecdca6','#a83a20','#d8d8d8','#f4f1ea','#3f6ea8','#4f8a52','#8a4fa0','#d06a9a'],
 ollos:['#5a3a1e','#7b5a2a','#3f6f8f','#5f9fc8','#4f8a52','#8aa83a','#8a8a92','#d9a62a','#a03030','#8a4fb0'],
 roupa:['#7a2e2e','#a8562a','#c9a13a','#4f7a3a','#2f6f6a','#34507f','#5a3f7a','#4a3526','#8a8f98','#c9c2b0','#26262c'],
 maxia:['#5fc0e8','#b46be8','#8be06a','#ffb03a','#ff5a4a','#f0f0ff']};
/* que trae cada especie: só trazos do corpo, non a roupa */
const RT_ESP={humano:{pel:[0,9],pelTipo:'lisa',orellas:'humana'},elfo:{pel:[0,6],pelTipo:'lisa',orellas:'elfa',barba:'ningunha',ollos:'rasgado',corpo:'delgado'},medioelfo:{pel:[0,8],pelTipo:'lisa',orellas:'medioelfo'},anano:{pel:[0,6],pelTipo:'lisa',orellas:'humana',corpo:'forte',nariz:'ancho',forma:'cadrado'},mediano:{pel:[0,7],pelTipo:'lisa',orellas:'mediana',barba:'ningunha'},gnomo:{pel:[0,7],pelTipo:'lisa',orellas:'gnoma',nariz:'longo'},
 draconato:{pel:['#c25a3a','#5a78b0','#b08a4a','#5f8a5a','#a9a9b2','#2f2c33'],pel2:'#e0b46a',pelTipo:'escamas',orellas:'ningunha',cornos:'dragon',ollos:'felino',corOllos:'#d9a62a',pelo:'calvo'},tiflin:{pel:['#a8424a','#7d5a9c','#5a78b0','#c25a3a'],pelTipo:'lisa',orellas:'medioelfo',cornos:'carneiro',ollos:'felino',corOllos:'#d9a62a'},
 aasimar:{pel:[0,8],pelTipo:'estrelada',orellas:'humana',ollar:'luz',corOllos:'#d9a62a',extras:['halo']},goliat:{pel:['#a9a9b2','#c9b8a4','#9a8f86'],pelTipo:'pedra',orellas:'humana',corpo:'forte',pelo:'calvo'},orco:{pel:['#8fa66a','#5f8a5a','#a9a9b2'],pelTipo:'lisa',orellas:'orca',boca:'cairos',corpo:'forte',cellas:'fero',nariz:'chato'},
 trasno:{pel:['#8aa04a','#8fa66a','#c25a3a'],pel2:'#5f8a5a',pelTipo:'manchada',orellas:'trasno',nariz:'longo',boca:'cairos',barba:'ningunha',ollos:'felino',corOllos:'#d9a62a',pelo:'calvo'},felido:{pel:['#c98a45','#a9a9b2','#e8dcc4','#2f2c33'],pel2:'#e8dcc4',pelTipo:'pelaxe',orellas:'felina',ollos:'felino',corOllos:'#8aa83a',pelo:'calvo'},
 lagarto:{pel:['#5f8a5a','#4f8a8a','#8aa04a'],pel2:'#c9b8a4',pelTipo:'escamas',orellas:'ningunha',ollos:'felino',corOllos:'#d9a62a',pelo:'calvo'},automata:{pel:['#9a8f86','#b08a4a','#5b5870'],pelTipo:'metal',orellas:'ningunha',ollar:'luz',corOllos:'#5f9fc8',pelo:'calvo',barba:'ningunha'}};
/* que leva cada profesión */
const RT_OFI={barbaro:{roupa:'peles',man:'machadon',postura:'garda',corRoupa:'#4a3526',cor3:'#4a3526'},bardo:{roupa:'xubon',man:'laude',tocado:'chapeu',corRoupa:'#5a3f7a',cor2:'#c9a13a',cor3:'#26262c'},bruxo:{roupa:'tunica',man2:'libro',postura:'maxia',corRoupa:'#26262c',cor2:'#7a2e2e',corMaxia:'#b46be8',fondo:'noite'},clerigo:{roupa:'malla',man:'maza',man2:'escudo',corRoupa:'#c9c2b0',cor2:'#7a2e2e',postura:'heroica',emblema:'sol'},
 druida:{roupa:'follas',man:'baston',corRoupa:'#4f7a3a',capa:'pel',corCapa:'#4a3526',corMaxia:'#8be06a',fondo:'bosque'},explorador:{roupa:'coiro',man:'arco',capa:'capa',corRoupa:'#4a3526',corCapa:'#4f7a3a',tocado:'carapucha',fondo:'bosque'},feiticeiro:{roupa:'tunica',man:'vara',man2:'orbe',corRoupa:'#7a2e2e',cor2:'#26262c',corMaxia:'#ff5a4a',postura:'repouso',fondo:'lume'},guerreiro:{roupa:'placas',man:'espada',man2:'escudo',capa:'capa',corRoupa:'#7a2e2e',corCapa:'#7a2e2e',postura:'heroica',fondo:'pedra',emblema:'torre'},
 mago:{roupa:'tunica',man:'baston',man2:'libro',tocado:'sombreiro',corRoupa:'#34507f',corMaxia:'#5fc0e8',fondo:'noite'},monxe:{roupa:'habito',postura:'garda',corRoupa:'#a8562a',cor2:'#7a2e2e',cor3:'#a8562a',fondo:'pedra'},paladin:{roupa:'placas',man:'espadon',capa:'capa',corRoupa:'#34507f',corCapa:'#34507f',fondo:'pergameo',emblema:'sol'},picaro:{roupa:'coiro',man:'daga',man2:'daga',capa:'capa',tocado:'carapucha',corRoupa:'#26262c',corCapa:'#26262c',postura:'garda',fondo:'pedra'}};
const RT_NUDO={man:'ningunha',man2:'ningunha',capa:'ningunha',tocado:'ningun',postura:'repouso',cor2:'#d1a23a',cor3:'#4a3526',emblema:'sol',corCapa:'#7a2e2e',corMaxia:'#5fc0e8'};
/* enc: xanela do busto (centro x, y, alto). corte: xanela do corpo (centro e alto en fraccións da figura) */
const CARA={_cara:1,_ollo:1,pelo:'calvo',extras:[],tocado:'ningun'},PELADO={tocado:'ningun'};
const RT_CATS=[
 {g:'quen',k:'especie',n:'Especie',i:'wolf-head',campos:['especie'],enc:[-.02,-.10,3.2],so:PELADO},
 {g:'quen',k:'oficio',n:'Profesión',i:'crown',campos:['oficio'],corpo:1,corte:[.52,1.16],so:{}},
 {g:'quen',k:'porte',n:'Corpo',i:'strong',campos:['corpo','silueta','idade'],corpo:1,corte:[.52,1.10],so:{}},
 {g:'pel',k:'pel',n:'Pel',i:'character',campos:['pelTipo'],enc:[-.10,-.12,2.2],so:PELADO,cores:[['pel','Pel',RTC.pel],['pel2','Marcas',RTC.pel]]},
 {g:'pel',k:'pelo',n:'Pelo',i:'comb',campos:['pelo'],enc:[-.02,-.02,3.2],so:PELADO,cores:[['corPelo','Cor',RTC.pelo]]},
 {g:'pel',k:'barba',n:'Barba',i:'beard',campos:['barba'],enc:[-.10,-.62,1.9],so:PELADO,cores:[['corPelo','Cor',RTC.pelo]]},
 {g:'pel',k:'cornos',n:'Cornos',i:'jewel-crown',campos:['cornos'],enc:[-.02,.20,3.0],so:PELADO,cores:[['corCorno','Cor',['#5a4a3e','#26262c','#e8dcc4','#7a2e2e','#8a8f98']]]},
 {g:'pel',k:'extras',n:'Marcas',i:'third-eye',campos:['extras'],multi:1,enc:[-.02,-.02,2.9],so:PELADO},
 {g:'cara',k:'rostro',n:'Rostro',i:'mirror-mirror',campos:['forma'],enc:[-.06,-.05,2.55],so:PELADO},
 {g:'cara',k:'ollos',n:'Ollos',i:'semi-closed-eye',campos:['ollos','ollar'],enc:[-.27,.04,1.05],so:CARA,cores:[['corOllos','Cor',RTC.ollos]]},
 {g:'cara',k:'cellas',n:'Cellas',i:'angry-eyes',campos:['cellas'],enc:[-.27,.12,1.1],so:CARA},
 {g:'cara',k:'nariz',n:'Nariz',i:'nose-side',campos:['nariz'],enc:[-.32,-.16,.95],so:CARA},
 {g:'cara',k:'boca',n:'Boca',i:'lips',campos:['boca'],enc:[-.27,-.52,.85],so:CARA},
 {g:'cara',k:'orellas',n:'Orellas',i:'elf-ear',campos:['orellas'],enc:[.46,.08,1.7],so:{_cara:1,_ollo:1,pelo:'rapado',extras:[],tocado:'ningun'}},
 {g:'equipo',k:'roupa',n:'Roupa',i:'visored-helm',campos:['roupa'],corpo:1,corte:[.50,.92],so:{man:'ningunha',man2:'ningunha',capa:'ningunha',postura:'repouso'},cores:[['corRoupa','Cor',RTC.roupa],['cor2','Detalle',['#d1a23a'].concat(RTC.roupa)],['cor3','Pernas',RTC.roupa]]},
 {g:'equipo',k:'man',n:'Arma',i:'crossed-swords',campos:['man'],corpo:1,corte:[.52,1.12],so:{man2:'ningunha'},cores:[['corMaxia','Maxia',RTC.maxia]]},
 {g:'equipo',k:'man2',n:'Outra man',i:'shield',campos:['man2','emblema'],corpo:1,corte:[.60,.80],so:{},cores:[]},
 {g:'equipo',k:'capa',n:'Capa',i:'cape',campos:['capa'],corpo:1,corte:[.50,1.06],xiro:2.5,so:{man:'ningunha',man2:'ningunha'},cores:[['corCapa','Cor',RTC.roupa]]},
 {g:'equipo',k:'tocado',n:'Cabeza',i:'jewel-crown',campos:['tocado'],enc:[0,.30,3.6],so:{},cores:[['corRoupa','Cor',RTC.roupa]]},
 {g:'lamina',k:'postura',n:'Postura',i:'sprint',campos:['postura','pose'],corpo:1,corte:[.52,1.12],so:{}},
 {g:'lamina',k:'fondo',n:'Lugar',i:'mountains',campos:['fondo'],corpo:1,corte:[.48,1.24],so:{}},
 {g:'lamina',k:'acabado',n:'Estilo',i:'quill-ink',campos:['acabado'],enc:[0,-.40,3.7],so:{}}];
const RT_GRUPOS=[['quen','Quen é'],['pel','Pel e pelo'],['cara','Cara'],['equipo','Equipo'],['lamina','Lámina']];
const RT_BASE={v:2,especie:'humano',oficio:'guerreiro',forma:'oval',corpo:'medio',silueta:'recta',idade:'nova',pose:'tres',pel:'#e0ab84',pel2:'#c9b8a4',pelTipo:'lisa',orellas:'humana',cornos:'ningun',corCorno:'#5a4a3e',ollos:'amendoa',ollar:'normal',corOllos:'#5a3a1e',cellas:'rectas',nariz:'recto',boca:'neutra',pelo:'curto',corPelo:'#3b2a20',barba:'ningunha',roupa:'camisa',corRoupa:'#c9c2b0',extras:[],fondo:'pergameo',acabado:'pintada',...RT_NUDO};
/* ---- taller: dous obreiros, un para a vista grande e outro para as miniaturas ---- */
const Taller={url:null,w:[],cola:[[],[]],activo:[null,null],motor:null,
 fn(){if(!this.motor)this.motor=new Function($('#rtMotor').textContent+';return retratoPx')();return this.motor},
 obreiro(i){if(this.w[i]!==undefined)return this.w[i];try{if(!this.url)this.url=URL.createObjectURL(new Blob([$('#rtMotor').textContent+';onmessage=e=>{const{A,W,H,o}=e.data;const d=retratoPx(A,W,H,o);postMessage(d.buffer,[d.buffer])}'],{type:'text/javascript'}));const w=new Worker(this.url);w.onmessage=e=>this.feito(i,e.data);w.onerror=e=>{e.preventDefault&&e.preventDefault();this.w[i]=null;const t=this.activo[i];this.activo[i]=null;if(t)this.cola[i].unshift(t);this.anda(i)};this.w[i]=w}catch(e){this.w[i]=null}return this.w[i]},
 feito(i,buf){const t=this.activo[i];this.activo[i]=null;if(t)t.fin(new ImageData(new Uint8ClampedArray(buf),t.W,t.H));this.anda(i)},
 anda(i){if(this.activo[i]||!this.cola[i].length)return;const t=this.activo[i]=this.cola[i].shift(),w=this.obreiro(i);if(w)w.postMessage({A:t.A,W:t.W,H:t.H,o:t.o});else setTimeout(()=>{if(this.activo[i]===t)this.feito(i,this.fn()(t.A,t.W,t.H,t.o).buffer)},0)},
 pide(i,A,W,H,o,limpa){return new Promise(fin=>{if(limpa)this.cola[i]=[];this.cola[i].push({A,W,H,o,fin});this.anda(i)})}};
let RA=null,rtCat='rostro',rtHist=[],rtVez=0,rtMini=new Map();
const rtPick=a=>a[Math.floor(Math.random()*a.length)],rtK=o=>rtPick(Object.keys(o));
const rtMistura=(lista,a,b)=>lista.slice(a,b);
/* vestir unha profesión ou nacer nunha especie, sen perder o resto */
function rtOficio(A,k){Object.assign(A,RT_NUDO,RT_OFI[k],{oficio:k});if(k==='mago'||k==='bruxo'||k==='feiticeiro')A.corCapa=A.corRoupa;return A}
function rtEspecie(A,k){const e=RT_ESP[k],v=RT_ESP[A.especie]||{};if(v.cornos&&!e.cornos)A.cornos='ningun';if(v.ollar)A.ollar='normal';if(v.boca==='cairos'&&A.boca==='cairos')A.boca='seria';if(v.extras)A.extras=A.extras.filter(x=>!v.extras.includes(x));if(A.ollos==='felino'&&!e.ollos){A.ollos='amendoa';A.corOllos=rtPick(RTC.ollos.slice(0,6))}if(v.pelo==='calvo'&&!e.pelo)A.pelo=rtPick(['curto','raia','melena','atras']);if(A.corpo!=='medio'&&v.corpo===A.corpo)A.corpo='medio';if(['longo','ancho','chato'].includes(A.nariz)&&v.nariz)A.nariz='recto';
 const{pel,extras,...resto}=e;Object.assign(A,resto,{especie:k});A.pel=rtPick(typeof pel[0]==='number'?RTC.pel.slice(pel[0],pel[1]):pel);if(extras)A.extras=[...new Set(A.extras.concat(extras))];return A}
function rtAzar(esp,ofi){const A=Object.assign({},RT_BASE,{extras:[]});
 Object.assign(A,{forma:rtK(RTN.forma),corpo:rtPick(['medio','medio','delgado','forte','robusto']),silueta:rtPick(['recta','curva']),idade:rtPick(['nova','nova','nova','madura','vella']),pose:rtPick(['tres','tres','outro','fronte','altivo','baixo']),ollos:rtPick(Object.keys(RTN.ollos).slice(0,6)),corOllos:rtPick(RTC.ollos.slice(0,7)),cellas:rtK(RTN.cellas),nariz:rtK(RTN.nariz),boca:rtPick(Object.keys(RTN.boca).slice(0,6)),pelo:rtK(RTN.pelo),corPelo:Math.random()<.85?rtPick(RTC.pelo.slice(0,8)):rtPick(RTC.pelo),fondo:rtK(RTN.fondo)});
 A.barba=A.silueta==='recta'&&Math.random()<.55?rtK(RTN.barba):'ningunha';for(const k of['pecas','cicatriz','pintura','tatuaxe','parche','lentes','diadema','pendente'])if(Math.random()<(k==='parche'?.05:.10))A.extras.push(k);
 rtOficio(A,ofi||rtK(RTN.oficio));rtEspecie(A,esp||(Math.random()<.35?'humano':rtK(RTN.especie)));if(A.especie==='anano'&&A.silueta==='recta')A.barba=rtPick(['anana','longa','curta']);if(A.especie==='humano'&&Math.random()<.06)A.pelTipo='vitiligo';
 if(A.idade==='vella'&&Math.random()<.8)A.corPelo=rtPick(['#d8d8d8','#f4f1ea']);if(Math.random()<.5&&A.oficio!=='monxe'){A.corRoupa=rtPick(RTC.roupa);A.corCapa=Math.random()<.5?A.corRoupa:rtPick(RTC.roupa)}if(A.corRoupa===A.cor2)A.cor2='#d1a23a';return A}
/* punto de partida segundo a especie e a clase da folla */
const rtBusca=(txt,pares)=>{const t=(txt||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');for(const[re,k]of pares)if(re.test(t))return k;return null};
const rtEspFolla=()=>rtBusca(S.race,[[/medio.?elf/,'medioelfo'],[/elf/,'elfo'],[/anan|enan|dwarf/,'anano'],[/median|halfling/,'mediano'],[/gnom/,'gnomo'],[/dracon|dragon/,'draconato'],[/ti[e]?fl/,'tiflin'],[/aasim/,'aasimar'],[/golia/,'goliat'],[/orc/,'orco'],[/trasn|goblin/,'trasno'],[/felid|tabax|gat/,'felido'],[/lagart|lizard/,'lagarto'],[/automat|forxad|warforg/,'automata'],[/human/,'humano']]);
const rtOfiFolla=()=>rtBusca(S.cls,[[/barbar/,'barbaro'],[/bardo/,'bardo'],[/brux/,'bruxo'],[/clerig/,'clerigo'],[/druid/,'druida'],[/explor/,'explorador'],[/feitic/,'feiticeiro'],[/guerr/,'guerreiro'],[/mag/,'mago'],[/monx/,'monxe'],[/palad/,'paladin'],[/picar/,'picaro']]);
const rtSuxire=()=>rtAzar(rtEspFolla(),rtOfiFolla());
let rtModo='corpo',rtXiro=-.25,rtGrupo='quen';const XIRO0=-.25;
function openRetrato(){const v=S.retrato&&JSON.parse(JSON.stringify(S.retrato));RA=v?Object.assign({},RT_BASE,v):rtSuxire();if(v&&!v.v){const e=rtEspFolla(),o=rtOfiFolla(),pel=v.pel;if((v.extras||[]).includes('cornos')){RA.cornos='curvos';RA.extras=v.extras.filter(x=>x!=='cornos')}if(o)rtOficio(RA,o);if(e)rtEspecie(RA,e);if(!e||/^(humano|elfo|medioelfo|anano|mediano|gnomo)$/.test(e))RA.pel=pel;RA.v=2}rtHist=[];rtCat='especie';rtGrupo='quen';rtXiro=RA.xiro??XIRO0;rtPonModo('corpo',true);openModal('rtModal');$('#rtQuitar').hidden=!S.portrait;rtTabs();rtPinta(true)}
const rtPon=(cv,im)=>{cv.width=im.width;cv.height=im.height;cv.getContext('2d').putImageData(im,0,0)};
/* vista grande: primeiro un bosquexo rápido e despois a peza fina */
const rtTam=()=>rtModo==='corpo'?[[280,420,{modo:'corpo',xiro:rtXiro,lod:.5,ss:1}],[560,840,{modo:'corpo',xiro:rtXiro,lod:1.15}]]:[[300,360,{lod:.55,buril:34,ss:1}],[560,672,{lod:1.1}]];
async function rtVista(soBosquexo){const v=++rtVez,cv=$('#rtLenzo'),A=JSON.parse(JSON.stringify(RA)),[a,b]=rtTam();$('#rtPrev').classList.add('traballa');
 const im=await Taller.pide(0,A,...a,true);if(v!==rtVez)return;rtPon(cv,im);if(soBosquexo)return;
 const f=await Taller.pide(0,A,...b,true);if(v!==rtVez)return;rtPon(cv,f);$('#rtPrev').classList.remove('traballa')}
function rtPonModo(m,calado){rtModo=m;$('#rtPrev').classList.toggle('enteiro',m==='corpo');$$('#rtModo button').forEach(b=>{b.classList.toggle('on',b.dataset.rtmodo===m);b.setAttribute('aria-pressed',b.dataset.rtmodo===m)});const x=$('.rt-xira');if(x)x.textContent=m==='corpo'?'Arrastra para xirar a peana':'Arrastra para xirar a cabeza';if(!calado)rtVista()}
function rtTabs(){$('#rtGrupos').innerHTML=RT_GRUPOS.map(([k,n])=>`<button data-rtgrupo="${k}" class="${k===rtGrupo?'on':''}" aria-pressed="${k===rtGrupo}">${n}</button>`).join('');$('#rtTabs').innerHTML=RT_CATS.filter(c=>c.g===rtGrupo).map(c=>`<button data-rtcat="${c.k}" class="${c.k===rtCat?'on':''}" aria-pressed="${c.k===rtCat}"><i class="gi" style="--i:var(--g-${c.i})"></i><span>${c.n}</span></button>`).join('')}
let rtGen=0;
function rtOpcions(){const g=++rtGen,c=RT_CATS.find(x=>x.k===rtCat);Taller.cola[1]=[];let h='<div class="rt-filas">';const pend=[];
 for(const campo of c.campos){h+=`<div class="rt-fila" data-campo="${campo}">`;for(const k of Object.keys(RTN[campo])){const on=c.multi?RA.extras.includes(k):(RA[campo]??RT_BASE[campo])===k&&!(campo==='pose'&&RA.vira);h+=`<button class="rt-op ${on?'on':''}" data-rtop="${k}" data-campo="${campo}" aria-pressed="${on}"><span class="m"><canvas width="8" height="8"></canvas></span><small>${RTN[campo][k]}</small></button>`;pend.push([campo,k])}h+='</div>'}h+='</div><div class="rt-paletas">';
 for(const[campo,et,lista]of(c.cores||[]))h+=`<div class="rt-cores"><em>${et}</em>${lista.map(x=>`<button class="rt-cor ${RA[campo]===x?'on':''}" data-rtcor="${campo}" data-v="${x}" style="--c:${x}" aria-label="${et} ${x}"></button>`).join('')}</div>`;
 h+='</div>';const p=$('#rtPanel');p.innerHTML=h;[...p.querySelectorAll('.rt-op.on')].slice(0,1).forEach(s=>{const f=matchMedia('(max-width:819px)').matches?s.closest('.rt-filas'):s.parentElement;f.scrollLeft=s.offsetLeft-f.clientWidth/2+s.clientWidth/2});
 const cvs=[...p.querySelectorAll('.rt-op canvas')],orde=pend.map((x,i)=>i).sort((a,b)=>cvs[b].closest('.rt-op').classList.contains('on')-cvs[a].closest('.rt-op').classList.contains('on'));
 for(const i of orde){const[campo,k]=pend[i];let B=Object.assign({},RA,{extras:RA.extras.slice()});const sem=Math.random;if(campo==='oficio')rtOficio(B,k);else if(campo==='especie'){if(k!==RA.especie){Math.random=()=>.35;try{rtEspecie(B,k)}finally{Math.random=sem}}}else if(c.multi)B.extras=[k];else B[campo]=k;const busto=!c.corpo||campo==='pose'||campo==='idade';if(campo!=='pose')B.pose='tres';delete B.vira;delete B.xiro;Object.assign(B,c.so);if(c.so.extras)B.extras=[];const fino=!!c.so._cara,key=JSON.stringify([c.k,campo,B]);
  const pon=im=>{if(g===rtGen&&cvs[i].isConnected){rtPon(cvs[i],im);cvs[i].parentElement.classList.add('listo')}};
  if(rtMini.has(key)){pon(rtMini.get(key));continue}
  Taller.pide(1,B,132,132,busto?{lod:fino?.8:.42,enc:c.enc||(campo==='emblema'?null:[0,-.30,3.3]),buril:fino?70:24,sn:fino?520:220}:{modo:'corpo',lod:.36,corte:campo==='emblema'?[.52,.42]:c.corte,xiro:c.xiro??XIRO0,buril:24,sn:260}).then(im=>{if(rtMini.size>320)rtMini.delete(rtMini.keys().next().value);rtMini.set(key,im);pon(im)})}
 $('#rtDes').disabled=!rtHist.length}
function rtPinta(){rtVista();rtOpcions()}
function rtCambia(f){rtHist.push(JSON.stringify(RA));if(rtHist.length>40)rtHist.shift();f();rtPinta()}
$('#rtGrupos').addEventListener('click',e=>{const b=e.target.closest('[data-rtgrupo]');if(!b)return;rtGrupo=b.dataset.rtgrupo;rtCat=RT_CATS.find(c=>c.g===rtGrupo).k;rtTabs();rtSigueModo();rtOpcions()});
$('#rtModo').addEventListener('click',e=>{const b=e.target.closest('[data-rtmodo]');if(b&&b.dataset.rtmodo!==rtModo)rtPonModo(b.dataset.rtmodo)});
/* a vista acompaña ao que estás cambiando */
function rtSigueModo(){const c=RT_CATS.find(x=>x.k===rtCat),m=c.corpo||c.k==='especie'?'corpo':c.k==='acabado'?rtModo:'busto';if(m!==rtModo)rtPonModo(m)}
$('#rtTabs').addEventListener('click',e=>{const b=e.target.closest('[data-rtcat]');if(!b)return;rtCat=b.dataset.rtcat;rtSigueModo();const t=$('#rtTabs'),sl=t.scrollLeft;rtTabs();t.scrollLeft=sl;const n=t.querySelector('.on');t.scrollTo({left:n.offsetLeft-t.clientWidth/2+n.clientWidth/2,behavior:'smooth'});rtOpcions()});
$('#rtPanel').addEventListener('click',e=>{const o=e.target.closest('[data-rtop]'),c=e.target.closest('[data-rtcor]'),C=RT_CATS.find(x=>x.k===rtCat);
 if(o)rtCambia(()=>{const v=o.dataset.rtop,k=o.dataset.campo;if(C.multi){const s=new Set(RA.extras);s.has(v)?s.delete(v):s.add(v);RA.extras=[...s]}else if(k==='oficio')rtOficio(RA,v);else if(k==='especie'){if(RA.especie!==v)rtEspecie(RA,v)}else{RA[k]=v;if(k==='pose')delete RA.vira;if((v==='arco'||v==='laude'||v==='espadon'||v==='machadon')&&k==='man')RA.man2='ningunha';if(k==='man2'&&v!=='ningunha'&&['arco','laude','espadon','machadon'].includes(RA.man))RA.man='espada'}});if(o&&o.dataset.campo==='pose'&&rtModo!=='busto')rtPonModo('busto')
 else if(c)rtCambia(()=>{RA[c.dataset.rtcor]=c.dataset.v})});
$('#rtAzar').addEventListener('click',()=>rtCambia(()=>{RA=rtSuxire();rtXiro=XIRO0}));
$('#rtDes').addEventListener('click',()=>{if(rtHist.length){RA=JSON.parse(rtHist.pop());rtXiro=RA.xiro??XIRO0;rtPinta()}});
/* arrastrar sobre o retrato xira a cabeza */
(()=>{const el=$('#rtPrev');let ini=null,moveu=false;const POS={tres:[-.40,.02],fronte:[0,0],outro:[.42,.02],altivo:[-.28,-.17],baixo:[-.22,.15]};
 el.addEventListener('pointerdown',e=>{if(!RA)return;ini={x:e.clientX,y:e.clientY,g:rtXiro,v:RA.vira||POS[RA.pose]||POS.tres,antes:JSON.stringify(RA)};moveu=false;el.setPointerCapture(e.pointerId)});
 el.addEventListener('pointermove',e=>{if(!ini)return;const dx=e.clientX-ini.x,dy=e.clientY-ini.y;if(!moveu&&Math.abs(dx)+Math.abs(dy)<8)return;moveu=true;if(rtModo==='corpo'){rtXiro=ini.g+dx/el.clientWidth*3.6;RA.xiro=+rtXiro.toFixed(3);rtVista(true);return}RA.vira=[Math.max(-.95,Math.min(.95,ini.v[0]+dx/el.clientWidth*2.2)),Math.max(-.30,Math.min(.30,ini.v[1]+dy/el.clientHeight*1.1))];rtVista(true)});
 const fin=()=>{if(!ini)return;if(moveu){rtHist.push(ini.antes);$('#rtDes').disabled=false;rtVista();if(rtCat==='postura'&&rtModo==='busto')rtOpcions()}ini=null};el.addEventListener('pointerup',fin);el.addEventListener('pointercancel',fin)})();
$('#rtFoto').addEventListener('click',()=>{$('#rtModal').classList.remove('open');$('#portraitFile').click()});
$('#rtQuitar').addEventListener('click',()=>{S.portrait='';S.avatar=null;S.retrato=null;renderPortrait();figuraPinta();save();$('#rtModal').classList.remove('open');toast('Retrato quitado')});
$('#rtUsar').addEventListener('click',async()=>{const b=$('#rtUsar'),A=JSON.parse(JSON.stringify(RA));b.disabled=true;b.textContent='Estampando…';++rtVez;
 try{const im=await Taller.pide(0,A,1200,1440,{lod:1.35,sn:620,ss:1},true),c=document.createElement('canvas');rtPon(c,im);const d=document.createElement('canvas');d.width=600;d.height=720;const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,600,720);
  A.v=2;S.retrato=A;S.avatar=null;S.portrait=d.toDataURL('image/jpeg',.9);S.portraitFit='cover';renderPortrait();save();$('#rtModal').classList.remove('open');toast('Heroe gardado');figuraPinta()}
 finally{b.disabled=false;b.innerHTML='Usar<span class="rt-mais">este heroe</span>'}});

/* ---------- a figura enteira na folla: refaise en cada aparello a partir da receita, non se sube ---------- */
let figVez=0;const figK=A=>JSON.stringify(Object.keys(A).sort().map(k=>[k,A[k]]));
async function figuraUrl(id,A,W=640){const k='figura:'+id,h=W+figK(A);try{const c=await BIG.get(k);if(c&&c.h===h)return c.u}catch(e){}
 const im=await Taller.pide(1,A,W*2,W*3,{modo:'corpo',xiro:A.xiro??XIRO0,lod:1.2,sn:900,ss:1}),c=document.createElement('canvas');rtPon(c,im);const d=document.createElement('canvas');d.width=W;d.height=W*1.5;const g=d.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,d.width,d.height);const u=d.toDataURL('image/jpeg',.9);try{BIG.set(k,{h,u})}catch(e){}return u}
async function figuraPinta(){const b=$('#figuraBox');if(!b)return;const v=++figVez,A=S.retrato&&S.retrato.v?JSON.parse(JSON.stringify(S.retrato)):null,id=S.id;b.classList.toggle('sen',!A);$('#figuraGarda').hidden=!A;if(!A){$('#figuraImg').removeAttribute('src');return}
 const u=await figuraUrl(id,A);if(v===figVez)$('#figuraImg').src=u}
$('#figuraBox').addEventListener('click',()=>openRetrato());
$('#figuraGarda').addEventListener('click',async()=>{const u=$('#figuraImg').src;if(!u)return;const n=(S.name||'heroe').replace(/[^\wÀ-ÿ-]+/g,'_')+'.jpg';try{const f=new File([await(await fetch(u)).blob()],n,{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:S.name||'Heroe'});return}}catch(e){if(e.name==='AbortError')return}const l=document.createElement('a');l.href=u;l.download=n;document.body.appendChild(l);l.click();l.remove()});
{const vello=renderPortrait;let ult='';renderPortrait=function(){vello();const k=S.id+(S.retrato?figK(S.retrato):'');if(k!==ult){ult=k;clearTimeout(figVez.t);setTimeout(()=>{if(ult===k&&!$('#rtModal').classList.contains('open'))figuraPinta()},700)}}}
