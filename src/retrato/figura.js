/* ---------- da ficha do personaxe á escultura ---------- */
const RF=(()=>{
const {sin,cos,sqrt,abs,min,max,exp,PI,floor,pow,atan2,cl,ss,mx,noi,fbm,hex,norm,cr,ell,cap,smin,smax,rng,cabeza,mallaCabeza,superf,Mechas}=RE,{rampla}=RR;
const FORMAS={oval:{jaw:.96,chin:.10,chinY:-.90,cheek:1,temple:1,gaunt:.15},redondo:{jaw:1.10,chin:.13,chinY:-.84,cheek:1.06,temple:1.03,gaunt:0},cadrado:{jaw:1.20,chin:.20,chinY:-.90,cheek:1.02,temple:1.02,gaunt:.25},longo:{jaw:.95,chin:.11,chinY:-1.02,cheek:.96,temple:.96,gaunt:.45},corazon:{jaw:.86,chin:.05,chinY:-.88,cheek:1.05,temple:1.05,gaunt:.1},anguloso:{jaw:1.06,chin:.12,chinY:-.95,cheek:1.10,temple:.98,gaunt:.85}};
const OLLOS={amendoa:{w:.118,up:.058,lo:.036,ti:.012},redondo:{w:.112,up:.070,lo:.046,ti:0},rasgado:{w:.126,up:.046,lo:.030,ti:.032},caido:{w:.118,up:.054,lo:.036,ti:-.022},entornado:{w:.120,up:.036,lo:.032,ti:.006},grande:{w:.128,up:.078,lo:.048,ti:.010},felino:{w:.128,up:.058,lo:.032,ti:.036,fenda:1}};
const CELLAS={finas:{t:.013,a:.040,i:0,o:-.006},rectas:{t:.021,a:.012,i:0,o:0},arco:{t:.018,a:.062,i:-.005,o:-.012},espesas:{t:.034,a:.026,i:0,o:-.005},fero:{t:.026,a:.022,i:-.050,o:.030},tristes:{t:.019,a:.022,i:.034,o:-.040}};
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
const EX=.265,EY=.02;
/* materiais */
const M={
 pelo(a,p){const u=a.u-floor(a.u/10)*10,s=floor(a.u/10),g=noi(u*9+s*3.1,a.v*2.4+s*7)-.5,g2=noi(u*22+s,a.v*3+s*2)-.5;a.nx+=g*.35;const bo=abs((a.u-floor(a.u/10)*10)-.5)*2;a.tex=g*.24+g2*.26-ss(.55,1,bo)*.13-(1-ss(0,.22,a.v))*.08;a.spec=p.br??.26;a.pw=11;a.sc=p.luz;a.hatch=.35;const t=p.ton?(noi(s*1.7,3)-.5):0;a.tex+=t*.20},
 tea(a,p){const g=noi(a.X*70/1.2,a.Y*70/1.2)-.5;a.tex=g*.05+(fbm(a.X*4,a.Y*4)-.5)*.10},
 coiro(a,p){const g=fbm(a.X*26,a.Y*26)-.5,h=noi(a.X*60,a.Y*60)-.5;a.nx+=g*.35;a.ny+=h*.25;a.tex=g*.16;a.spec=.28;a.pw=16;a.sc=[1,.86,.68]},
 metal(a,p){const g=fbm(a.X*7,a.Y*7)-.5,h=noi(a.X*3,a.Y*55)-.5;a.nx+=g*.10;const e=a.ny*.6+a.nx*-.35+a.nz*.25+g*.18;
  // reflexo: ceo claro, horizonte escuro, chan medio
  a.tex=ss(.05,.42,e)*.30-ss(.12,-.10,abs(e+.05)*-1+.0)*.0-ss(.16,0,abs(e-.0))*.34+h*.03;a.spec=.85;a.pw=34;a.hatch=.55},
 ouro(a,p){M.metal(a,p);a.sc=[1,.86,.5];a.hatch=.35},
 oso(a,p){a.tex=sin(a.v*70)*.10+(noi(a.u*8,a.v*30)-.5)*.16;a.spec=.35;a.pw=20},
 xema(a,p){a.spec=1.2;a.pw=50;a.tex=.12+.25*max(0,-a.ny);a.hatch=0}
};
const OURO=()=>rampla([.80,.58,.20],{hs:18}),FERRO=()=>rampla([.60,.62,.66],{hs:250});
function constrúe(A,lod){
 lod=lod||1;const ex=new Set(A.extras||[]),fo=FORMAS[A.forma]||FORMAS.oval,co=CORPOS[A.corpo]||CORPOS.medio,na=NARICES[A.nariz]||NARICES.recto,bo=BOCAS[A.boca]||BOCAS.neutra,fino=A.corpo==='delgado',o0=OLLOS[A.ollos]||OLLOS.amendoa,ko=fino?1.09:1,ol=Object.assign({},o0,{w:o0.w*mx(1,ko,.6),up:o0.up*ko,lo:o0.lo*ko}),ce=CELLAS[A.cellas]||CELLAS.rectas,idade=A.idade==='vella'?1:A.idade==='madura'?.45:0;
 const F=Object.assign({},fo,{jaw:fo.jaw*(fino?.93:A.corpo==='forte'?1.03:1),chin:fo.chin*(fino?.82:1)},{brow:A.corpo==='forte'?1:A.corpo==='delgado'?.05:.55,age:idade,nose:na,mouth:Object.assign({y:-.535},bo,fino?{ut:bo.ut+.006,lt:bo.lt+.006}:{})});if(idade===1)F.gaunt+=.35;
 const f=cabeza(F),ps=[],pel=hex(A.pel),pr=rampla(pel),cp=hex(A.corPelo),crx=rampla(cp,{hs:20,lz:.20}),[ya,pi,ro]=Array.isArray(A.vira)&&!A._m?[A.vira[0],A.vira[1],0]:POSES[A.pose]||POSES.tres;
 const RH=rot(ya,pi,ro,[0,-.72,-.16]),RB=rot(ya*.45,0,0,[0,-1.4,-.25]);
 const pon=(m,mat,ramp,o)=>{const p=Object.assign({m,mat,ramp},o);ps.push(p);return p};
 const seg=n=>max(3,floor(n*sqrt(lod)));
 /* superficie da cabeza en (x,y) mirando de fronte */
 const sup=(x,y)=>{let z=1.3;for(let i=0;i<22;i++){const d=f(x,y,z);z-=d*.9;if(d<.001)break}return z};
 const nor=(x,y,z)=>{const e=.01;return norm([f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)])};
 /* --- coiro cabeludo --- */
 const nacemento=(x,y,z)=>{const X=abs(x);const fr=.575-.42*X*X-(idade===1&&A.barba!=='ningunha'?.0:0),la=mx(-.02,fr,ss(.02,.46,z)),h=mx(-.60,la,ss(-.36,-.10,z));return y-h};
 const pelado=A.pelo==='calvo',base=A.pelo==='rapado'?.62:.97;
 /* --- pel da cara --- */
 const ew=ol.w,ap=(x,y)=>{const t=(abs(x)-EX)/ew;if(t<-1||t>1)return 1;const yy=y-EY-ol.ti*t,k=1-t*t;const up=ol.up*pow(k,.72)*(1-.12*t),lo=-ol.lo*pow(k,.85)*(1+.18*t);return yy>up?yy-up:yy<lo?lo-yy:-min(up-yy,yy-lo)};
 const lab=[pel[0]*.80+.05,pel[1]*.52,pel[2]*.52],lr=rampla(lab),pint=hex(A.cor2==='#d1a23a'?'#9a2a22':A.cor2);
 const my=F.mouth.y,kb=A.pelo==='rapado'?.80:.52,scr=rampla([cp[0]*kb+pel[0]*.06,cp[1]*kb+pel[1]*.06,cp[2]*kb+pel[2]*.06],{hs:20,lz:.12});
 const mestura=(r1,r2,t)=>r1.map((q,i)=>[mx(q[0],r2[i][0],t),mx(q[1],r2[i][1],t),mx(q[2],r2[i][2],t)]);
 const tatu=rampla([.10,.30,.32]);
 const barbaz=(x,y,z)=>{const X=abs(x);if(z<-.25||y>-.02)return 0;const alto=mx(-.30,-.04,ss(.34,.62,X));const bx=X/.21,by=(y-my)/.085;const boca=bx*bx+by*by;return ss(alto+.05,alto-.07,y)*ss(.75,1.25,boca)*(y>my+.04&&X<.05?.5:1)};
 const mPel=(a,p)=>{const x=a.u,y=a.v,X=abs(x),de=a.nz>-.2;a.sss=1;a.spec=.17;a.pw=16;a.sc=[1,.93,.82];a.hatch=.85;
  const g=fbm(x*9+3,y*9)-.5,po=noi(x*60,y*60)-.5;a.tex=g*.07+po*.025;let R=pr;const Zc=volta(RH,[a.X,a.Y,a.Z])[2],fr=Zc>.1;
  if(fr){ // rubor en nariz, meixelas
   const ru=(exp(-((X-.36)*(X-.36)*18+(y+.20)*(y+.20)*26))*.50+exp(-(X*X*70+(y+.27)*(y+.27)*60))*.42)*(A.pel>'#9'?1:.55);if(ru>.02)R=mestura(R,lr,ru*.55);
   // labios
   const sm=F.mouth.sl*x*x*5+(x>0?F.mouth.asym:0)*x*x*5,yy=y-my-sm,w=F.mouth.w*1.02,t=X/w;if(t<1){const k=1-t*t,arco=.052+F.mouth.ut*1.3,cup=arco*pow(k,.8)*(1-.22*exp(-X*X*900)),ba=-(.076+F.mouth.lt*1.5)*pow(k,.62);const q=min(cup-yy,yy-ba);if(q>-.008){const e=ss(-.008,.012,q);R=mestura(R,lr,e*.92);if(yy<0){a.spec=.42;a.pw=26}a.sss=.7}const li=abs(yy-.002+.006*cos(X*22));a.ink=max(a.ink||0,ss(.010,.002,li)*.85*ss(1,.85,t))}else a.ink=0;
   // pálpebras: pestanas e pregue
   const d=ap(x,y),t2=(X-EX)/ew;a.ink=a.ink||0;
   if(d>0&&d<.05&&abs(t2)<1.25){const yy2=y-EY-ol.ti*t2;const cima=yy2>0;if(cima){a.ink=max(a.ink,ss(.017+.009*t2,.004,d)*.94);const pr2=abs(d-.032-.006*t2);a.ink=max(a.ink,ss(.009,.001,pr2)*.38)}else a.ink=max(a.ink,ss(.010,.0,d)*.42*ss(-.7,.6,t2))}
   if(t2>.85&&t2<1.32){const yl=y-EY-ol.ti*t2-(t2-1)*.05;a.ink=max(a.ink,ss(.010,.001,abs(yl))*ss(1.32,.95,t2)*.8)}
   if(ex.has('pecas')){const n=noi(x*34+9,y*34),m=exp(-((X-.24)*(X-.24)*12+(y+.17)*(y+.17)*40));if(n>.72&&m>.2)a.tex-=ss(.72,.86,n)*m*.42}
   if(ex.has('pintura')){let b=0;for(let i=0;i<3;i++){const yl=-.13-i*.085-(X-.3)*.30;b=max(b,ss(.026,.016,abs(y-yl)+(noi(x*30,y*30)-.5)*.012)*ss(.13,.19,X)*ss(.56,.47,X))}const b2=ss(.030,.020,X)*ss(.17,.22,y)*ss(.62,.55,y);b=max(b,b2);if(b>0)R=mestura(R,rampla(pint),b*.86*(.8+.4*noi(x*18,y*50)))}
   if(ex.has('tatuaxe')&&x*(ya<=0?1:-1)>0){const u=X-.37,v=y+.02,r=sqrt(u*u+v*v),an=atan2(v,u);let b=ss(.012,.004,abs(r-.19-.02*sin(an*3)))*ss(.5,1.2,abs(an-1.4)+.3);const es=abs(((r*9+an/(2*PI)+4)%1)-.5);const u3=X-.44,v3=y+.30,r3=sqrt(u3*u3+v3*v3);b=max(b,(abs((((r3*13-atan2(v3,u3)/(2*PI))%1)+1)%1-.5)<.17&&r3<.135?1:0));if(b>0)R=mestura(R,tatu,b*.8)}
   if(ex.has('cicatriz')){const s=ya<=0?-1:1,xx=x*s,yl=(y-.36)/-.72;if(yl>0&&yl<1){const xc=.20+yl*.17+.012*sin(yl*19),q=abs(xx-xc),w=.013*sin(yl*PI)+.003;if(q<w*2.6&&ap(x,y)>.01){a.tex+=ss(w,w*.3,q)*.30-ss(w*.8,w*1.3,q)*ss(w*2.6,w*1.4,q)*.26;R=mestura(R,lr,.35)}}}
  }
  const q=volta(RH,[a.X,a.Y,a.Z]);
  if(!pelado){const h=nacemento(q[0],q[1],q[2]),e=ss(-.03,.05,h+(noi(x*40,y*40)-.5)*.05);if(e>0){const gn=noi(q[0]*80,(q[1]+q[2])*30);R=mestura(R,scr,e*base*(.82+.3*gn));a.spec*=1-e*.6;a.tex+=(gn-.5)*.12*e;a.sss*=1-e}}
  if(A.barba!=='ningunha'){const b=barbaz(q[0],q[1],q[2]);const so={tresdias:.55,bigote:.10,perilla:.16}[A.barba]??.6;if(b>0){const gn=noi(q[0]*95,q[1]*70);R=mestura(R,scr,b*so*ss(.12,.6,gn+.22));a.sss*=1-b*.5}}
  a.ramp=R};
 const mc=mallaCabeza(f,floor(170*lod),floor(140*lod));
 pon(mc,mPel,pr,{R:RH,disc:(x,y)=>ap(x,y)<0});
 /* --- ollos --- */
 const io=rampla(hex(A.corOllos)),br=rampla([.93,.90,.84]),mir=[-ya*.30,-pi*.4+.01];
 for(const s of[-1,1]){if(ex.has('parche')&&s===(ya<=0?-1:1))continue;const m=superf((u,v)=>{const la=(v-.5)*PI,lo=(u-.5)*PI*1.1;return[s*EX+.150*sin(lo)*cos(la),EY+.150*sin(la),.462+.150*cos(lo)*cos(la),(sin(lo)*cos(la)),sin(la)]},seg(22),seg(18));
  pon(m,(a,p)=>{const u=(a.u-mir[0]*.55)*.150,v=(a.v-mir[1])*.150,r=sqrt(u*u+v*v),q=volta(RH,[a.X,a.Y,a.Z]);const R=.060;a.hatch=.25;a.spec=.0;let k=0;
   if(r<R){a.ramp=io;const an=atan2(v,u);a.tex=.10+(noi(an*7+20,r*30)-.5)*.34+ss(0,-.05,v)*.26-ss(R*.72,R,r)*.40;const pu=ol.fenda?(u*u/(.011*.011)+v*v/(.048*.048)<1):r<.024;if(pu)a.ink=.96}else{a.ramp=br;a.tex=.10;a.ink=ss(R*1.13,R,r)*.6}
   const d=-ap(q[0],q[1]),t=(abs(q[0])-EX)/ew,yy=q[1]-EY-ol.ti*t;if(yy>-ol.lo*.2){a.tex-=ss(.040,.0,d)*.42;a.ink=max(a.ink||0,ss(.010,.0,d)*.7)}a.tex-=ss(.6,1,abs(t))*.2;
   const lx=u+.021,ly=v-.021;if(lx*lx+ly*ly<.000135){a.ramp=[[1,1,1],[1,1,1],[1,1,1],[1,1,1]];a.ink=0;a.tex=1}},br,{R:RH,liña:0,senSombra:1})}
 /* --- cellas: peliños sobre o arco --- */
 {const r=rng(5),q=new Mechas(1400),nc=floor(46*sqrt(lod));for(const s of[-1,1]){if(ex.has('parche')&&s===(ya<=0?-1:1))continue;for(let i=0;i<nc*2;i++){const t=(i/2+r()*.8)/nc,x=mx(.105,.435,t),env=ce.t*(t<.12?.6+t*3.3:t>.55?mx(1,.28,(t-.55)/.45):1),y0=.185+ce.a*sin(min(1,t*1.28)*PI*.62)+mx(ce.i,ce.o,ss(0,1,t))+(r()-.5)*env*1.7,pts=[];const len=.075+.03*r(),up=mx(.75,-.18,ss(0,.6,t));
   for(let k=0;k<4;k++){const h=k/3,X=x+h*len*.9,Y=y0+up*len*h*.55-(h*h)*.012,z=sup(X,Y);const n=nor(X,Y,z);pts.push([s*(X+n[0]*.012),Y+n[1]*.012,z+n[2]*.012])}
   q.bota(pts,[s*.25,.1,1],.0105+ce.t*.10,.006,i+s*200+400)}}
  const cc=cp.map((v,i)=>v*.62+pel[i]*.04);pon(q.m,M.pelo,rampla(cc,{hs:15}),{R:RH,luz:[.3,.25,.2],liña:.25,senSombra:1})}
 /* --- orellas --- */
 {const T={humana:[0,0,0,1],mediana:[.05,.10,.0,1.12],medioelfo:[.12,.26,-.06,1],elfa:[.26,.52,-.16,1],orca:[.34,.20,-.06,1.1],gnoma:[.14,.12,.0,1.42]}[A.orellas]||[0,0,0,1];
  for(const s of[-1,1]){const g=(u,v)=>{const an=u*2*PI,ro=v;let x=cos(an),y=sin(an);const hel=1-.16*max(0,-y);let X=.115*x*hel*T[3],Y=(.185*y-.02*ss(.3,-.6,y))*T[3];
    const pu=pow(max(0,y),2.2)*ss(-.9,.4,x+.35);const rad=ro;let px=X*rad,py=Y*rad;const pt=pow(rad,1.6)*pu;
    // borda enrolada, cuncha afundida
    const z0=.050*ss(.60,.84,rad)-.075*ss(1,.88,rad)*0-.055*ss(.66,.10,rad)+.030*exp(-pow((rad-.50)/.10,2))*ss(-.6,.6,y+.2)-.06*ss(.90,1,rad);
    const fl=.55; // apertura cara a fóra
    const lx=px+.05, ly=py+T[1]*pt, lz=z0;
    const ox=(lx+ .0)*fl+lz*.75+T[0]*pt, oz=-lx*.80+lz*.55+T[2]*pt;
    return[s*(.655*F.temple+.035+ox),-.055+ly+(T[1]>0?.0:0),-.10+oz,u*6,v]};
   const m=superf(g,seg(44),seg(16));pon(m,(a,p)=>{a.sss=1.3;a.spec=.14;a.pw=14;a.hatch=.8;a.un=1;a.tex=-ss(.45,.05,a.v)*.22;a.ramp=mestura(pr,lr,.20+.12*ss(.7,1,a.v))},pr,{R:RH})
   // peche por detrás
   const m2=superf((u,v)=>{const p=g(u,1),c=[s*(.62*F.temple),-.06,-.14];return[mx(p[0],c[0],v),mx(p[1],c[1],v),mx(p[2],c[2],v)-.02*sin(v*PI),u,v]},seg(36),5);pon(m2,(a)=>{a.sss=1;a.tex=-.1},pr,{R:RH})}}
 const ctx={A,ex,co,F,f,ps,pon,pr,pel,cp,crx,RH,RB,ya,seg,lod,sup,nor,nacemento,my,M,OURO,FERRO,rampla,mestura,rng,vai,vaid,volta,idade,fo};
 if(!A._cara)RFpelo(ctx);if(!A._ollo)RFbarba(ctx);if(!A._cara)RFcorpo(ctx);RFextras(ctx);
 return ps}
return{constrúe,FORMAS,OLLOS,CELLAS,NARICES,BOCAS,CORPOS,POSES,M,rot}
})();
