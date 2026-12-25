/* ---------- cabeza: especie, cara, ollos, orellas ---------- */
const RF=(()=>{
const {sin,cos,sqrt,abs,min,max,exp,PI,floor,pow,atan2,cl,ss,mx,noi,fbm,hex,norm,cr,ell,cap,smin,smax,rng,cabeza,mallaCabeza,superf,Mechas,besta}=RE,{rampla}=RR;
const FORMAS={oval:{jaw:.96,chin:.10,chinY:-.90,cheek:1,temple:1,gaunt:.15},redondo:{jaw:1.10,chin:.13,chinY:-.84,cheek:1.06,temple:1.03,gaunt:0},cadrado:{jaw:1.20,chin:.20,chinY:-.90,cheek:1.02,temple:1.02,gaunt:.25},longo:{jaw:.95,chin:.11,chinY:-1.02,cheek:.96,temple:.96,gaunt:.45},corazon:{jaw:.86,chin:.05,chinY:-.88,cheek:1.05,temple:1.05,gaunt:.1},anguloso:{jaw:1.06,chin:.12,chinY:-.95,cheek:1.10,temple:.98,gaunt:.85}};
const OLLOS={amendoa:{w:.158,up:.076,lo:.056,ti:.016},redondo:{w:.150,up:.092,lo:.072,ti:0},rasgado:{w:.168,up:.064,lo:.048,ti:.044},caido:{w:.156,up:.070,lo:.056,ti:-.028},entornado:{w:.158,up:.050,lo:.050,ti:.008},grande:{w:.170,up:.102,lo:.074,ti:.014},felino:{w:.166,up:.080,lo:.052,ti:.046,fenda:1}};
const CELLAS={finas:{t:.020,a:.050,i:0,o:-.006},rectas:{t:.034,a:.018,i:0,o:0},arco:{t:.028,a:.080,i:-.005,o:-.012},espesas:{t:.054,a:.034,i:0,o:-.005},fero:{t:.044,a:.026,i:-.070,o:.040},tristes:{t:.030,a:.026,i:.050,o:-.050}};
const NARICES={recto:{len:0,out:0,hook:0,w:1},pequeno:{len:-.045,out:-.03,hook:-.015,w:.84},ancho:{len:0,out:-.01,hook:0,w:1.34},longo:{len:.055,out:.035,hook:0,w:1},aguia:{len:.03,out:.03,hook:.055,w:.98},chato:{len:-.03,out:-.055,hook:-.02,w:1.36}};
const BOCAS={neutra:{w:.185,sl:0,asym:0,ut:0,lt:0},sorriso:{w:.215,sl:.42,asym:0,ut:-.002,lt:.002},seria:{w:.180,sl:-.20,asym:0,ut:-.006,lt:-.008},carnosa:{w:.185,sl:.06,asym:0,ut:.014,lt:.016},fina:{w:.195,sl:-.05,asym:0,ut:-.014,lt:-.018},ladeada:{w:.200,sl:.02,asym:.62,ut:-.003,lt:0},cairos:{w:.21,sl:-.18,asym:0,ut:-.004,lt:.008,cairos:1}};
const CORPOS={delgado:{sw:1.08,nw:.30},medio:{sw:1.20,nw:.345},forte:{sw:1.36,nw:.42}};
const POSES={tres:[-.40,.02,.02],fronte:[0,0,0],outro:[.42,.02,-.02],altivo:[-.28,-.17,.05],baixo:[-.22,.15,-.05]};
const rot=(y,p,r,pv)=>{const cy=cos(y),sy=sin(y),cp=cos(p),sp=sin(p),cz=cos(r),sz=sin(r);
 // R = Ry * Rx * Rz
 const a=[[cy,sy*sp,sy*cp],[0,cp,-sp],[-sy,cy*sp,cy*cp]],b=[[cz,-sz,0],[sz,cz,0],[0,0,1]],m=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)m.push(a[i][0]*b[0][j]+a[i][1]*b[1][j]+a[i][2]*b[2][j]);return{r:m,p:pv}};
const vai=(R,q)=>{const[a,b,c,d,e,f,g,h,i]=R.r,x=q[0]-R.p[0],y=q[1]-R.p[1],z=q[2]-R.p[2];return[a*x+b*y+c*z+R.p[0],d*x+e*y+f*z+R.p[1],g*x+h*y+i*z+R.p[2]]};
const vaid=(R,q)=>{const[a,b,c,d,e,f,g,h,i]=R.r;return[a*q[0]+b*q[1]+c*q[2],d*q[0]+e*q[1]+f*q[2],g*q[0]+h*q[1]+i*q[2]]};
const volta=(R,q)=>{const[a,b,c,d,e,f,g,h,i]=R.r,x=q[0]-R.p[0],y=q[1]-R.p[1],z=q[2]-R.p[2];return[a*x+d*y+g*z+R.p[0],b*x+e*y+h*z+R.p[1],c*x+f*y+i*z+R.p[2]]};
const EX=.285,EY=.02;
/* ---------- especies: medidas do corpo e trazos ---------- */
const ESPECIES={
 humano:{},elfo:{per:1.08,om:.90,gros:.84,cab:.84},medioelfo:{per:1.03,om:.95,gros:.93,cab:.86},
 anano:{per:.60,tor:.90,om:1.17,cad:1.16,gros:1.28,cab:1.02},mediano:{per:.64,tor:.76,om:.80,cad:.92,gros:.90,cab:.93,descalzo:1},gnomo:{per:.56,tor:.70,om:.76,cad:.86,gros:.82,cab:1.0},
 draconato:{per:1.03,tor:1.07,om:1.16,cad:1.05,gros:1.18,cab:1.18,cola:'dragon',garras:1,besta:{longo:.40,ancho:1,alto:1,y:-.24,punta:.95,meixela:1,crista:1,curva:.5}},
 tiflin:{per:1.03,om:.96,gros:.94,cab:.87,cola:'demo'},aasimar:{per:1.04,om:1,cab:.87},
 goliat:{per:1.14,tor:1.10,om:1.24,cad:1.12,gros:1.26,cab:.82},orco:{per:1.00,tor:1.06,om:1.24,cad:1.10,gros:1.28,cab:.93,cheo:.16},
 trasno:{per:.56,tor:.70,om:.76,cad:.84,gros:.76,cab:1.08,cheo:.10,garras:1},
 felido:{per:1.04,om:.95,gros:.95,cab:1.06,cola:'felina',garras:1,besta:{gato:1,longo:-.06,ancho:.86,alto:.9,y:-.36,punta:.80,meixela:1.02,curva:0}},
 lagarto:{per:.98,tor:1.04,om:1.05,gros:1.08,cab:1.15,cola:'dragon',garras:1,cheo:.10,besta:{longo:.62,ancho:.82,alto:.82,y:-.20,punta:.80,meixela:.90,curva:.2}},
 automata:{per:1.03,tor:1.04,om:1.14,cad:1.02,gros:1.12,cab:.88}};
/* ---------- tipos de pel: valen para a cabeza e para o corpo ---------- */
const ramPel=c=>{const k=mx(1,.90,ss(.6,.9,(c[0]+c[1]+c[2])/3)),b=c.map(v=>v*k);return[[b[0]*.36,b[1]*.24,b[2]*.27],[b[0]*.76,b[1]*.58,b[2]*.56],b,[mx(b[0],1,.42),mx(b[1],.97,.40),mx(b[2],.86,.36)]]};
const plano=a=>abs(a.lx)>abs(a.lz)*1.15?[a.Z,a.Y]:[a.X,a.Y];
const mes=(r1,r2,t)=>r1.map((q,i)=>[mx(q[0],r2[i][0],t),mx(q[1],r2[i][1],t),mx(q[2],r2[i][2],t)]);
/* cor2 = segunda cor da pel (ventre, raias, manchas) */
function tipoPel(T,pel,seg,A){const R=ramPel(pel),R2=ramPel(seg),osc=ramPel(pel.map(v=>v*.52)),OU=rampla([.98,.82,.42],{hs:18});
 return(a,esc=1,ventre=0)=>{const[px,py]=plano(a);a.sss=1;a.spec=.13;a.pw=16;a.sc=[1,.93,.82];a.tex+=(fbm(px*4+3,py*4)-.5)*.09;let r=R;
  if(T==='escamas'){const e=7.2*esc,U=px*e,V=py*e*1.25,f=floor(V),x=((U+(f%2)*.5)%1+1)%1-.5,y=V-f,d=sqrt(x*x*1.15+(y-.62)*(y-.62)*.72),h=noi(floor(U+(f%2)*.5)*3.7+.5,f*5.3+.5);a.nx+=x*.75;a.ny+=(.40-y)*.8;a.tex+=(h-.5)*.20-ss(.40,.56,d)*.34+ss(.35,.1,d)*.05;a.spec=.42;a.pw=22;a.sss=.35;r=mes(R,R2,cl(ventre+ss(.62,.8,fbm(px*1.3,py*1.3))*.55,0,1))}
  else if(T==='pelaxe'){const g=noi(px*30+noi(py*6,px*4)*3,py*7)-.5;a.nx+=g*.7;a.tex+=g*.24;a.sss=.2;a.spec=.05;const ra=ss(.12,-.10,abs(((py*1.5+fbm(px*1.6,py*1.2)*1.5)%1+1)%1-.5)-.10)*(1-ventre);r=mes(mes(R,osc,ra*.75),R2,ventre)}
  else if(T==='pedra'){const c=abs(fbm(px*1.9+5,py*1.9)-.5),c2=abs(fbm(px*3.8,py*3.8+4)-.5);a.nx+=(noi(px*8,py*8)-.5)*.55;a.ny+=(noi(px*8+9,py*8)-.5)*.55;a.tex+=(noi(px*16,py*16)-.5)*.16-ss(.022,.004,c)*.42-ss(.012,.002,c2)*.22;a.sss=0;a.spec=.06;const li=ss(.07,.03,abs(((px*.9+py*.25+fbm(px,py)*.5)%1+1)%1-.5));r=mes(R,osc,li*.55)}
  else if(T==='cortiza'){const u=px*6+fbm(px*2,py*1.1)*3.2,l=abs(u-floor(u)-.5)*2;a.nx+=(u-floor(u)-.5)*.9;a.tex+=(noi(px*20,py*5)-.5)*.2-ss(.45,.05,l)*.42;a.sss=0;a.spec=.03;r=mes(R,rampla([.36,.50,.22]),ss(.56,.72,fbm(px*1.7+3,py*1.7)+max(0,a.ny)*.16)*.9)}
  else if(T==='metal'){M.metal(a);a.tex*=.75;a.sss=0;a.spec=.75;const q=((py*1.55)%1+1)%1,w=min(q,1-q);a.tex-=ss(.045,.012,w)*.45;const f=((px*3.1)%1+1)%1-.5,g2=q-.16;if(f*f*.11+g2*g2*.42<.0016)a.tex+=.30;r=mes(R,rampla([.62,.34,.18]),ss(.60,.72,fbm(px*2.1,py*2.1+7))*.55)}
  else if(T==='estrelada'){const n=noi(px*15+9,py*15),m=ss(.80,.88,n);const v=ss(.030,.006,abs(fbm(px*1.5+2,py*1.5)-.5));a.luz=max(m*.95,v*.65);if(a.luz>.05)r=OU}
  else if(T==='vitiligo'){r=mes(R,ramPel([.95,.80,.69]),ss(.525,.55,fbm(px*1.25+8.5,py*1.25+3)))}
  else if(T==='manchada'){const n=noi(px*3.4+4,py*3.4),k=noi(px*8,py*8+2);r=mes(R,R2,ss(.60,.66,n+k*.10)*.9);a.spec=.36;a.pw=24}
  return r}}

/* materiais */
const M={
 pelo(a,p){const s=floor(a.u/10),u=a.u-s*10,fi=abs(((u*5.3+noi(s*2.3,a.v*1.6)*1.3)%1)-.5),on=noi(s,a.v*2.5)*.35,g=noi(u*7+s*3.1+on,a.v*.8+s*7)-.5,g2=noi(u*19+s*5.3+on*2,a.v*1.2)-.5,bo=abs(u-.5)*2;a.nx+=g*.55+g2*.22;a.ny+=g2*.12;a.tex=g*.20+g2*.13-ss(.16,.0,fi)*.15-ss(.70,1,bo)*.20-(1-ss(0,.30,a.v))*.13+a.v*a.v*.07+(noi(s*1.7,3)-.5)*.12;const br=ss(.20,.0,abs(a.v-.30-.05*sin(u*9+s)));a.tex+=br*.05;a.spec=(p.br??.20)*(1+br);a.pw=13;a.sc=p.luz;a.hatch=.35;a.fio=.9},
 tea(a,p){const[x,y]=plano(a),k=a.esc>.45?1:.4;a.tex+=(fbm(x*2.2,y*2.2)-.5)*.14+(noi(x*34,y*34)-.5)*.03+(sin(x*88)*sin(y*88))*.022*k;a.fio=1.25},
 /* cenefa bordada: s corre ao longo da banda, t cruza (0..1). Debuxa entrelazado con fío escuro */
 cenefa(a,s,t){const x=((s%1)+1)%1,w1=.5+.30*sin(x*2*PI),w2=.5-.30*sin(x*2*PI),d=min(abs(t-w1),abs(t-w2)),pt=(x-.25)*(x-.25)*6+(t-.5)*(t-.5),p2=(x-.75)*(x-.75)*6+(t-.5)*(t-.5),b=min(t,1-t);a.tex+=ss(.13,.05,d)*.12-ss(.05,.13,d)*ss(.24,.13,d)*.26+(min(pt,p2)<.012?.20:0)-ss(.13,.07,b)*ss(.02,.07,b)*.30;a.spec=.45;a.pw=22;a.sc=[1,.86,.5]},
 /* damasco: motivo floral repetido, só un chisco máis claro cá tea */
 damasco(a,u,v,k=.10){const fi=floor(v),x=abs((((u+(fi%2)*.5)%1)+1)%1-.5),y=v-fi-.5,r=sqrt(x*x*1.6+y*y),an=atan2(y,x),pe=.30*(.55+.45*cos(an*4)),f=r<pe&&r>pe*.35||r<.05||abs(x-.5)+abs(y)<.07;if(f){a.tex+=k;a.spec=max(a.spec,.14)}},
 /* gravado no metal: volutas escurecidas */
 voluta(a,u,v){const x=((u%1)+1)%1-.5,y=((v%1)+1)%1-.5,r=sqrt(x*x+y*y),an=atan2(y,x),e=abs(((r*4.6-an/(2*PI))%1+1)%1-.5);if(r<.40)a.tex-=ss(.16,.05,e)*.24},
 coiro(a,p){const[x,y]=plano(a),g=fbm(x*9,y*9)-.5,h=noi(x*26,y*26)-.5;a.nx+=g*.42;a.ny+=h*.24;const gr=abs(fbm(x*6+3,y*6)-.5);a.tex+=g*.22+h*.05-ss(.022,.0,gr)*.16;a.spec=.28;a.pw=15;a.sc=[1,.86,.68];a.fio=1.2},
 metal(a,p){const[x,y]=plano(a),g=fbm(x*2.6,y*2.6)-.5,h=noi(x*2,y*22)-.5;a.nx+=g*.12;const e=a.ny*.6+a.nx*-.35+a.nz*.25+g*.2;a.tex+=ss(.05,.42,e)*.26-ss(.17,0,abs(e))*.30+h*.05-ss(.985,1,sin((x*.8+y*1.3)*9+noi(x*3,y*3)*14))*.12;a.spec=.75;a.pw=30;a.hatch=.55;a.fio=1.5},
 ouro(a,p){M.metal(a,p);a.sc=[1,.86,.5];a.hatch=.35},
 madeira(a,p){const g=noi(a.u*7,a.v*26)-.5,l=noi(a.X*22,a.Y*4)-.5;a.tex+=g*.18+l*.16;a.spec=.10;a.pw=14;a.fio=1.2},
 oso(a,p){a.tex=sin(a.v*70)*.10+(noi(a.u*8,a.v*30)-.5)*.16;a.spec=.35;a.pw=20},
 xema(a,p){a.spec=1.2;a.pw=50;a.tex=.12+.25*max(0,-a.ny);a.hatch=0}
};
const OURO=()=>rampla([.80,.58,.20],{hs:18}),FERRO=()=>rampla([.60,.62,.66],{hs:250});
function cabezaH(A,lod,dcor,tocar){
 const EP=ESPECIES[A.especie]||ESPECIES.humano,BE=EP.besta;const ex=new Set(A.extras||[]),fo=FORMAS[A.forma]||FORMAS.oval,co=CORPOS[A.corpo]||CORPOS.medio,na=NARICES[A.nariz]||NARICES.recto,bo=BOCAS[A.boca]||BOCAS.neutra,fino=A.corpo==='delgado',o0=OLLOS[A.ollos]||OLLOS.amendoa,ko=A.silueta==='curva'?1.16:1.06,ol=Object.assign({},o0,{w:o0.w*mx(1,ko,.6),up:o0.up*ko,lo:o0.lo*ko}),ce=CELLAS[A.cellas]||CELLAS.rectas,idade=A.idade==='vella'?1:A.idade==='madura'?.45:0;
 const F=Object.assign({},fo,{jaw:fo.jaw*(fino?.93:A.corpo==='forte'?1.03:1),chin:fo.chin*(fino?.82:1)},{brow:A.corpo==='forte'?1:A.corpo==='delgado'?.05:.55,age:idade,nose:na,mouth:Object.assign({y:-.535},bo,fino?{ut:bo.ut+.006,lt:bo.lt+.006}:{})});if(idade===1)F.gaunt+=.35;const fem=A.silueta==='curva'&&!EP.besta;if(fem){F.suave=1;F.jaw*=.84;F.chin*=.70;F.chinY+=.015;F.brow=min(F.brow,.12);F.cheek*=1.02;F.gaunt*=.5;F.nose=Object.assign({},na,{w:na.w*.77,len:na.len-.025,out:na.out-.028});F.mouth.ut+=.007;F.mouth.lt+=.008;F.mouth.w*=.94}
 F.besta=BE;const f=BE?besta(F):cabeza(F),ps=[],pel=hex(A.pel),pr=ramPel(pel),TP=tipoPel(A.pelTipo||'lisa',pel,hex(A.pel2||A.pel),A),cp=hex(A.corPelo),crx=rampla(cp,{hs:20,lz:.20}),[ya,pi,ro]=Array.isArray(A.vira)&&!A._m?[A.vira[0],A.vira[1],0]:POSES[A.pose]||POSES.tres;
 const RH=rot(ya,pi,ro,[0,-.72,-.16]),RB=null;
 const pon=(m,mat,ramp,o)=>{const p=Object.assign({m,mat,ramp},o);ps.push(p);return p};
 const seg=n=>max(3,floor(n*sqrt(lod)));
 /* superficie da cabeza en (x,y) mirando de fronte */
 const sup=(x,y)=>{let z=1.3;for(let i=0;i<22;i++){const d=f(x,y,z);z-=d*.9;if(d<.001)break}return z};
 const nor=(x,y,z)=>{const e=.01;return norm([f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)])};
 /* --- coiro cabeludo --- */
 const nacemento=(x,y,z)=>{const X=abs(x);const fr=.575-.42*X*X-(idade===1&&A.barba!=='ningunha'?.0:0),la=mx(-.02,fr,ss(.02,.46,z)),h=mx(-.60,la,ss(-.36,-.10,z));return y-h};
 const pelado=A.pelo==='calvo'||!!BE,base=A.pelo==='rapado'?.62:.97;
 /* --- pel da cara --- */
 const ew=ol.w,ap=(x,y)=>{const t=(abs(x)-EX)/ew;if(t<-1||t>1)return 1;const yy=y-EY-ol.ti*t,k=1-t*t;const up=ol.up*pow(k,.72)*(1-.12*t),lo=-ol.lo*pow(k,.85)*(1+.18*t);return yy>up?yy-up:yy<lo?lo-yy:-min(up-yy,yy-lo)};
 const lab=[pel[0]*.84+.05,pel[1]*.58,pel[2]*.58],lr=ramPel(lab),pint=hex(A.cor2==='#d1a23a'?'#9a2a22':A.cor2);
 const my=F.mouth.y,kb=A.pelo==='rapado'?.80:.94,scr=rampla([cp[0]*kb+pel[0]*.06,cp[1]*kb+pel[1]*.06,cp[2]*kb+pel[2]*.06],{hs:20,lz:.12});
 const mestura=(r1,r2,t)=>r1.map((q,i)=>[mx(q[0],r2[i][0],t),mx(q[1],r2[i][1],t),mx(q[2],r2[i][2],t)]);
 const tatu=rampla([.10,.30,.32]);
 const barbaz=(x,y,z)=>{const X=abs(x);if(z<-.25||y>-.02)return 0;const alto=mx(-.30,-.04,ss(.34,.62,X));const bx=X/.21,by=(y-my)/.085;const boca=bx*bx+by*by;return ss(alto+.05,alto-.07,y)*ss(.75,1.25,boca)*(y>my+.04&&X<.05?.5:1)};
 const mPel=(a,p)=>{const x=a.u,y=a.v,X=abs(x),de=a.nz>-.2;a.hatch=.85;const Zc=a.Z,fr=Zc>.1;let R=TP(a,1,BE?ss(.10,-.25,y+.10*X)*ss(.0,.5,Zc)*(A.pelTipo==='pelaxe'?.95:.8):0);
  if(fr&&BE){const T=BE,yb=T.y-.10*T.alto-.10*max(0,Zc-.5)*T.curva+.05*X*X*8;if(Zc>.36)a.ink=ss(.020,.006,abs(y-yb))*.85;
   const d=ap(x,y);if(T.gato){a.ink=0;const n=y+.245,w=.085+n*.9;if(Zc>.6&&n<.040&&n>-.050&&X<w){R=ramPel([.50,.26,.26]);a.spec=.5;a.tex+=.08}const m=abs(y+.395+.055*sin(min(1,X/.20)*PI)*-1+X*.02);if(Zc>.45&&X<.26)a.ink=ss(.016,.005,m);if(X<.012&&y<-.28&&y>-.40)a.ink=.8}
   if(d>0&&d<.08)a.ink=max(a.ink,ss(.036,.006,d)*.94);const nx0=X-.085*T.ancho,ny0=T.gato?9:y-T.y-.09;if(Zc>.70+T.longo&&nx0*nx0*1.2+ny0*ny0<.0016)a.ink=.9;}
  else if(fr){ // rubor en nariz, meixelas
   const ru=(exp(-((X-.36)*(X-.36)*18+(y+.20)*(y+.20)*26))*.50+exp(-(X*X*70+(y+.27)*(y+.27)*60))*.42)*(A.pel>'#9'?1:.55)*(/lisa|vitiligo|estrelada/.test(A.pelTipo||'lisa')?1:.0);if(ru>.02)R=mestura(R,lr,ru*.72);
   // labios
   const sm=F.mouth.sl*x*x*5+(x>0?F.mouth.asym:0)*x*x*5,yy=y-my-sm,w=F.mouth.w*1.02,t=X/w;if(t<1){const k=1-t*t,arco=.052+F.mouth.ut*1.3,cup=arco*pow(k,.8)*(1-.22*exp(-X*X*900)),ba=-(.076+F.mouth.lt*1.5)*pow(k,.62);const q=min(cup-yy,yy-ba);if(q>-.008){const e=ss(-.008,.012,q);R=mestura(R,lr,e*(/metal|pedra|cortiza/.test(A.pelTipo)?.25:.80));if(yy<0){a.spec=.42;a.pw=26}a.sss=.7}const li=abs(yy-.002+.006*cos(X*22));a.ink=max(a.ink||0,ss(.010,.002,li)*.85*ss(1,.85,t))}else a.ink=0;
   // pálpebras: pestanas e pregue
   const d=ap(x,y),t2=(X-EX)/ew;a.ink=a.ink||0;
   if(d>0&&d<.08&&abs(t2)<1.25){const yy2=y-EY-ol.ti*t2;const cima=yy2>0;if(cima){a.ink=max(a.ink,ss((fem?.046:.030)+(fem?.024:.012)*t2,.012,d)*.96);const pr2=abs(d-.058-.008*t2);a.ink=max(a.ink,ss(.010,.001,pr2)*.30)}else a.ink=max(a.ink,ss(.016,.0,d)*.50*ss(-.7,.6,t2))}
   if(fem&&t2>.6&&t2<1.5){const yl=y-EY-ol.ti*t2-(t2-.8)*.16;a.ink=max(a.ink,ss(.020,.004,abs(yl))*ss(1.48,1.0,t2)*ss(.6,.8,t2))}else if(t2>.85&&t2<1.32){const yl=y-EY-ol.ti*t2-(t2-1)*.05;a.ink=max(a.ink,ss(.010,.001,abs(yl))*ss(1.32,.95,t2)*.8)}
   if(ex.has('pecas')){const n=noi(x*34+9,y*34),m=exp(-((X-.24)*(X-.24)*12+(y+.17)*(y+.17)*40));if(n>.72&&m>.2)a.tex-=ss(.72,.86,n)*m*.42}
   if(ex.has('pintura')){let b=0;for(let i=0;i<3;i++){const yl=-.13-i*.085-(X-.3)*.30;b=max(b,ss(.026,.016,abs(y-yl)+(noi(x*30,y*30)-.5)*.012)*ss(.13,.19,X)*ss(.56,.47,X))}const b2=ss(.030,.020,X)*ss(.17,.22,y)*ss(.62,.55,y);b=max(b,b2);if(b>0)R=mestura(R,rampla(pint),b*.86*(.8+.4*noi(x*18,y*50)))}
   if(ex.has('tatuaxe')&&x*(ya<=0?1:-1)>0){const u=X-.37,v=y+.02,r=sqrt(u*u+v*v),an=atan2(v,u);let b=ss(.012,.004,abs(r-.19-.02*sin(an*3)))*ss(.5,1.2,abs(an-1.4)+.3);const es=abs(((r*9+an/(2*PI)+4)%1)-.5);const u3=X-.44,v3=y+.30,r3=sqrt(u3*u3+v3*v3);b=max(b,(abs((((r3*13-atan2(v3,u3)/(2*PI))%1)+1)%1-.5)<.17&&r3<.135?1:0));if(b>0)R=mestura(R,tatu,b*.8)}
   if(ex.has('cicatriz')){const s=ya<=0?-1:1,xx=x*s,yl=(y-.36)/-.72;if(yl>0&&yl<1){const xc=.20+yl*.17+.012*sin(yl*19),q=abs(xx-xc),w=.013*sin(yl*PI)+.003;if(q<w*2.6&&ap(x,y)>.01){a.tex+=ss(w,w*.3,q)*.30-ss(w*.8,w*1.3,q)*ss(w*2.6,w*1.4,q)*.26;R=mestura(R,lr,.35)}}}
  }
  const q=[a.X,a.Y,a.Z];
  if(!pelado){const h=nacemento(q[0],q[1],q[2]),e=ss(-.03,.05,h+(noi(x*40,y*40)-.5)*.05);if(e>0){const gn=noi(q[0]*80,(q[1]+q[2])*30);R=mestura(R,scr,e*base*(.82+.3*gn));a.spec*=1-e*.6;a.tex+=(gn-.5)*.12*e;a.sss*=1-e}}
  if(A.barba!=='ningunha'&&!BE){const b=barbaz(q[0],q[1],q[2]);const so={tresdias:.55,bigote:.10,perilla:.16}[A.barba]??.6;if(b>0){const gn=noi(q[0]*95,q[1]*70);R=mestura(R,scr,b*so*ss(.12,.6,gn+.22));a.sss*=1-b*.5}}
  a.ramp=R};
 const mc=mallaCabeza(f,floor(170*lod),floor(140*lod));
 pon(mc,mPel,pr,{R:RH,disc:(x,y)=>ap(x,y)<0});
 /* --- ollos --- */
 const io=rampla(hex(A.corOllos)),br=rampla([.93,.90,.84]),mir=[-ya*.30,-pi*.4+.01];
 for(const s of[-1,1]){if(ex.has('parche')&&s===(ya<=0?-1:1))continue;const m=superf((u,v)=>{const la=(v-.5)*PI,lo=(u-.5)*PI*1.1;return[s*EX+.178*sin(lo)*cos(la),EY+.178*sin(la),.447+.178*cos(lo)*cos(la),(sin(lo)*cos(la)),sin(la)]},seg(22),seg(18));
  pon(m,(a,p)=>{const u=(a.u-mir[0]*.45)*.178,v=(a.v-mir[1])*.178,r=sqrt(u*u+v*v),q=[a.X,a.Y,a.Z];const R=.100;a.hatch=.25;a.spec=.0;let k=0;
   if(r<R){a.ramp=io;const an=atan2(v,u);a.tex=.10+(noi(an*7+20,r*30)-.5)*.34+ss(0,-.05,v)*.26-ss(R*.72,R,r)*.40;const pu=ol.fenda?(u*u/(.018*.018)+v*v/(.076*.076)<1):r<.052;if(pu)a.ink=.96}else{a.ramp=br;a.tex=.10;a.ink=ss(R*1.13,R,r)*.6}
   const d=-ap(q[0],q[1]),t=(abs(q[0])-EX)/ew,yy=q[1]-EY-ol.ti*t;if(yy>-ol.lo*.2){a.tex-=ss(.075,.0,d)*.50;a.ink=max(a.ink||0,ss(.010,.0,d)*.7)}a.tex-=ss(.6,1,abs(t))*.2;
   if(A.ollar==='luz'){a.ramp=io;a.luz=.85;a.ink=0;a.tex=.4}const lx=u+.034,ly=v-.036;if(lx*lx+ly*ly<.00042||(lx-.062)*(lx-.062)+(ly+.070)*(ly+.070)<.00009){a.ramp=[[1,1,1],[1,1,1],[1,1,1],[1,1,1]];a.ink=0;a.tex=1}},br,{R:RH,linha:0,senSombra:1})}
 /* --- cellas: peliños sobre o arco --- */
 if(!BE&&A.especie!=='automata'){const q=new Mechas(400);for(const s of[-1,1]){if(ex.has('parche')&&s===(ya<=0?-1:1))continue;for(let h=0;h<2;h++){const pts=[];for(let k=0;k<12;k++){const t=k/11,x=mx(.105,.500,t),y=.215+ce.a*sin(min(1,t*1.28)*PI*.62)+mx(ce.i,ce.o,ss(0,1,t))-h*ce.t*.30+h*t*ce.t*.2,z=sup(x,y),n=nor(x,y,z);pts.push([s*(x+n[0]*.010),y+n[1]*.010,z+n[2]*.010])}
   q.bota(pts,[s*.25,.1,1],ce.t*(h?.8:1),.030,s*3+h+20,v=>(v<.10?.62+v*3.8:v<.55?1:mx(1,.10,(v-.55)/.45)))}}
  const cc=cp.map((v,i)=>v*.62+pel[i]*.04);pon(q.m,M.pelo,rampla(cc,{hs:15}),{R:RH,luz:[.3,.25,.2],linha:.25,senSombra:1})}
 /* --- orellas --- */
 {const T={humana:[0,0,0,1],mediana:[.05,.10,.0,1.12],medioelfo:[.12,.26,-.06,1],elfa:[.26,.52,-.16,1],orca:[.34,.20,-.06,1.1],gnoma:[.14,.12,.0,1.42],trasno:[.62,.16,-.22,1.65],felina:null,ningunha:null}[A.orellas];if(T&&!(A.tocado==='carapucha'&&T[1]<.2&&T[0]<.2))for(const s of[-1,1]){const g=(u,v)=>{const an=u*2*PI,ro=v;let x=cos(an),y=sin(an);const hel=1-.16*max(0,-y);let X=.115*x*hel*T[3],Y=(.185*y-.02*ss(.3,-.6,y))*T[3];
    const pu=pow(max(0,y),2.2)*ss(-.9,.4,x+.35);const rad=ro;let px=X*rad,py=Y*rad;const pt=pow(rad,1.6)*pu;
    // borda enrolada, cuncha afundida
    const z0=.050*ss(.60,.84,rad)-.075*ss(1,.88,rad)*0-.055*ss(.66,.10,rad)+.030*exp(-pow((rad-.50)/.10,2))*ss(-.6,.6,y+.2)-.06*ss(.90,1,rad);
    const fl=.55; // apertura cara a fóra
    const lx=px+.05, ly=py+T[1]*pt, lz=z0;
    const ox=(lx+ .0)*fl+lz*.75+T[0]*pt, oz=-lx*.80+lz*.55+T[2]*pt;
    return[s*(.655*F.temple+.035+ox),-.055+ly+(T[1]>0?.0:0),-.10+oz,u*6,v]};
   const m=superf(g,seg(44),seg(16));pon(m,(a,p)=>{a.tex=-ss(.45,.05,a.v)*.22;const R=TP(a,1,0);a.un=1;a.ramp=/lisa|vitiligo|estrelada/.test(A.pelTipo||'lisa')?mestura(R,lr,.16+.12*ss(.7,1,a.v)):R},pr,{R:RH})
   // peche por detrás
   const m2=superf((u,v)=>{const p=g(u,1),c=[s*(.62*F.temple),-.06,-.14];return[mx(p[0],c[0],v),mx(p[1],c[1],v),mx(p[2],c[2],v)-.02*sin(v*PI),u,v]},seg(36),5);pon(m2,(a)=>{a.tex=-.1;a.ramp=TP(a,1,0)},pr,{R:RH})}
  if(A.orellas==='felina'&&!/carapucha|sombreiro|helmo|viquingo|chapeu/.test(A.tocado))for(const s of[-1,1])pon(superf((u,v)=>{const a=u*2*PI,ca=cos(a),sa=sin(a),w=.34*pow(1-v,.62),px=w*ca,pz=w*.42*sa-(sa>0?.10*sin(v*PI)*sa*(1-v):0);return[s*(.44+px*.86+v*.20),.60+v*.50-abs(px)*.30,-.02+pz-px*.35*1-v*.05,u,v]},seg(30),seg(14)),(a)=>{const dentro=a.lz>.25&&abs(a.u-.25)<.17;a.ramp=TP(a,1,0);if(dentro){a.ramp=mestura(lr,pr,.3);a.tex-=.12}},pr,{R:RH})}
 const ctx={A,ex,co,F,f,ps,pon,pr,pel,cp,crx,RH,ya,seg,lod,sup,nor,nacemento,my,M,OURO,FERRO,rampla,mestura,rng,vai,vaid,volta,idade,fo,TP,EP,BE,dcor};
 if(!A._cara)RFpelo(ctx);if(!A._ollo)RFbarba(ctx);RFextras(ctx);if(tocar)tocar(ctx);
 return{ps,RH,TP}}
return{cabezaH,ESPECIES,tipoPel,mes,plano,vai,vaid,volta,OURO,FERRO,FORMAS,OLLOS,CELLAS,NARICES,BOCAS,CORPOS,POSES,M,rot}
})();
