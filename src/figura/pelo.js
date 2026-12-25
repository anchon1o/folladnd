/* ---------- pelo: cada mecha nace no cranio e cae cunha pequena simulación ---------- */
function RFpelo(c){
 const {A,BE,dcor,pon,f,RH,ya,vai,vaid,volta,nacemento,rng,M,crx,lod,cp,rampla,co}=c,{sin,cos,sqrt,abs,min,max,PI,floor,pow,cl,ss,mx,norm,ell,Mechas,superf,noi}=RE,est=A.pelo;
 if(est==='calvo'||est==='rapado'||BE)return;
 const E={curto:{len:[.56,.74],vol:.095,w:.118,g:.20,cu:.012},raia:{len:[.62,.84],vol:.105,w:.170,g:.50,cu:.016},mono:{len:[1.2,1.5],vol:.035,w:.125,g:0,cu:0},cresta:{len:[.46,.78],vol:.02,w:.125,g:.04,cu:0},rizado:{n:120,len:[.62,.80],vol:.13,w:.135,g:.30,cu:.105},melena:{len:[1.25,1.50],vol:.105,w:.185,g:.85,cu:.030},longo:{len:[2.15,2.5],vol:.095,w:.190,g:1,cu:.022},ondas:{len:[2.0,2.4],vol:.130,w:.200,g:.9,cu:.075},trenzas:{len:[2.0,2.2],vol:.036,w:.125,g:.3,cu:0},atras:{len:[1.45,1.8],vol:.100,w:.175,g:.75,cu:.026}}[est]||null;if(!E)return;
 const r=rng(11+est.length*7),nu=E.cu>.04?22:E.len[1]>1.2?18:10,ns=lod<.6?max(7,floor(nu*.7)):nu,q=new Mechas(5200,lod<.6?6:9);
 const dcab=(p)=>{const h=volta(RH,p);let d=ell(h[0],h[1]-.30,h[2]+.16,.685,.665,.82);d=min(d,ell(h[0],h[1]+.20,h[2]-.06,.565,.68,.56));return d};
 const grad=(D,p)=>{const e=.02,d=D(p);return norm([D([p[0]+e,p[1],p[2]])-d,D([p[0],p[1]+e,p[2]])-d,D([p[0],p[1],p[2]+e])-d])};
 const cran=d=>{let t=1.4;for(let k=0;k<14;k++){const s=f(d[0]*t,.1+d[1]*t,-.12+d[2]*t);t-=s*.9;if(s<.002)break}return[d[0]*t,.1+d[1]*t,-.12+d[2]*t]};
 const tapa=p=>!!A._gorro&&(A._gorro==='carapucha'?(p[1]>.62||p[2]<.12):p[1]>(A._gorro==='pano'?.10:.30)-(p[2]<.2?.12:0));
 const roots=[],mete=(d,o={},mar=0)=>{const p=cran(norm(d));if(nacemento(p[0],p[1],p[2])<mar||tapa(p))return;roots.push(Object.assign({p,d:norm(d)},o))};
 const PA=est==='raia'?.30:est==='melena'?-.18:.02,GA=PI*(3-sqrt(5)),j=k=>(r()-.5)*k;
 if(est==='curto'){const C=norm([.10,.86,-.50]),S=norm(RE.cr(C,[0,0,1])),W=RE.cr(S,C);for(let k=5;k>=0;k--){const th=.10+k*.31,n=k?8+k*5:6;for(let i=0;i<n;i++){const a=(i+(k%2)*.5+j(.4))/n*2*PI,sx=S.map((v,q)=>v*cos(a)+W[q]*sin(a));mete(C.map((v,q)=>v*cos(th)+sx[q]*sin(th)),{v:.35+.65*(5-k)/5,dir:sx.map((v,q)=>v*cos(th)-C[q]*sin(th))})}}}
 else if(est==='rizado'){for(let i=0;i<E.n*1.75;i++){const y=1-(i+.5)/E.n*1.05,rr=sqrt(max(0,1-y*y)),an=i*GA;if(y<-1)break;mete([cos(an)*rr,y,sin(an)*rr],{v:.4+.6*r()})}}
 else if(est==='cresta'){for(let k=0;k<13;k++)for(const s of[-1,0,1]){const a=mx(1.02,-1.15,(k+(s?.5:0))/12.5);mete([s*.13,cos(a)*.98,sin(a)],{v:1,L:mx(.75,1.15,sin(min(1,(k+1)/11)*PI))*(s?.82:1)},-.02)}}
 else if(est==='atras'||est==='mono'){for(let k=4;k>=0;k--){const n=est==='mono'?13:12;for(let i=0;i<n;i++){const x=mx(-1.45,1.45,(i+.5+j(.3))/n),la=mx(.92,-.75,k/4.4);mete([sin(x),cos(x)*cos(la)*1.0,sin(la)*mx(1,.35,abs(sin(x)))],{v:.45+.55*k/4})}}}
 else{const F0=est==='trenzas'?2:3;for(let k=F0-1;k>=0;k--){const ph=est==='trenzas'?[.05,.75][k]:(A._gorro==='carapucha'?[.40,.85,1.30]:A._gorro?[.95,1.22,1.48]:[.045,.55,1.08])[k],n=est==='trenzas'?10:[15,10,9][k];for(const s of[-1,1])for(let i=0;i<n;i++){const la=mx(est==='trenzas'?.86:1.02,-1.38,(i+(k%2)*.5+j(.25))/(n-.5)),a=PA+s*ph,b=a+s*.3;mete([sin(a)*cos(la),cos(a)*cos(la),sin(la)],{s,v:A._gorro?.6:[1,.42,.12][k],dir:[(sin(b)-sin(a))*cos(la),(cos(b)-cos(a))*cos(la)+.02,-.06+(la<-.8?-.05:0)]},k?0:-.01)}}}
 const part=est==='raia'?.24:est==='longo'||est==='ondas'?.05:est==='melena'?-.14:0,B=[0,.98,-.66];
 const mecha=(o)=>{const p0=o.p;const n0=norm([p0[0],p0[1]-.15,p0[2]+.15]);let p=p0.slice(),dir;const L=mx(E.len[0],E.len[1],r())*(o.L||1),ds=L/(ns-1),vol=E.vol*(o.v||1)*(.8+.4*r()),fr=ss(.1,.5,p0[2]),lado=o.s||((p0[0]-part)>=0?1:-1);
  if(est==='curto')dir=[o.dir[0]+fr*.55,o.dir[1]+fr*.35,o.dir[2]-fr*.15];
  else if(o.dir&&est!=='trenzas')dir=est==='raia'?[o.dir[0],o.dir[1]+fr*.10,o.dir[2]-.10+fr*.05]:o.dir;
  else if(est==='mono')dir=[B[0]-p0[0],B[1]-p0[1],B[2]-p0[2]];
  else if(est==='trenzas')dir=[lado*.9,-.55,-.30];
  else if(est==='cresta')dir=[n0[0]*.6+(r()-.5)*.25,n0[1]+.45,n0[2]*.65+(r()-.5)*.2-.15];
  else if(est==='rizado')dir=[n0[0],n0[1]*.5+.1,n0[2]*.7];
  else if(est==='atras')dir=[p0[0]*.9,.35*fr,-1];
  else dir=[lado*.95,.10-abs(p0[0]-part)*.6,-.10-(1-fr)*.35+fr*.05];
  dir=norm(dir);let pw=vai(RH,p),dw=vaid(RH,dir);const nw=vaid(RH,n0);pw=[pw[0]+nw[0]*.012,pw[1]+nw[1]*.012,pw[2]+nw[2]*.012];
  const pts=[pw.slice()],ph=r()*6.28,fq=E.cu>.052?2.1+r()*.6:1.15+r()*.3,Bw=vai(RH,B);
  for(let i=1;i<ns;i++){const v=i/(ns-1);
   if(est==='mono'){const t=[Bw[0]-pw[0],Bw[1]-pw[1],Bw[2]-pw[2]],l=sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]);if(l<.14){break}dw=norm([dw[0]+t[0]/l*.7,dw[1]+t[1]/l*.7+.12,dw[2]+t[2]/l*.7])}
   else if(est==='trenzas'){const h=volta(RH,pw);const tg=vai(RH,[lado*.60,-.30,-.34]),t=[tg[0]-pw[0],tg[1]-pw[1],tg[2]-pw[2]],l=sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]);if(l<.09)break;dw=norm([dw[0]*.7+t[0]/l*.6,dw[1]*.7+t[1]/l*.6,dw[2]*.7+t[2]/l*.6])}
   else{const g=E.g*(E.len[1]>1?ss(0,.30,v)+.08:.6+v);const so=E.len[1]>1?.80:est==='raia'?mx(.97,.60,ss(.26,.75,v)):1-.10*E.g;dw=norm([dw[0]*so,dw[1]*.95-g*.42,dw[2]*so]);if(E.len[1]>1&&pw[1]<-.30&&pw[1]>-1.15){const ex0=vai(RH,[0,-.5,-.16]);dw=norm([dw[0]-(pw[0]-ex0[0])*.16,dw[1],dw[2]-(pw[2]-ex0[2])*.10])}}
   pw=[pw[0]+dw[0]*ds,pw[1]+dw[1]*ds,pw[2]+dw[2]*ds];
   const lv=vol*ss(0,.25,v)*(est==='cresta'?0:1)+.016;let d=dcab(pw);if(d<lv&&est!=='cresta'){const g=grad(dcab,pw);pw=[pw[0]+g[0]*(lv-d),pw[1]+g[1]*(lv-d),pw[2]+g[2]*(lv-d)];const k=dw[0]*g[0]+dw[1]*g[1]+dw[2]*g[2];if(k<0)dw=norm([dw[0]-g[0]*k,dw[1]-g[1]*k,dw[2]-g[2]*k])}
   if(E.len[1]>1.1&&est!=='mono'&&est!=='trenzas'){d=dcor(pw);if(d<.10+vol*.5){const g=grad(dcor,pw),m=.10+vol*.5-d;pw=[pw[0]+g[0]*m,pw[1]+g[1]*m,pw[2]+g[2]*m]}}
   // a cara queda libre
   {const h=volta(RH,pw);if(h[2]>.16&&h[1]<.60&&est!=='cresta'){const lim=mx(.0,E.len[1]>1?.515:.49,ss(.60,.22,h[1]));if(abs(h[0])<lim&&(est!=='curto'||h[1]<.34)&&est!=='rizado'||(est==='rizado'&&h[1]<.40&&abs(h[0])<.5)){const s=h[0]===0?lado:(h[0]>0?1:-1),nn=[s*mx(abs(h[0]),lim,.55),h[1]+(est==='curto'?.05:0),h[2]-.02];pw=vai(RH,nn)}}}
   const pp=pw.slice();if(E.cu){const a=v*L*6.28*fq+ph,am=E.cu*ss(.05,.35,v)*(E.cu>.052?1:1.2);const sx=norm([dw[2],0,-dw[0]]);pp[0]+=sx[0]*sin(a)*am;pp[2]+=sx[2]*sin(a)*am+cos(a)*am*.7;pp[1]+=cos(a)*am*.35;pp[0]+=.0}
   pts.push(pp)}
  if(pts.length<4)return;
  {const np=est==='rizado'?1:E.len[1]>1?3:1;for(let q=0;q<np;q++){let a=pts[0];for(let i=1;i<pts.length-1;i++){const b=pts[i],c=pts[i+1],m=[(a[0]+2*b[0]+c[0])/4,(a[1]+2*b[1]+c[1])/4,(a[2]+2*b[2]+c[2])/4];a=b;pts[i]=m}}}const seed=(r()*400|0)+1,rn=E.len[1]>1;
  const eixo=vai(RH,[0,.10,-.20]);q.bota(pts,(P)=>{const y=min(P[1],eixo[1]);return norm([P[0]-eixo[0],(P[1]-max(y,-.2))*1.0,P[2]-eixo[2]+(P[1]<-.6?.55:0)])},E.w*(.85+.35*r()),E.w*(est==='cresta'?.8:rn?.42:.50),seed,est==='mono'||est==='trenzas'?(v=>v<.22?mx(.08,1,sin(v/.22*PI/2)):mx(1,.42,v)):est==='cresta'?(v=>pow(1-v,.8)+.01):est==='rizado'?(v=>(v<.15?mx(.4,1,v/.15):1)*pow(max(0,1-pow(v,2.6)),.6)*.92+.02):(v=>(v<.20?mx(.35,1,sin(v/.2*PI/2)):1)*pow(max(0,1-pow(v,1.7)),.75)+.012))};
 for(const o of roots)mecha(o);
 /* mono: nobelo de mechas enroladas */
 if(est==='mono'){const C=vai(RH,[0,1.02,-.60]),K=16;for(let i=0;i<K;i++){const a0=r()*6.28,til=(r()-.5)*2.2,az=r()*6.28,R=.245+.03*r(),pts=[];for(let k=0;k<10;k++){const a=a0+k/9*2.6,x=cos(a),y=sin(a)*cos(til),z=sin(a)*sin(til);pts.push([C[0]+R*(x*cos(az)+z*sin(az)),C[1]+R*y*.92,C[2]+R*(z*cos(az)-x*sin(az))])}q.bota(pts,P=>norm([P[0]-C[0],P[1]-C[1],P[2]-C[2]]),.135,.10,(r()*400|0)+1,v=>.35+.65*sin(v*PI))}}
 /* trenzas: un cabo grosso con segmentos cruzados */
 if(est==='trenzas'){for(const s of[-1,1]){const a=vai(RH,[s*.62,-.26,-.34]),b=[s*.62+a[0]*.12,-2.05,.44],mid=[s*.70+a[0]*.1,-1.20,.02];const C0=t=>[0,1,2].map(i=>(1-t)*(1-t)*a[i]+2*t*(1-t)*mid[i]+t*t*b[i]);const C=t=>{let p=C0(t);for(let k=0;k<4;k++){const d=dcor(p),m=mx(-.5,.16,ss(0,.55,t));if(d<m){const g=grad(dcor,p);p=[p[0]+g[0]*(m-d),p[1]+g[1]*(m-d)*.4,p[2]+g[2]*(m-d)]}}return p};const K=11;
   for(let i=0;i<K;i++){const t0=i/K,t1=min(1,(i+1.9)/K),z=i%2?1:-1,W=.145*mx(1,.62,t0),pts=[];for(let k=0;k<7;k++){const h=k/6,t=mx(t0,t1,h),c0=C(t),x=z*mx(1,-.55,h)*W*.62;pts.push([c0[0]+x,c0[1]+.03*sin(h*PI),c0[2]+.055*sin(h*PI)+.02])}q.bota(pts,[0,.1,1],.118,.088,(r()*400|0)+1,v=>.35+.65*sin(v*PI))}
   for(let i=0;i<10;i++){const c0=C(.98),pts=[];for(let k=0;k<5;k++)pts.push([c0[0]+(i-4.5)*.012*(1+k*.35),c0[1]-k*.065,c0[2]+.03]);q.bota(pts,[0,0,1],.026,.014,i+9)}
   const c0=C(.95);pon(superf((u,v)=>{const an=u*2*PI;return[c0[0]+.078*cos(an),c0[1]+(v-.5)*.11,c0[2]+.02+.078*sin(an)+.0,u,v]},20,4),M.ouro,c.OURO())}}
 const l=cp.map(v=>min(1,v*1.0+.32));
 if(est!=='cresta'){const atr=est==='atras'||est==='mono',of=est==='rizado'?.09:.035;pon(superf((u,v)=>{const a=u*2*PI,t=v*2.45,d=[sin(t)*sin(a),cos(t),sin(t)*cos(a)],p=cran(d),h=nacemento(p[0],p[1],p[2]),k=of*ss(-.01,.13,h);return[p[0]+d[0]*k,p[1]+d[1]*k,p[2]+d[2]*k,u,v]},lod<.6?44:80,lod<.6?26:46),(a,p)=>{const x=a.X,y=a.Y-.1,z=a.Z+.12,R=sqrt(x*x+y*y+z*z),s=est==='curto'?Math.atan2(x-.08,z+.45)*9:atr?x/R*26:z/R*26,g=noi(s,R*3+3)-.5,g2=noi(s*3.1,7)-.5;a.nx+=g*.5;a.tex=g*.22+g2*.12-.16;a.spec=.16;a.pw=13;a.sc=p.luz;a.fio=.5},crx,{R:RH,luz:l,linha:.3,un:0,disc:(u,v)=>{const a=u*2*PI,t=v*2.45,d=[sin(t)*sin(a),cos(t),sin(t)*cos(a)],p=cran(d);return nacemento(p[0],p[1],p[2])<.006+(noi(a*14,3)-.5)*.022||tapa(p)}})}
 pon(q.m,M.pelo,crx,{luz:l,ton:1,linha:.5});
}
function RFbarba(c){const {A,pon,sup,nor,RH,rng,M,crx,lod,cp,my,F,vai,vaid}=c,{sin,cos,sqrt,abs,min,max,PI,floor,pow,cl,ss,mx,norm,Mechas,superf}=RE,est=A.barba;if(est==='ningunha'||est==='tresdias'||c.BE)return;
 const r=rng(3),longa={curta:.13,longa:.62,anana:.80,perilla:.20,bigote:.0}[est],q=new Mechas(5200,lod<.6?5:7),cho=F.chinY;
 const bota=(x,y,len,dx,dy,w,seed,ns=7,sep=.012,rec=0)=>{const pts=[];let X=x,Y=y,z=sup(abs(x),y);let p=[x,y,z],n=nor(x,y,z),d=norm([dx,dy,.12]);p=p.map((v,i)=>v+n[i]*sep);pts.push(p.slice());for(let k=1;k<ns;k++){const ds=len/(ns-1);d=norm([d[0]*.92-(rec?p[0]*.10:0),d[1]-.16,d[2]*.9+(p[1]<cho?-.02:.03)]);p=[p[0]+d[0]*ds,p[1]+d[1]*ds,p[2]+d[2]*ds];if(p[1]>cho+.02){const zz=sup(abs(p[0]),max(p[1],cho+.06))+sep+.02*k/ns;if(p[2]<zz&&zz<1&&zz>-.2)p[2]=mx(p[2],zz,.8)}pts.push(p.slice())}q.bota(pts,(P)=>norm([P[0]*.9,-.12,.75]),w,w*.55,seed,v=>(v<.25?mx(.4,1,sin(v/.25*PI/2)):1)*pow(max(0,1-pow(v,1.6)),.8)+.012)};
 if(est!=='bigote'){const N=floor((est==='perilla'?26:longa>.4?74:130)*mx(1,lod,.75));let k=0;for(let i=0;i<N*5&&k<N;i++){const x=(r()*2-1)*.60,X=abs(x),alto=est==='perilla'?-.60:mx(-.36,-.02,ss(.36,.58,X)),y=mx(cho+.03,alto,r());if(est==='perilla'&&X>.17)continue;const bx=X/.225,by=(y-my+.012)/.105;if(bx*bx+by*by<1)continue;if(y>my+.05&&X<.24)continue;const z=sup(X,y);if(z<.06)continue;k++;const v=ss(-.1,cho,y),l=longa*mx(.30,1,v)*(.75+.5*r())*(est==='perilla'?mx(1.35,.35,X/.17):mx(1.1,.75,X/.6))+.07;bota(x,y,l,x*.55,-1,(.078+.034*r())*(longa>.4?1.35:.72),(r()*400|0)+1,longa>.4?10:6,.012+.03*r()*(longa>.4?1.6:.35),longa>.4)}}
 // bigote
 {const N=9,L=est==='bigote'||est==='anana'?.34:.24;for(let i=0;i<N;i++)for(const s of[-1,1]){const t=r(),x=s*mx(.012,.115,t),y=mx(my+.085,my+.150,r())-.02*t;bota(x,y,L*(.65+.5*r()),s*1.05,-.32+(est==='bigote'?.12:0),.052+.018*r(),(r()*400|0)+1,7,.018+.016*r())}}
 const l=cp.map(v=>min(1,v+.30));pon(q.m,M.pelo,crx,{R:RH,luz:l,ton:1,linha:.4});
 if(est==='anana'){for(const[y,R,x0]of[[cho-.50,.135,0]]){const z=.50;pon(superf((u,v)=>{const an=u*2*PI,w=1+.10*sin(v*PI);return[x0+R*w*cos(an),y+(v-.5)*.13,z+R*.75*w*sin(an),u*10,v]},30,8),(a,p)=>{M.ouro(a,p);const b=((a.u%1)+1)%1;a.tex-=(abs(b-.5)<.12&&a.v>.25&&a.v<.75?.35:0)+(abs(a.v-.12)<.05||abs(a.v-.88)<.05?.2:0)},c.OURO(),{R:RH})}}
}
