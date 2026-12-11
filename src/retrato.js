/* ================= RETRATO ILUSTRADO · Libro de Heroes =================
   ESTILO (ficha fixa; todo o debuxo novo do proxecto respéctaa)
   nome: "ilustración de libro: tinta sepia e augada"
   - Tinta: sepia escura #2b1d14 (nunca negro puro). Grosor: 2.4 exterior, 1.2-1.8 interior.
   - Luz: arriba á esquerda. Sombreado: 2 tons (base + sombra desprazada, recortada á peza) + 1 luz.
   - Sombras cara ao violeta, luces cara ao amarelo (desprazamento de ton).
   - Proporcións realistas: ollos a media altura da cabeza, un ollo de separación, nariz suxerido por sombra.
   - Todas as pezas comparten un único sistema de coordenadas (lenzo 400×480, eixo x=200),
     así que encaixan por construción e todo se pode tinguir.
*/
const R_CX=200, R_INK='#2b1d14';
let R_UID=0;
function r_hsl(hex){let r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function r_hex(h,s,l){h=((h%360)+360)%360;s=Math.max(0,Math.min(1,s));l=Math.max(0,Math.min(1,l));const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs(h/60%2-1)),m=l-c/2;let r,g,b;[r,g,b]=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return'#'+[r,g,b].map(v=>Math.round((v+m)*255).toString(16).padStart(2,'0')).join('')}
function r_cara(h,t,a){let d=((t-h+540)%360)-180;return h+Math.max(-a,Math.min(a,d))}
const r_som=(c,k=1)=>{const[h,s,l]=r_hsl(c);return r_hex(r_cara(h,265,9*k),s*(1-.14*Math.min(k,2)),l-.115*k)};
const r_luz=(c,k=1)=>{const[h,s,l]=r_hsl(c);return r_hex(r_cara(h,48,8*k),s,l+.09*k)};
const r_mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
/* peza con sombreado de 2 tons: sombra debaixo, base desprazada recortada, contorno */
function r_cel(d,fill,o={}){const id='rc'+(++R_UID),dx=o.dx??-7,dy=o.dy??-7,sw=o.sw??2.4;
 return`<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${o.sombra||r_som(fill)}"/><g clip-path="url(#${id})"><path d="${d}" fill="${fill}" transform="translate(${dx},${dy})"/>${o.dentro||''}</g>${sw?`<path d="${d}" fill="none" stroke="${R_INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`:''}`}
const r_l=(d,w=1.4,op=.6,c=R_INK)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;

const R_FORMAS={oval:{n:'Oval',tw:78,cw:76,jw:56,jy:288,chw:22,chy:330},redondo:{n:'Redondo',tw:80,cw:82,jw:66,jy:286,chw:28,chy:322},cadrado:{n:'Cadrado',tw:80,cw:80,jw:72,jy:292,chw:36,chy:328},longo:{n:'Alongado',tw:74,cw:72,jw:54,jy:298,chw:22,chy:344},corazon:{n:'Corazón',tw:82,cw:76,jw:48,jy:284,chw:14,chy:330},anguloso:{n:'Anguloso',tw:78,cw:79,jw:62,jy:280,chw:18,chy:336}};
const R_CORPOS={delgado:{n:'Delgado',nw:35,sw:138},medio:{n:'Medio',nw:42,sw:154},forte:{n:'Forte',nw:52,sw:172}};
const R_OLLOS={amendoa:{n:'Améndoa',w:17,up:8.5,lo:5,ti:-2},redondo:{n:'Redondos',w:16,up:10.5,lo:6.5,ti:0},rasgado:{n:'Rasgados',w:18,up:6.5,lo:4,ti:-5},caido:{n:'Caídos',w:17,up:8,lo:5,ti:3},entornado:{n:'Entornados',w:17,up:5.5,lo:4,ti:-1},grande:{n:'Grandes',w:18.5,up:11.5,lo:7,ti:-2},felino:{n:'Felinos',w:18,up:8,lo:4.5,ti:-5,fenda:1}};
const R_CELLAS={finas:{n:'Finas',t:4,a:6,i:0,o:2},rectas:{n:'Rectas',t:6,a:1,i:0,o:0},arco:{n:'Arqueadas',t:6,a:10,i:2,o:3},espesas:{n:'Espesas',t:10,a:4,i:0,o:2},fero:{n:'Feras',t:8,a:2,i:7,o:-4},tristes:{n:'Tristes',t:6,a:4,i:-5,o:5}};
const R_NARICES={recto:{n:'Recto',w:11,len:0},pequeno:{n:'Pequeno',w:9,len:-5},ancho:{n:'Ancho',w:15,len:0},longo:{n:'Longo',w:11,len:8},aguia:{n:'Aguileño',w:11,len:5,ponte:1},chato:{n:'Chato',w:14,len:-6}};
const R_BOCAS={neutra:{n:'Neutra',w:19,ut:5,lt:7,sl:0,sr:0},sorriso:{n:'Sorriso',w:22,ut:4.5,lt:7,sl:4,sr:4},seria:{n:'Seria',w:18,ut:3.5,lt:5,sl:-2,sr:-2},carnosa:{n:'Carnosa',w:19,ut:7,lt:10,sl:1,sr:1},fina:{n:'Fina',w:20,ut:2.5,lt:3.5,sl:0,sr:0},ladeada:{n:'Ladeada',w:20,ut:4.5,lt:6.5,sl:0,sr:5},cairos:{n:'Cairos',w:20,ut:4.5,lt:7,sl:-1,sr:-1,cairos:1}};
const R_ORELLAS={humana:'Humana',mediana:'Mediana',medioelfo:'Medio elfa',elfa:'Élfica',orca:'Orca',gnoma:'Gnoma'};
const R_PELOS={calvo:'Calvo',rapado:'Rapado',curto:'Curto',raia:'Raia ao lado',mono:'Recollido',cresta:'Cresta',rizado:'Rizado',melena:'Melena',longo:'Longo liso',ondas:'Longo ondulado',trenzas:'Trenzas'};
const R_BARBAS={ningunha:'Sen barba',tresdias:'Tres días',bigote:'Bigote',perilla:'Perilla',curta:'Curta',longa:'Longa',anana:'Con anel'};
const R_ROUPAS={camisa:'Camisa',coiro:'Coiro',placas:'Placas',malla:'Malla',tunica:'Túnica',capa:'Capa',peles:'Peles',habito:'Hábito'};
const R_EXTRAS={pecas:'Pecas',cicatriz:'Cicatriz',pintura:'Pintura',tatuaxe:'Tatuaxe',parche:'Parche',lentes:'Lentes',diadema:'Diadema',pendente:'Pendente',cornos:'Cornos'};
const R_FONDOS={pergameo:['Pergameo','#f3e6c4','#d9c08a'],bosque:['Bosque','#dfe6c0','#7f9a5a'],mar:['Mar','#d6e6ea','#5f93a8'],noite:['Noite','#c9c6e0','#4a4a7a'],lume:['Lume','#f6dcc0','#c9703a'],pedra:['Pedra','#e2e0da','#8a8880']};
const R_COR={pel:['#f6d7c0','#eec0a0','#dba27c','#c1855c','#9a6240','#6f4428','#4a2e1e','#8fa66a','#5f8a5a','#b85a50','#7d5a9c','#6f93b8','#a9a9b2','#5b5870'],
 pelo:['#1d1a1a','#3b2a20','#5d3c22','#8a5a2c','#b8793a','#d9b36a','#ecdca6','#a83a20','#d8d8d8','#f4f1ea','#3f6ea8','#4f8a52','#8a4fa0','#d06a9a'],
 ollos:['#5a3a1e','#7b5a2a','#3f6f8f','#5f9fc8','#4f8a52','#8aa83a','#8a8a92','#b5802a','#a03030','#8a4fb0'],
 roupa:['#7a2e2e','#a8562a','#c9a13a','#4f7a3a','#2f6f6a','#34507f','#5a3f7a','#4a3526','#8a8f98','#c9c2b0','#26262c']};

function r_facePath(f){const X=R_CX;return`M${X},78 C${X+f.tw*.75},78 ${X+f.tw+4},115 ${X+f.tw},165 C${X+f.tw},190 ${X+f.cw+2},205 ${X+f.cw},228 C${X+f.cw-2},255 ${X+f.jw+6},${f.jy-14} ${X+f.jw},${f.jy} C${X+f.jw-10},${f.jy+18} ${X+f.chw+14},${f.chy} ${X+f.chw},${f.chy} C${X+f.chw*.4},${f.chy+3} ${X-f.chw*.4},${f.chy+3} ${X-f.chw},${f.chy} C${X-f.chw-14},${f.chy} ${X-f.jw+10},${f.jy+18} ${X-f.jw},${f.jy} C${X-f.jw-6},${f.jy-14} ${X-f.cw+2},255 ${X-f.cw},228 C${X-f.cw-2},205 ${X-f.tw},190 ${X-f.tw},165 C${X-f.tw-4},115 ${X-f.tw*.75},78 ${X},78 Z`}

function r_orella(tipo,f,s,pel){const e=R_CX+s*((f.tw+f.cw)/2-3),P=(dx,y)=>`${e+s*dx},${y}`;let d,inn;
 if(tipo==='elfa'){d=`M${P(-6,206)} C${P(10,196)} ${P(34,168)} ${P(54,136)} C${P(46,180)} ${P(30,222)} ${P(12,240)} C${P(6,248)} ${P(0,250)} ${P(-6,246)} Z`;inn=`M${P(4,214)} C${P(16,200)} ${P(30,178)} ${P(42,158)}`}
 else if(tipo==='medioelfo'){d=`M${P(-6,204)} C${P(8,194)} ${P(22,182)} ${P(34,168)} C${P(32,196)} ${P(24,224)} ${P(12,240)} C${P(6,248)} ${P(0,250)} ${P(-6,246)} Z`;inn=`M${P(4,214)} C${P(12,204)} ${P(20,192)} ${P(26,184)}`}
 else if(tipo==='orca'){d=`M${P(-6,202)} C${P(10,190)} ${P(34,190)} ${P(50,184)} C${P(40,206)} ${P(28,230)} ${P(12,242)} C${P(6,250)} ${P(0,252)} ${P(-6,248)} Z`;inn=`M${P(4,214)} C${P(16,206)} ${P(28,200)} ${P(38,196)}`}
 else if(tipo==='gnoma'){d=`M${P(-6,196)} C${P(18,180)} ${P(34,206)} ${P(24,236)} C${P(18,254)} ${P(4,258)} ${P(-6,250)} Z`;inn=`M${P(6,206)} C${P(18,206)} ${P(20,226)} ${P(10,240)}`}
 else if(tipo==='mediana'){d=`M${P(-6,202)} C${P(8,190)} ${P(22,186)} ${P(24,196)} C${P(24,216)} ${P(18,234)} ${P(12,242)} C${P(6,250)} ${P(0,250)} ${P(-6,246)} Z`;inn=`M${P(4,212)} C${P(12,206)} ${P(16,214)} ${P(10,232)}`}
 else{d=`M${P(-6,202)} C${P(12,190)} ${P(22,212)} ${P(16,232)} C${P(12,246)} ${P(2,252)} ${P(-6,246)} Z`;inn=`M${P(4,212)} C${P(12,208)} ${P(14,222)} ${P(8,236)}`}
 return r_cel(d,pel,{dx:-4,dy:-4,sw:2.2})+r_l(inn,1.4,.55)}

function r_ollo(o0,s,cor,pel,ey){const o={w:o0.w*1.16,up:o0.up*1.18,lo:o0.lo*1.15,ti:o0.ti,fenda:o0.fenda},c=40,fx=d=>R_CX+s*(c+d),w=o.w,ti=o.ti,id='ro'+(++R_UID);
 const inX=fx(-w),outX=fx(w),iy=ey+2,oy=ey+ti;
 const up=`M${inX},${iy} C${fx(-w*.4)},${ey-o.up*1.3} ${fx(w*.45)},${ey-o.up*1.25+ti*.5} ${outX},${oy}`;
 const full=`${up} C${fx(w*.4)},${ey+o.lo*1.2+ti*.5} ${fx(-w*.5)},${ey+o.lo*1.25} ${inX},${iy} Z`;
 const ix=fx(0)+1,iyc=ey-o.up*.1,ir=10,dk=r_som(cor,2.2),lt=r_luz(cor,1.6);
 const pup=o.fenda?`<ellipse cx="${ix}" cy="${iyc}" rx="2" ry="7.6" fill="#120c08"/>`:`<circle cx="${ix}" cy="${iyc}" r="4.3" fill="#120c08"/>`;
 return`<clipPath id="${id}"><path d="${full}"/></clipPath>
 <ellipse cx="${fx(0)}" cy="${ey-2}" rx="${w+9}" ry="${o.up+9}" fill="${r_som(pel)}" opacity=".28"/>
 <path d="${full}" fill="#f5efe4"/><g clip-path="url(#${id})">
  <circle cx="${ix}" cy="${iyc}" r="${ir}" fill="${dk}"/><circle cx="${ix}" cy="${iyc}" r="${ir-1.5}" fill="${cor}"/>
  <path d="M${ix-ir+1.5},${iyc+1} A${ir-1.5},${ir-1.5} 0 0 0 ${ix+ir-1.5},${iyc+1} Z" fill="${lt}" opacity=".65"/>${pup}
  <path d="${up}" fill="none" stroke="#3a2a3a" stroke-width="7" opacity=".28" transform="translate(0,2.5)"/>
  <circle cx="${ix-3.4}" cy="${iyc-3.4}" r="2.7" fill="#fff"/><circle cx="${ix+3.6}" cy="${iyc+2.8}" r="1.3" fill="#fff" opacity=".85"/></g>
 <path d="${up}" fill="none" stroke="${R_INK}" stroke-width="3" stroke-linecap="round"/>
 <path d="M${outX},${oy} l${s*4.5},${-2.6+ti*.25}" stroke="${R_INK}" stroke-width="2" stroke-linecap="round"/>
 ${r_l(`M${outX},${oy} C${fx(w*.4)},${ey+o.lo*1.2+ti*.5} ${fx(-w*.2)},${ey+o.lo*1.3} ${fx(-w*.55)},${ey+o.lo*.9}`,1.2,.55)}
 ${r_l(`M${fx(-w*.75)},${ey-o.up*.9-3} C${fx(-w*.2)},${ey-o.up*1.5-4} ${fx(w*.5)},${ey-o.up*1.4-4+ti*.5} ${fx(w*.95)},${oy-5}`,1.2,.4)}`}

function r_cella(c,s,cor,by){const fx=d=>R_CX+s*(40+d),t=c.t*1.1;
 return`<path d="M${fx(-21)},${by+c.i-t/2} Q${fx(6)},${by-c.a-t*.75} ${fx(27)},${by+c.o} Q${fx(6)},${by-c.a+t*.5} ${fx(-21)},${by+c.i+t/2} Z" fill="${cor}" stroke="${r_som(cor,1.4)}" stroke-width=".8" stroke-linejoin="round"/>`}

function r_nariz(n,pel,ny){const X=R_CX,w=n.w,som=r_som(pel,1.3);
 return`<path d="M${X+4},216 C${X+7},232 ${X+w*.8},${ny-16} ${X+w*.85},${ny-6}" fill="none" stroke="${som}" stroke-width="${n.ponte?2.6:3.2}" stroke-linecap="round" opacity=".38"/>
 ${n.ponte?r_l(`M${X+3},218 C${X+10},228 ${X+8},${ny-18} ${X+w*.7},${ny-8}`,1.3,.6):''}
 <ellipse cx="${X+2}" cy="${ny+9}" rx="${w}" ry="3.2" fill="${som}" opacity=".4"/>
 <ellipse cx="${X-2}" cy="${ny-7}" rx="${w*.42}" ry="5" fill="${r_luz(pel,1.4)}" opacity=".55"/>
 ${r_l(`M${X+w},${ny-4} C${X+w+2},${ny+2} ${X+w-2},${ny+5} ${X+w-6},${ny+3.5}`,1.5,.7)}${r_l(`M${X-w},${ny-3} C${X-w-2},${ny+2} ${X-w+2},${ny+5} ${X-w+6},${ny+3.5}`,1.3,.4)}
 ${r_l(`M${X-w*.35},${ny+5.5} Q${X},${ny+8} ${X+w*.35},${ny+5.5}`,1.3,.6)}
 <ellipse cx="${X-w*.45}" cy="${ny+3.4}" rx="2.8" ry="1.4" fill="${R_INK}" opacity=".5"/><ellipse cx="${X+w*.45}" cy="${ny+3.4}" rx="2.8" ry="1.4" fill="${R_INK}" opacity=".5"/>`}

function r_boca(b,pel,my){const X=R_CX,w=b.w,yl=my-b.sl,yr=my-b.sr,lab=r_mix(pel,'#a8463f',.42),labS=r_som(lab,1.1);
 const li=`M${X-w},${yl} C${X-w*.5},${my+2+b.sl*.3} ${X-4},${my+1} ${X},${my+2} C${X+4},${my+1} ${X+w*.5},${my+2+b.sr*.3} ${X+w},${yr}`;
 return`<ellipse cx="${X}" cy="${my+b.lt+7}" rx="${w*.55}" ry="2.8" fill="${r_som(pel,1.2)}" opacity=".4"/>
 <path d="M${X-w},${yl} C${X-w*.5},${my-b.ut} ${X-5},${my-b.ut-1.6} ${X},${my-b.ut+1.4} C${X+5},${my-b.ut-1.6} ${X+w*.5},${my-b.ut} ${X+w},${yr} C${X+w*.5},${my+2+b.sr*.3} ${X+4},${my+1} ${X},${my+2} C${X-4},${my+1} ${X-w*.5},${my+2+b.sl*.3} ${X-w},${yl} Z" fill="${labS}"/>
 <path d="${li} C${X+w*.5},${my+b.lt*1.45} ${X-w*.5},${my+b.lt*1.45} ${X-w},${yl} Z" fill="${lab}"/>
 <ellipse cx="${X-3}" cy="${my+b.lt*.55}" rx="${w*.3}" ry="${Math.max(1,b.lt*.22)}" fill="#fff" opacity=".28"/>
 ${b.cairos?`<path d="M${X-13},${my+2} l3,-11 l4,11 Z M${X+9},${my+2} l4,-11 l3,11 Z" fill="#f1e8d0" stroke="${R_INK}" stroke-width="1.2" stroke-linejoin="round"/>`:''}
 <path d="${li}" fill="none" stroke="${R_INK}" stroke-width="1.8" stroke-linecap="round"/>
 ${r_l(`M${X-w-2.5},${yl-1.5} l2.5,1.5`,1.4,.6)}${r_l(`M${X+w+2.5},${yr-1.5} l-2.5,1.5`,1.4,.6)}`}

/* ---------- pelo ---------- */
function r_pelo(est,f,cor){const X=R_CX,T=f.tw+7,cw=f.cw,o={back:'',front:'',over:'',tapa:false};if(est==='calvo')return o;
 const str=(ds,clipD)=>{const id='rs'+(++R_UID);return`<clipPath id="${id}"><path d="${clipD}"/></clipPath><g clip-path="url(#${id})">${ds.map(d=>r_l(d,1.5,.45,r_som(cor,2))).join('')}</g>`};
 const hi=d=>`<path d="${d}" fill="none" stroke="${r_luz(cor,2)}" stroke-width="6" stroke-linecap="round" opacity=".35"/>`;
 const cap=(yL,yR,v=0)=>`M${X-T},${yL} C${X-T-12},110 ${X-64},${58-v} ${X},${56-v} C${X+64},${58-v} ${X+T+12},110 ${X+T},${yR}`;
 const buzz=`M${X-f.tw-1},172 C${X-f.tw-5},110 ${X-f.tw*.75},75 ${X},75 C${X+f.tw*.75},75 ${X+f.tw+5},110 ${X+f.tw+1},172 C${X+f.tw-8},142 ${X+42},118 ${X},116 C${X-42},118 ${X-f.tw+8},142 ${X-f.tw-1},172 Z`;
 if(est==='rapado'){o.front=`<path d="${buzz}" fill="${cor}" opacity=".6"/>${r_l(buzz,1.2,.35)}`;return o}
 if(est==='curto'){const d=`M${X-T},176 C${X-T-12},120 ${X-68},78 ${X-52},66 L${X-46},54 C${X-34},58 ${X-24},50 ${X-12},52 L${X-2},42 C${X+10},48 ${X+24},48 ${X+34},56 L${X+46},50 C${X+62},62 ${X+T+12},118 ${X+T},176 C${X+T-6},156 ${X+T-14},132 ${X+52},120 C${X+34},112 ${X+14},125 ${X-14},114 C${X-40},105 ${X-T+16},128 ${X-T+8},150 C${X-T+5},162 ${X-T+2},170 ${X-T},176 Z`;
  o.front=r_cel(d,cor,{dentro:hi(`M${X-52},84 C${X-28},66 ${X+10},62 ${X+34},70`)})+str([`M${X-30},62 C${X-36},86 ${X-28},102 ${X-16},114`,`M${X+6},58 C${X+2},84 ${X+10},104 ${X+16},122`,`M${X+40},66 C${X+46},88 ${X+50},104 ${X+52},120`,`M${X-60},80 C${X-66},104 ${X-64},124 ${X-58},136`],d);return o}
 if(est==='raia'){const d=`${cap(186,190,4)} C${X+T-4},170 ${X+T-10},152 ${X+T-22},140 C${X+34},130 ${X-8},114 ${X-34},92 C${X-50},108 ${X-T+14},130 ${X-T+8},156 C${X-T+6},170 ${X-T+2},180 ${X-T},186 Z`;
  o.front=r_cel(d,cor,{dentro:hi(`M${X-20},72 C${X+10},64 ${X+40},74 ${X+58},96`)})+str([`M${X-34},92 C${X-10},74 ${X+30},76 ${X+T-16},128`,`M${X-34},92 C${X-4},88 ${X+30},100 ${X+T-24},138`,`M${X-34},92 C${X-50},80 ${X-66},96 ${X-T+6},140`,`M${X-30},66 C${X-10},56 ${X+30},56 ${X+56},76`],d);return o}
 if(est==='mono'){const d=`${cap(172,172,0)} C${X+T-8},150 ${X+T-18},122 ${X+40},108 C${X+20},102 ${X-20},102 ${X-40},108 C${X-T+18},122 ${X-T+8},150 ${X-T},172 Z`;
  const bun=`M${X-27},46 C${X-27},14 ${X+27},14 ${X+27},46 C${X+27},70 ${X-27},70 ${X-27},46 Z`;
  o.back=r_cel(bun,cor,{dentro:hi(`M${X-14},28 C${X-4},22 ${X+8},24 ${X+14},30`)})+r_l(`M${X-18},44 C${X-6},34 ${X+8},36 ${X+18},46`,1.4,.45,r_som(cor,2));
  o.front=r_cel(d,cor,{dentro:hi(`M${X-50},84 C${X-24},68 ${X+16},66 ${X+40},76`)})+str([`M${X-40},108 C${X-30},86 ${X-14},70 ${X},62`,`M${X+40},108 C${X+30},86 ${X+14},70 ${X},62`,`M${X},103 L${X},62`,`M${X-T+12},140 C${X-56},100 ${X-34},74 ${X-8},60`,`M${X+T-12},140 C${X+56},100 ${X+34},74 ${X+8},60`],d);return o}
 if(est==='cresta'){const d=`M${X-22},120 C${X-32},82 ${X-28},42 ${X-10},18 C${X-6},34 ${X},32 ${X+6},12 C${X+14},30 ${X+20},36 ${X+26},22 C${X+36},52 ${X+32},90 ${X+22},120 C${X+8},113 ${X-8},113 ${X-22},120 Z`;
  o.front=`<path d="${buzz}" fill="${cor}" opacity=".5"/>`+r_cel(d,cor,{dx:-5,dy:-5,dentro:hi(`M${X-12},40 C${X-18},64 ${X-16},88 ${X-12},104`)})+str([`M${X-4},28 C${X-8},60 ${X-6},90 ${X-4},114`,`M${X+10},26 C${X+10},60 ${X+10},90 ${X+8},114`,`M${X+22},36 C${X+24},64 ${X+22},92 ${X+18},116`],d);return o}
 if(est==='rizado'){const R=T+24,cy=140,pt=a=>[X+R*Math.cos(a),cy+R*Math.sin(a)*1.02];let d='',n=13;
  for(let i=0;i<=n;i++){const a=Math.PI*(1.14-(1.28*i/n))*-1+Math.PI*0,ang=Math.PI*(1.12)+ (Math.PI*1.76)*(i/n)- Math.PI*1.0;const p=pt(Math.PI*(0.86)+Math.PI*1.28*(i/n));d+=i?` A16,16 0 0 1 ${p[0].toFixed(1)},${p[1].toFixed(1)}`:`M${p[0].toFixed(1)},${p[1].toFixed(1)}`}
  const inner=` C${X+T-4},176 ${X+T-12},136 ${X+50},122 C${X+38},130 ${X+26},116 ${X+12},124 C${X},114 ${X-12},126 ${X-26},116 C${X-38},128 ${X-50},118 ${X-T+12},136 C${X-T+6},160 ${X-T+2},180`;
  const p0=pt(Math.PI*.86);const full=d+inner+` ${p0[0].toFixed(1)},${p0[1].toFixed(1)} Z`;
  const curls=[];for(let i=0;i<9;i++){const a=Math.PI*(1.0+ .1*i+.06),r=R-18-(i%2)*14,x=X+r*Math.cos(a),y=cy+r*Math.sin(a);curls.push(`M${(x-7).toFixed(1)},${y.toFixed(1)} a7,6 0 1 1 9,4`)}
  o.front=r_cel(full,cor,{dentro:hi(`M${X-70},86 C${X-44},54 ${X},44 ${X+30},50`)})+str(curls,full);return o}
 /* melenas: tapan as orellas */
 o.tapa=true;
 const frontL=(yb,inn)=>`M${X-T+4},${yb} C${X-T-14},${yb-40} ${X-T-14},190 ${X-T-8},150 C${X-T-14},90 ${X-60},54 ${X},54 C${X+60},54 ${X+T+14},90 ${X+T+8},150 C${X+T+14},190 ${X+T+14},${yb-40} ${X+T-4},${yb} C${X+T-16},${yb-25} ${X+cw-8+inn},250 ${X+cw-6+inn},210 C${X+cw-8+inn},165 ${X+36},120 ${X},98 C${X-36},120 ${X-cw+8-inn},165 ${X-cw+6-inn},210 C${X-cw+8-inn},250 ${X-T+16},${yb-25} ${X-T+4},${yb} Z`;
 const partS=[`M${X},98 C${X-30},110 ${X-T+10},150 ${X-T+2},230`,`M${X},98 C${X+30},110 ${X+T-10},150 ${X+T-2},230`,`M${X},60 L${X},98`,`M${X-30},60 C${X-60},80 ${X-T-2},120 ${X-T-4},190`,`M${X+30},60 C${X+60},80 ${X+T+2},120 ${X+T+4},190`];
 const HI=hi(`M${X-58},92 C${X-36},68 ${X-10},60 ${X+16},62`);
 if(est==='melena'){const d=frontL(312,0);o.back=r_cel(`M${X-T-8},150 C${X-T-22},60 ${X+T+22},60 ${X+T+8},150 C${X+T+16},230 ${X+T+10},292 ${X+T-6},314 L${X-T+6},314 C${X-T-10},292 ${X-T-16},230 ${X-T-8},150 Z`,r_som(cor,.8),{sw:2});
  o.front=r_cel(d,cor,{dentro:HI})+str(partS,d);return o}
 if(est==='longo'||est==='ondas'){const wv=est==='ondas';const d=wv?`M${X-T+2},440 C${X-T-26},410 ${X-T+2},372 ${X-T-16},336 C${X-T-30},300 ${X-T-8},262 ${X-T-18},226 C${X-T-22},190 ${X-T-14},170 ${X-T-8},150 C${X-T-14},90 ${X-60},54 ${X},54 C${X+60},54 ${X+T+14},90 ${X+T+8},150 C${X+T+14},170 ${X+T+22},190 ${X+T+18},226 C${X+T+8},262 ${X+T+30},300 ${X+T+16},336 C${X+T-2},372 ${X+T+26},410 ${X+T-2},440 C${X+T-30},420 ${X+T-12},380 ${X+T-28},340 C${X+T-36},300 ${X+cw-10},262 ${X+cw-6},210 C${X+cw-8},165 ${X+36},120 ${X},98 C${X-36},120 ${X-cw+8},165 ${X-cw+6},210 C${X-cw+10},262 ${X-T+36},300 ${X-T+28},340 C${X-T+12},380 ${X-T+30},420 ${X-T+2},440 Z`:`M${X-T+6},444 C${X-T-12},400 ${X-T-16},230 ${X-T-8},150 C${X-T-14},90 ${X-60},54 ${X},54 C${X+60},54 ${X+T+14},90 ${X+T+8},150 C${X+T+16},230 ${X+T+12},400 ${X+T-6},444 C${X+T-24},410 ${X+T-30},330 ${X+cw-8},262 C${X+cw-5},240 ${X+cw-5},225 ${X+cw-6},210 C${X+cw-8},165 ${X+36},120 ${X},98 C${X-36},120 ${X-cw+8},165 ${X-cw+6},210 C${X-cw+5},225 ${X-cw+5},240 ${X-cw+8},262 C${X-T+30},330 ${X-T+24},410 ${X-T+6},444 Z`;
  const back=wv?`M${X-T-10},150 C${X-T-26},50 ${X+T+26},50 ${X+T+10},150 C${X+T+30},200 ${X+T+8},240 ${X+T+26},290 C${X+T+40},340 ${X+T+14},380 ${X+T+30},456 L${X-T-30},456 C${X-T-14},380 ${X-T-40},340 ${X-T-26},290 C${X-T-8},240 ${X-T-30},200 ${X-T-10},150 Z`
   :`M${X-T-10},150 C${X-T-26},50 ${X+T+26},50 ${X+T+10},150 C${X+T+22},260 ${X+T+28},380 ${X+T+18},456 L${X-T-18},456 C${X-T-28},380 ${X-T-22},260 ${X-T-10},150 Z`;
  o.back=r_cel(back,r_som(cor,.8),{sw:2});
  const lock=s=>{const P=(dx,y)=>`${X+s*(T+dx)},${y}`;return wv?`M${P(-18,286)} C${P(0,310)} ${P(-22,340)} ${P(-6,372)} C${P(6,400)} ${P(-14,420)} ${P(-10,448)} C${P(-34,430)} ${P(-24,396)} ${P(-34,366)} C${P(-42,336)} ${P(-26,310)} ${P(-32,284)} Z`:`M${P(-16,284)} C${P(2,330)} ${P(0,400)} ${P(-10,450)} C${P(-30,420)} ${P(-34,340)} ${P(-32,284)} Z`};
  o.front=r_cel(d,cor,{dentro:HI})+str(partS.concat([`M${X-T-2},250 C${X-T-8},320 ${X-T+4},380 ${X-T+10},430`,`M${X+T+2},250 C${X+T+8},320 ${X+T-4},380 ${X+T-10},430`]),d);return o}
 if(est==='trenzas'){const d=frontL(262,2);o.front=r_cel(d,cor,{dentro:HI})+str(partS,d);
  const tr=s=>{let g='';for(let i=0;i<9;i++){const x=X+s*(cw+4+i*1.5),y=262+i*21;g+=r_cel(`M${x-12},${y} C${x-12},${y-13} ${x+12},${y-13} ${x+12},${y} C${x+12},${y+15} ${x-12},${y+15} ${x-12},${y} Z`,cor,{dx:-3,dy:-3,sw:2})+r_l(`M${x-8},${y-6} Q${x},${y+6} ${x+8},${y-6}`,1.3,.45,r_som(cor,2))}return g};
  o.over=tr(-1)+tr(1);return o}
 return o}

/* ---------- barba ---------- */
function r_barba(est,f,cor,ny,my,facePathD){const X=R_CX,cw=f.cw,jw=f.jw,jy=f.jy,chw=f.chw,chy=f.chy;if(est==='ningunha')return'';
 const full=L=>`M${X-cw+1},222 C${X-cw-3},255 ${X-jw-8},${jy-10} ${X-jw-3},${jy+4} C${X-jw+6},${jy+24+L*.5} ${X-chw-16},${chy+8+L} ${X},${chy+10+L} C${X+chw+16},${chy+8+L} ${X+jw-6},${jy+24+L*.5} ${X+jw+3},${jy+4} C${X+jw+8},${jy-10} ${X+cw+3},255 ${X+cw-1},222 C${X+cw-14},242 ${X+cw-20},258 ${X+34},${my-6} C${X+26},${my-15} ${X+12},${ny+11} ${X},${ny+14} C${X-12},${ny+11} ${X-26},${my-15} ${X-34},${my-6} C${X-cw+20},258 ${X-cw+14},242 ${X-cw+1},222 Z`;
 const pelos=(d,L)=>{const id='rb'+(++R_UID),ds=[];for(const i of[-2.6,-1.1,.4,1.8,3])ds.push(`M${X+i*15},${my+18+Math.abs(i)*3} C${X+i*17},${chy-4+L*.3} ${X+i*12},${chy+L*.7} ${X+i*8},${chy+4+L}`);return`<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${ds.map(x=>r_l(x,1.5,.3,r_som(cor,2))).join('')}<path d="M${X-30},${my+22} C${X-20},${my+34} ${X-6},${my+38} ${X+6},${my+36}" fill="none" stroke="${r_luz(cor,2)}" stroke-width="5" stroke-linecap="round" opacity=".3"/></g>`};
 if(est==='tresdias'){const id='rb'+(++R_UID);return`<clipPath id="${id}"><path d="${facePathD}"/></clipPath><g clip-path="url(#${id})"><path d="${full(0)}" fill="${cor}" opacity=".24"/></g>`}
 if(est==='bigote'){const d=`M${X},${ny+13} C${X+10},${ny+9} ${X+24},${my-13} ${X+34},${my-1} C${X+24},${my-3} ${X+10},${my-5} ${X},${my-5} C${X-10},${my-5} ${X-24},${my-3} ${X-34},${my-1} C${X-24},${my-13} ${X-10},${ny+9} ${X},${ny+13} Z`;return{sobre:r_cel(d,cor,{dx:-2,dy:-3,sw:2})}}
 if(est==='perilla'){const d=`M${X-23},${my-8} C${X-18},${my-17} ${X-8},${ny+11} ${X},${ny+14} C${X+8},${ny+11} ${X+18},${my-17} ${X+23},${my-8} C${X+30},${my+12} ${X+chw+8},${chy+4} ${X},${chy+17} C${X-chw-8},${chy+4} ${X-30},${my+12} ${X-23},${my-8} Z`;return r_cel(d,cor,{dx:-4,dy:-4,sw:2.2})}
 const L=est==='curta'?8:est==='longa'?62:74,d=full(L);
 let g=r_cel(d,cor,{dx:-6,dy:-5,sw:2.3})+pelos(d,L);
 if(est==='anana'){const y=chy+L-8;g+=`<path d="M${X-17},${y} C${X-17},${y+9} ${X+17},${y+9} ${X+17},${y} C${X+17},${y-7} ${X-17},${y-7} ${X-17},${y} Z" fill="#d1a23a" stroke="${R_INK}" stroke-width="2"/><path d="M${X-11},${y-2} C${X-4},${y-5} ${X+4},${y-5} ${X+9},${y-3}" stroke="#f6e3a0" stroke-width="2" fill="none" stroke-linecap="round"/>`}
 return g}

/* ---------- roupa ---------- */
function r_roupa(est,c,cor,cor2,pel){const X=R_CX,nw=c.nw,sw=c.sw,o={detras:'',diante:''};
 const lado=`C${X+sw+34},455 ${X+sw+26},426 ${X+sw+2},416 C${X+112},402 ${X+nw+30},398 ${X+nw+10},386`;
 const base=`M${X-nw-10},386 C${X-nw-30},398 ${X-112},402 ${X-sw-2},416 C${X-sw-26},426 ${X-sw-34},455 ${X-sw-34},484 L${X+sw+34},484 ${lado}`;
 const tV=vy=>`${base} L${X},${vy} Z`,tR=r=>`${base} C${X+nw},${398+r} ${X-nw},${398+r} ${X-nw-10},386 Z`;
 const HIc=`<path d="M${X-sw+6},428 C${X-110},412 ${X-70},408 ${X-nw-22},402" fill="none" stroke="${r_luz(cor,1.6)}" stroke-width="5" stroke-linecap="round" opacity=".35"/>`;
 const ouro='#d1a23a';
 if(est==='camisa'){o.diante=r_cel(tV(452),cor,{dentro:HIc})
   +r_cel(`M${X-nw-10},386 L${X-nw-34},404 L${X-14},436 L${X},452 Z`,r_luz(cor,.6),{dx:-2,dy:-2,sw:2})+r_cel(`M${X+nw+10},386 L${X+nw+34},404 L${X+14},436 L${X},452 Z`,r_luz(cor,.6),{dx:-2,dy:-2,sw:2})
   +[0,1,2].map(i=>r_l(`M${X-6-i*5},${440-i*13} L${X+6+i*5},${428-i*13} M${X+6+i*5},${440-i*13} L${X-6-i*5},${428-i*13}`,1.6,.8,r_som(cor2,1))).join('')
   +r_l(`M${X-90},430 C${X-84},450 ${X-86},468 ${X-90},484`,1.4,.4)+r_l(`M${X+96},428 C${X+90},452 ${X+92},470 ${X+98},484`,1.4,.4)}
 else if(est==='coiro'){const d=tR(10);o.diante=r_cel(d,cor,{dentro:HIc})
   +`<path d="M${X-nw-6},392 C${X-nw},410 ${X+nw},410 ${X+nw+6},392" fill="none" stroke="${r_luz(cor,2.2)}" stroke-width="1.6" stroke-dasharray="4 4" transform="translate(0,7)" opacity=".8"/>`
   +r_cel(`M${X-sw+20},408 L${X-sw+50},402 L${X+70},484 L${X+34},484 Z`,cor2,{dx:-3,dy:-3,sw:2.2})
   +`<rect x="${X-34}" y="446" width="22" height="18" rx="3" fill="${ouro}" stroke="${R_INK}" stroke-width="2" transform="rotate(38 ${X-23} 455)"/>`
   +[[-120,450],[120,440],[130,470]].map(([dx,y])=>`<circle cx="${X+dx}" cy="${y}" r="3.2" fill="${ouro}" stroke="${R_INK}" stroke-width="1.2"/>`).join('')
   +r_l(`M${X+nw+26},400 C${X+96},420 ${X+104},452 ${X+100},484`,1.4,.45)}
 else if(est==='placas'){const m=cor,br=`<path d="M${X-50},430 C${X-30},418 ${X+10},416 ${X+30},422" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".4"/>`;
   const pau=s=>{const P=(dx,y)=>`${X+s*dx},${y}`;return`M${P(88,412)} C${P(98,382)} ${P(sw+8,382)} ${P(sw+26,420)} C${P(sw+34,442)} ${P(sw+30,464)} ${P(sw+30,484)} L${P(98,484)} C${P(90,458)} ${P(84,432)} ${P(88,412)} Z`};
   o.diante=r_cel(tR(6),m,{dentro:br})+r_l(`M${X},412 L${X},484`,1.6,.5)
    +r_cel(pau(-1),r_luz(m,.5),{dx:-5,dy:-6,dentro:`<path d="M${X-sw+4},410 C${X-sw+24},394 ${X-112},392 ${X-98},400" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".45"/>`})+r_cel(pau(1),r_luz(m,.5),{dx:-5,dy:-6})
    +[-1,1].map(s=>r_l(`M${X+s*92},440 C${X+s*120},426 ${X+s*(sw+6)},428 ${X+s*(sw+28)},448`,1.6,.55)+`<circle cx="${X+s*100}" cy="424" r="3" fill="${ouro}" stroke="${R_INK}" stroke-width="1.2"/>`).join('')
    +r_cel(`M${X-nw-9},368 C${X-nw-6},392 ${X+nw+6},392 ${X+nw+9},368 L${X+nw+14},398 C${X+nw},416 ${X-nw},416 ${X-nw-14},398 Z`,r_luz(m,.3),{dx:-3,dy:-3,sw:2.2})
    +r_l(`M${X-nw-12},392 C${X-nw},408 ${X+nw},408 ${X+nw+12},392`,2,.9,cor2)}
 else if(est==='malla'){const pid='rm'+(++R_UID),ac='#9aa0a8';
   const pat=`<pattern id="${pid}" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0,4 a5,4 0 0 0 10,0 M-5,8 a5,4 0 0 0 10,0 M5,8 a5,4 0 0 0 10,0" fill="none" stroke="#4a4f58" stroke-width="1.3"/></pattern>`;
   const col=`M${X-nw-12},356 C${X-nw-10},392 ${X+nw+10},392 ${X+nw+12},356 L${X+nw+30},404 C${X+nw+4},428 ${X-nw-4},428 ${X-nw-30},404 Z`;
   o.diante=pat+r_cel(tR(6),ac,{dentro:`<path d="${tR(6)}" fill="url(#${pid})"/>`})
    +r_cel(`M${X-54},404 C${X-30},418 ${X+30},418 ${X+54},404 L${X+62},484 L${X-62},484 Z`,cor,{dx:-4,dy:-4,dentro:`<path d="M${X},432 l12,16 l-12,16 l-12,-16 Z" fill="${cor2}" stroke="${R_INK}" stroke-width="1.6"/>`})
    +r_cel(col,ac,{dx:-3,dy:-3,sw:2.2,dentro:`<path d="${col}" fill="url(#${pid})"/>`})}
 else if(est==='tunica'){const d=tV(462);
   o.detras=r_cel(`M${X-nw-2},340 C${X-nw-26},350 ${X-nw-32},384 ${X-nw-16},404 L${X+nw+16},404 C${X+nw+32},384 ${X+nw+26},350 ${X+nw+2},340 C${X+nw-6},380 ${X-nw+6},380 ${X-nw-2},340 Z`,r_som(cor,.7),{sw:2.2});
   o.diante=r_cel(d,cor,{dentro:HIc})
    +`<path d="M${X-nw-12},388 L${X},462 L${X+nw+12},388" fill="none" stroke="${R_INK}" stroke-width="15" stroke-linejoin="round"/><path d="M${X-nw-12},388 L${X},462 L${X+nw+12},388" fill="none" stroke="${cor2}" stroke-width="11" stroke-linejoin="round"/>`
    +[.25,.5,.75].map(t=>`<circle cx="${X-(nw+12)*(1-t)}" cy="${388+74*t}" r="2" fill="${r_som(cor2,2)}"/><circle cx="${X+(nw+12)*(1-t)}" cy="${388+74*t}" r="2" fill="${r_som(cor2,2)}"/>`).join('')
    +`<circle cx="${X}" cy="462" r="9" fill="${cor2}" stroke="${R_INK}" stroke-width="2"/><circle cx="${X}" cy="462" r="4" fill="#5fb0c8" stroke="${R_INK}" stroke-width="1.2"/><circle cx="${X-1.5}" cy="460.5" r="1.3" fill="#fff"/>`}
 else if(est==='capa'){const pan=s=>{const P=(dx,y)=>`${X+s*dx},${y}`;return`M${P(nw+2,380)} C${P(nw+34,392)} ${P(116,400)} ${P(sw+4,416)} C${P(sw+28,426)} ${P(sw+36,455)} ${P(sw+36,484)} L${P(34,484)} C${P(40,450)} ${P(30,410)} ${P(nw+2,380)} Z`};
   o.detras=r_cel(`M${X-nw-40},410 C${X-nw-54},352 ${X-nw-22},320 ${X},316 C${X+nw+22},320 ${X+nw+54},352 ${X+nw+40},410 Z`,r_som(cor,.9),{sw:2.2});
   o.diante=r_cel(tR(8),r_som(cor2,1.2),{})+r_cel(pan(-1),cor,{dentro:HIc})+r_cel(pan(1),cor,{})
    +r_l(`M${X-nw+4},392 C${X-10},402 ${X+10},402 ${X+nw-4},392`,3,1,'#8a6a2a')
    +`<circle cx="${X-nw-2}" cy="390" r="7.5" fill="${ouro}" stroke="${R_INK}" stroke-width="2"/><circle cx="${X+nw+2}" cy="390" r="7.5" fill="${ouro}" stroke="${R_INK}" stroke-width="2"/>`
    +r_l(`M${X-110},420 C${X-96},446 ${X-92},466 ${X-94},484`,1.5,.45)+r_l(`M${X+110},420 C${X+96},446 ${X+92},466 ${X+94},484`,1.5,.45)}
 else if(est==='peles'){let zig=`M${X-sw-34},484 L${X-sw-34},440 `;const pts=[];for(let i=0;i<=14;i++){const t=i/14,x=X-sw-22+(2*sw+44)*t,y=404+Math.abs(t-.5)*30-(i%2?0:12);pts.push([x,y])}
   zig+=pts.map(p=>`L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')+` L${X+sw+34},440 L${X+sw+34},484 `;const bot=[];for(let i=14;i>=0;i--){const t=i/14,x=X-sw-30+(2*sw+60)*t,y=452+(i%2?10:-4)-Math.abs(t-.5)*-20;bot.push(`L${x.toFixed(1)},${Math.min(484,y).toFixed(1)}`)}
   const man=`M${X-sw-34},470 L${X-sw-34},436 ${pts.map(p=>`L${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')} L${X+sw+34},436 L${X+sw+34},470 ${bot.join(' ')} Z`;
   const fur=cor2==='#d1a23a'?'#8a6a48':cor2;
   o.diante=r_cel(`M${X-sw-34},484 L${X-sw-34},450 L${X+sw+34},450 L${X+sw+34},484 Z`,cor,{sw:0})
    +r_cel(man,fur,{dx:-4,dy:-6,sw:2.2})+[...Array(9)].map((_,i)=>r_l(`M${X-sw+10+i*(2*sw-20)/8},${422+Math.abs(i-4)*5} l-3,12`,1.5,.45)).join('')
    +r_cel(`M${X-70},404 L${X-52},400 L${X+40},484 L${X+12},484 Z`,'#5a3a22',{dx:-2,dy:-2,sw:2})+`<circle cx="${X-20}" cy="444" r="6" fill="#e9dcc0" stroke="${R_INK}" stroke-width="1.6"/>`}
 else if(est==='habito'){const d=tV(470);o.diante=r_cel(d,cor,{dentro:HIc})
   +r_cel(`M${X+nw+10},386 C${X+nw+30},398 ${X+112},402 ${X+sw+2},416 L${X+sw+34},484 L${X-60},484 C${X-30},450 ${X+10},410 ${X+nw+10},386 Z`,r_luz(cor,.5),{dx:-5,dy:-4,sw:2.2})
   +r_l(`M${X-nw-10},388 L${X-8},452`,5,1,cor2)+r_l(`M${X+nw+8},388 C${X+12},412 ${X-28},450 ${X-58},484`,5,1,cor2)
   +r_l(`M${X-nw+2},384 C${X-16},420 ${X-6},434 ${X+4},440 C${X+14},434 ${X+20},414 ${X+nw-2},384`,1.6,.9,'#5a4630')
   +`<circle cx="${X+4}" cy="446" r="8" fill="${ouro}" stroke="${R_INK}" stroke-width="2"/><path d="M${X+4},441 v10 M${X-1},446 h10" stroke="${R_INK}" stroke-width="1.6"/>`}
 return o}

/* ---------- retrato completo ---------- */
function r_defecto(){return{forma:'oval',corpo:'medio',pel:'#dba27c',orellas:'humana',ollos:'amendoa',corOllos:'#5a3a1e',cellas:'rectas',nariz:'recto',boca:'neutra',pelo:'curto',corPelo:'#3b2a20',barba:'ningunha',roupa:'camisa',corRoupa:'#c9c2b0',cor2:'#d1a23a',extras:[],fondo:'pergameo'}}
function retratoSVG(A,o={}){A=Object.assign(r_defecto(),A||{});const X=R_CX,f=R_FORMAS[A.forma]||R_FORMAS.oval,c=R_CORPOS[A.corpo]||R_CORPOS.medio,pel=A.pel,ex=new Set(A.extras||[]);
 const nz=R_NARICES[A.nariz]||R_NARICES.recto,ny=250+nz.len,my=Math.min(ny+28,f.chy-36),ey=208,ol=R_OLLOS[A.ollos]||R_OLLOS.amendoa,ce=R_CELLAS[A.cellas]||R_CELLAS.rectas,bo=R_BOCAS[A.boca]||R_BOCAS.neutra;
 const fp=r_facePath(f),pelo=r_pelo(A.pelo,f,A.corPelo),rou=r_roupa(A.roupa,c,A.corRoupa,A.cor2,pel),som=r_som(pel),id='rr'+(++R_UID),fd=R_FONDOS[A.fondo]||R_FONDOS.pergameo;
 const nw=c.nw,sw=c.sw;
 const corpo=`M${X-nw},${f.jy-24} L${X-nw},372 C${X-nw-6},392 ${X-110},398 ${X-sw},418 C${X-sw-22},428 ${X-sw-30},455 ${X-sw-30},484 L${X+sw+30},484 C${X+sw+30},455 ${X+sw+22},428 ${X+sw},418 C${X+110},398 ${X+nw+6},392 ${X+nw},372 L${X+nw},${f.jy-24} Z`;
 let s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${o.vb||'0 0 400 480'}" ${o.w?`width="${o.w}"`:''} ${o.h?`height="${o.h}"`:''} preserveAspectRatio="xMidYMid ${o.slice?'slice':'meet'}">`;
 s+=`<defs><radialGradient id="${id}g" cx=".42" cy=".36" r=".8"><stop offset="0" stop-color="${fd[1]}"/><stop offset=".62" stop-color="${r_mix(fd[1],fd[2],.55)}"/><stop offset="1" stop-color="${fd[2]}"/></radialGradient>
 <clipPath id="${id}n"><path d="${corpo}"/></clipPath><clipPath id="${id}f"><path d="${fp}"/></clipPath>
 ${o.tex?`<filter id="${id}t" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .15  0 0 0 .5 -.12"/></filter>`:''}</defs>`;
 if(!o.senFondo)s+=`<rect width="400" height="480" fill="url(#${id}g)"/>`;
 s+=pelo.back+rou.detras;
 /* corpo: pescozo e ombreiros, con sombra do queixo */
 s+=`<path d="${corpo}" fill="${som}"/><g clip-path="url(#${id}n)"><path d="${corpo}" fill="${pel}" transform="translate(-8,-4)"/><path d="${fp}" fill="${r_som(pel,1.7)}" opacity=".6" transform="translate(4,18)"/></g><path d="${corpo}" fill="none" stroke="${R_INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
 s+=r_l(`M${X-nw-30},404 C${X-70},410 ${X-40},412 ${X-16},406`,1.3,.35)+r_l(`M${X+nw+30},404 C${X+70},410 ${X+40},412 ${X+16},406`,1.3,.35);
 s+=rou.diante+pelo.over;
 if(!pelo.tapa||o.forzaOrellas)s+=r_orella(A.orellas,f,-1,pel)+r_orella(A.orellas,f,1,pel);
 else if(['elfa','medioelfo','orca'].includes(A.orellas))s+=r_orella(A.orellas,f,-1,pel)+r_orella(A.orellas,f,1,pel);
 /* cara */
 s+=`<path d="${fp}" fill="${som}"/><g clip-path="url(#${id}f)"><path d="${fp}" fill="${pel}" transform="translate(-10,-7)"/>
  <ellipse cx="${X-22}" cy="128" rx="46" ry="26" fill="${r_luz(pel,1.3)}" opacity=".5"/>
  <ellipse cx="${X-46}" cy="252" rx="20" ry="12" fill="${r_mix(pel,'#d0584a',.5)}" opacity=".2"/><ellipse cx="${X+46}" cy="252" rx="20" ry="12" fill="${r_mix(pel,'#d0584a',.5)}" opacity=".2"/>
  <path d="M${X+f.cw-22},214 C${X+f.cw-30},250 ${X+f.jw-18},${f.jy-16} ${X+f.jw-26},${f.jy+4}" fill="none" stroke="${som}" stroke-width="9" stroke-linecap="round" opacity=".12"/>`;
 if(ex.has('pecas'))s+=[[-44,238],[-34,246],[-52,250],[-28,236],[-14,240],[14,240],[28,236],[36,246],[48,240],[54,250],[-40,256],[42,256],[0,236]].map(([dx,y])=>`<circle cx="${X+dx}" cy="${y}" r="1.7" fill="${r_som(pel,2)}" opacity=".6"/>`).join('');
 if(ex.has('pintura'))s+=[-1,1].map(q=>`<path d="M${X+q*30},232 L${X+q*62},262 M${X+q*26},246 L${X+q*52},272" stroke="${A.cor2==='#d1a23a'?'#a8322a':A.cor2}" stroke-width="5.5" stroke-linecap="round" opacity=".85"/>`).join('');
 if(ex.has('tatuaxe'))s+=`<path d="M${X-60},196 C${X-70},214 ${X-62},232 ${X-54},222 C${X-48},214 ${X-58},206 ${X-62},214 M${X-58},240 L${X-48},256 M${X-66},236 L${X-60},262" fill="none" stroke="#2f6f6a" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
 s+=`</g><path d="${fp}" fill="none" stroke="${R_INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
 if(ex.has('cicatriz'))s+=`<path d="M${X+54},172 C${X+50},196 ${X+44},226 ${X+36},250" fill="none" stroke="${r_mix(pel,'#f4d8d0',.6)}" stroke-width="3.4" stroke-linecap="round"/><path d="M${X+54},172 C${X+50},196 ${X+44},226 ${X+36},250" fill="none" stroke="${r_som(pel,2)}" stroke-width="1" opacity=".6" transform="translate(1.6,0)"/>`;
 const cellaCor=A.pelo==='calvo'&&A.barba==='ningunha'?r_som(A.corPelo,.4):r_som(A.corPelo,.5);
 let bb=r_barba(A.barba,f,A.corPelo,ny,my,fp),bSobre='';if(bb&&typeof bb==='object'){bSobre=bb.sobre;bb=''}
 s+=bb+r_nariz(nz,pel,ny)+r_boca(bo,pel,my)+bSobre;
 if(!ex.has('parche'))s+=r_ollo(ol,-1,A.corOllos,pel,ey);
 s+=r_ollo(ol,1,A.corOllos,pel,ey);
 const by=ey-ol.up*1.18-14;if(!ex.has('parche'))s+=r_cella(ce,-1,cellaCor,by);s+=r_cella(ce,1,cellaCor,by);
 if(ex.has('parche'))s+=r_l(`M${X-f.tw+2},150 L${X+f.tw-4},196`,3.2,1,'#1c1512')+r_cel(`M${X-58},196 C${X-50},184 ${X-26},184 ${X-18},196 C${X-16},216 ${X-30},228 ${X-40},228 C${X-50},228 ${X-60},214 ${X-58},196 Z`,'#2a2320',{dx:-3,dy:-3,sw:2});
 if(ex.has('lentes'))s+=[-1,1].map(q=>`<circle cx="${X+q*38}" cy="${ey+2}" r="23" fill="#cfe6ee" opacity=".16"/><circle cx="${X+q*38}" cy="${ey+2}" r="23" fill="none" stroke="${R_INK}" stroke-width="4"/><circle cx="${X+q*38}" cy="${ey+2}" r="23" fill="none" stroke="#c9a13a" stroke-width="2"/><path d="M${X+q*38-14},${ey-10} q6,-7 14,-7" stroke="#fff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/>`).join('')+r_l(`M${X-15},${ey-2} Q${X},${ey-9} ${X+15},${ey-2}`,3,1,'#8a6a2a');
 s+=pelo.front;
 if(ex.has('diadema'))s+=`<path d="M${X-f.tw+1},146 C${X-44},124 ${X+44},124 ${X+f.tw-1},146" fill="none" stroke="${R_INK}" stroke-width="9" stroke-linecap="round"/><path d="M${X-f.tw+1},146 C${X-44},124 ${X+44},124 ${X+f.tw-1},146" fill="none" stroke="#d1a23a" stroke-width="5.5" stroke-linecap="round"/><path d="M${X-40},130 C${X-20},125 ${X-8},125 ${X-4},126" fill="none" stroke="#f6e3a0" stroke-width="1.6" stroke-linecap="round"/><path d="M${X},119 l8,10 l-8,11 l-8,-11 Z" fill="#b8342e" stroke="${R_INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M${X-3},126 l3,-4" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`;
 if(ex.has('cornos'))s+=[-1,1].map(q=>{const P=(dx,y)=>`${X+q*dx},${y}`,d=`M${P(34,120)} C${P(40,82)} ${P(70,52)} ${P(106,44)} C${P(86,62)} ${P(70,86)} ${P(64,124)} Z`;return r_cel(d,'#6a5a52',{dx:-3,dy:-4,sw:2.2})+r_l(`M${P(42,106)} l${q*16},4 M${P(50,88)} l${q*14},6 M${P(62,72)} l${q*12},8`,1.4,.5)}).join('');
 if(ex.has('pendente')&&!pelo.tapa){const exx=X-((f.tw+f.cw)/2-3)-8;s+=`<circle cx="${exx}" cy="256" r="7" fill="none" stroke="${R_INK}" stroke-width="4"/><circle cx="${exx}" cy="256" r="7" fill="none" stroke="#d1a23a" stroke-width="2.2"/>`}
 if(o.tex)s+=`<rect width="400" height="480" filter="url(#${id}t)" style="mix-blend-mode:multiply" opacity=".55"/>`;
 return s+'</svg>'}

function r_azar(){const P=a=>a[Math.floor(Math.random()*a.length)],K=o=>P(Object.keys(o)),rara=Math.random()<.22;
 const pel=rara?P(R_COR.pel.slice(7)):P(R_COR.pel.slice(0,7)),ex=[];Object.keys(R_EXTRAS).forEach(k=>{if(Math.random()<(k==='cornos'||k==='parche'?.07:.13))ex.push(k)});
 const A={forma:K(R_FORMAS),corpo:K(R_CORPOS),pel,orellas:Math.random()<.5?'humana':K(R_ORELLAS),ollos:K(R_OLLOS),corOllos:P(R_COR.ollos),cellas:K(R_CELLAS),nariz:K(R_NARICES),boca:K(R_BOCAS),pelo:K(R_PELOS),corPelo:Math.random()<.8?P(R_COR.pelo.slice(0,10)):P(R_COR.pelo),barba:Math.random()<.4?K(R_BARBAS):'ningunha',roupa:K(R_ROUPAS),corRoupa:P(R_COR.roupa),cor2:Math.random()<.5?'#d1a23a':P(R_COR.roupa),extras:ex,fondo:K(R_FONDOS)};
 if(A.boca==='cairos'&&!rara)A.boca='neutra';if(A.ollos==='felino'&&!rara&&Math.random()<.7)A.ollos='amendoa';return A}
if(typeof module!=='undefined')module.exports={retratoSVG,r_azar,r_defecto,R_FORMAS,R_PELOS,R_BARBAS,R_ROUPAS,R_OLLOS,R_BOCAS,R_NARICES,R_CELLAS,R_ORELLAS,R_EXTRAS,R_COR,R_FONDOS,R_CORPOS};
