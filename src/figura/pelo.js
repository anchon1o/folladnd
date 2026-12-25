/* ---------- pelo: cada mecha nace no cranio e cae cunha pequena simulación ---------- */
function RFpelo(c){
 const {A,BE,dcor,pon,f,RH,ya,vai,vaid,volta,nacemento,rng,M,crx,lod,cp,rampla,co}=c,{sin,cos,sqrt,abs,min,max,PI,floor,pow,cl,ss,mx,norm,ell,Mechas,superf,noi}=RE,est=A.pelo;
 if(est==='calvo'||est==='rapado'||BE)return;
 const E={curto:{n:150,len:[.34,.52],vol:.070,w:.088,st:.55,g:.22,cu:.010},raia:{n:140,len:[.56,.78],vol:.085,w:.112,st:.5,g:.55,cu:.012},mono:{n:190,len:[.9,1.15],vol:.030,w:.072,st:.2,g:0,cu:0},cresta:{n:90,len:[.42,.66],vol:.02,w:.078,st:.95,g:.05,cu:0},rizado:{n:210,len:[.46,.70],vol:.14,w:.070,st:.5,g:.22,cu:.070},melena:{n:150,len:[1.15,1.50],vol:.100,w:.135,st:.35,g:.85,cu:.022},longo:{n:150,len:[2.0,2.5],vol:.090,w:.135,st:.3,g:1,cu:.018},ondas:{n:150,len:[1.9,2.4],vol:.125,w:.140,st:.3,g:.9,cu:.070},trenzas:{n:190,len:[.95,1.2],vol:.032,w:.072,st:.2,g:.3,cu:0},atras:{n:150,len:[1.3,1.7],vol:.090,w:.125,st:.35,g:.75,cu:.020}}[est]||null;if(!E)return;
 const r=rng(11+est.length*7),N=floor(E.n*mx(1,lod,.6)),nu=E.len[1]>1.2?15:E.cu>.04?13:9,ns=lod<.6?max(6,floor(nu*.7)):nu,q=new Mechas(ns*N*1.3+2400|0);
 const dcab=(p)=>{const h=volta(RH,p);let d=ell(h[0],h[1]-.30,h[2]+.16,.685,.665,.82);d=min(d,ell(h[0],h[1]+.20,h[2]-.06,.565,.68,.56));return d};
 const grad=(D,p)=>{const e=.02,d=D(p);return norm([D([p[0]+e,p[1],p[2]])-d,D([p[0],p[1]+e,p[2]])-d,D([p[0],p[1],p[2]+e])-d])};
 const roots=[];const GA=PI*(3-sqrt(5));
 for(let i=0;roots.length<N&&i<N*6;i++){const y=1-(i%(N*2.4|0)+.5)/(N*2.4)*1.75,rr=sqrt(max(0,1-y*y)),an=i*GA+(r()-.5)*.25,d=[cos(an)*rr,y,sin(an)*rr];let t=1.4;for(let k=0;k<12;k++){const s=f(d[0]*t,.1+d[1]*t,-.12+d[2]*t);t-=s*.9;if(s<.002)break}
  const p=[d[0]*t,.1+d[1]*t,-.12+d[2]*t];const nl=nacemento(p[0],p[1],p[2]);if(nl<0||i>=(N*2.4|0))continue;if(A._gorro&&(A._gorro==='carapucha'?(p[1]>.40||p[2]<.12):p[1]>(A._gorro==='pano'?.10:.30)-(p[2]<.2?.12:0)))continue;if(est==='cresta'&&abs(p[0])>.17)continue;if(p[1]<-.2&&p[2]<-.3&&E.len[1]<.9&&r()<.5)continue;roots.push([p,nl])}
 const part=est==='raia'?.24:est==='longo'||est==='ondas'?.05:est==='melena'?-.14:0,B=[0,.98,-.66];
 const mecha=(p0,nl,extra)=>{const n0=norm([p0[0],p0[1]-.15,p0[2]+.15]);let p=p0.slice(),dir;const L=mx(E.len[0],E.len[1],r()),ds=L/(ns-1),vol=E.vol*(.45+.95*r()),fr=ss(.1,.5,p0[2]),lado=(p0[0]-part)>=0?1:-1;
  if(est==='curto')dir=[.55*(1-fr)*p0[0]+fr*(.62+p0[0]*.4),-.22+fr*.10,fr*.60-(1-fr)*.55];
  else if(est==='raia')dir=[lado*(p0[0]<part?-.0+1:1)*.95,.30-abs(p0[0]-part)*1.1,fr*.18-(1-fr)*.35];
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
   else if(est==='trenzas'){const h=volta(RH,pw);const tg=vai(RH,[lado*.62,-.42,-.10]),t=[tg[0]-pw[0],tg[1]-pw[1],tg[2]-pw[2]],l=sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]);if(l<.09)break;dw=norm([dw[0]*.7+t[0]/l*.6,dw[1]*.7+t[1]/l*.6,dw[2]*.7+t[2]/l*.6])}
   else{const g=E.g*(E.len[1]>1?ss(0,.30,v)+.08:.6+v);const so=E.len[1]>1?.80:est==='raia'?mx(.97,.62,ss(.30,.8,v)):1-.10*E.g;dw=norm([dw[0]*so,dw[1]*.95-g*.42,dw[2]*so]);if(E.len[1]>1&&pw[1]<-.30&&pw[1]>-1.15){const ex0=vai(RH,[0,-.5,-.16]);dw=norm([dw[0]-(pw[0]-ex0[0])*.16,dw[1],dw[2]-(pw[2]-ex0[2])*.10])}}
   pw=[pw[0]+dw[0]*ds,pw[1]+dw[1]*ds,pw[2]+dw[2]*ds];
   const lv=vol*ss(0,.25,v)*(est==='cresta'?0:1)+.016;let d=dcab(pw);if(d<lv&&est!=='cresta'){const g=grad(dcab,pw);pw=[pw[0]+g[0]*(lv-d),pw[1]+g[1]*(lv-d),pw[2]+g[2]*(lv-d)];const k=dw[0]*g[0]+dw[1]*g[1]+dw[2]*g[2];if(k<0)dw=norm([dw[0]-g[0]*k,dw[1]-g[1]*k,dw[2]-g[2]*k])}
   if(E.len[1]>1.1&&est!=='mono'&&est!=='trenzas'){d=dcor(pw);if(d<.10+vol*.5){const g=grad(dcor,pw),m=.10+vol*.5-d;pw=[pw[0]+g[0]*m,pw[1]+g[1]*m,pw[2]+g[2]*m]}}
   // a cara queda libre
   {const h=volta(RH,pw);if(h[2]>.16&&h[1]<.60&&est!=='cresta'){const lim=mx(.0,E.len[1]>1?.515:.49,ss(.60,.22,h[1]));if(abs(h[0])<lim&&(est!=='curto'||h[1]<.34)&&est!=='rizado'||(est==='rizado'&&h[1]<.40&&abs(h[0])<.5)){const s=h[0]===0?lado:(h[0]>0?1:-1),nn=[s*mx(abs(h[0]),lim,.55),h[1]+(est==='curto'?.05:0),h[2]-.02];pw=vai(RH,nn)}}}
   const pp=pw.slice();if(E.cu){const a=v*L*6.28*fq+ph,am=E.cu*ss(.05,.35,v)*(E.cu>.052?1:1.2);const sx=norm([dw[2],0,-dw[0]]);pp[0]+=sx[0]*sin(a)*am;pp[2]+=sx[2]*sin(a)*am+cos(a)*am*.7;pp[1]+=cos(a)*am*.35;pp[0]+=.0}
   pts.push(pp)}
  if(pts.length<4)return;const seed=(r()*400|0)+1;
  const eixo=vai(RH,[0,.10,-.20]);q.bota(pts,(P)=>{const y=min(P[1],eixo[1]);return norm([P[0]-eixo[0],(P[1]-max(y,-.2))*1.0,P[2]-eixo[2]+(P[1]<-.6?.55:0)])},E.w*(.65+.8*r())*(extra||1),E.w*(E.len[1]>1?.36:.46),seed,est==='mono'||est==='trenzas'?(v=>v<.1?.7+3*v:mx(1,.5,v)):(v=>(v<.15?mx(.6,1,v/.15):1)*Math.pow(max(0,1-v),.45)+.02))};
 for(const[p,nl]of roots)mecha(p,nl);
 /* mono: nobelo de mechas enroladas */
 if(est==='mono'){const C=vai(RH,[0,1.02,-.60]),K=floor(34*mx(1,lod,.5));for(let i=0;i<K;i++){const a0=r()*6.28,til=(r()-.5)*2.2,az=r()*6.28,R=.245+.03*r(),pts=[];for(let k=0;k<10;k++){const a=a0+k/9*2.6,x=cos(a),y=sin(a)*cos(til),z=sin(a)*sin(til);pts.push([C[0]+R*(x*cos(az)+z*sin(az)),C[1]+R*y*.92,C[2]+R*(z*cos(az)-x*sin(az))])}q.bota(pts,P=>norm([P[0]-C[0],P[1]-C[1],P[2]-C[2]]),.10,.05,(r()*400|0)+1,v=>.45+.55*sin(v*PI))}}
 /* trenzas: un cabo grosso con segmentos cruzados */
 if(est==='trenzas'){for(const s of[-1,1]){const a=vai(RH,[s*.62,-.40,-.10]),b=[s*.62+a[0]*.12,-2.05,.44],mid=[s*.66+a[0]*.1,-1.35,.30];const C0=t=>[0,1,2].map(i=>(1-t)*(1-t)*a[i]+2*t*(1-t)*mid[i]+t*t*b[i]);const C=t=>{let p=C0(t);for(let k=0;k<4;k++){const d=dcor(p);if(d<.16){const g=grad(dcor,p);p=[p[0]+g[0]*(.16-d),p[1]+g[1]*(.16-d),p[2]+g[2]*(.16-d)]}}return p};const K=11;
   for(let i=0;i<K;i++){const t0=i/K,t1=min(1,(i+1.9)/K),z=i%2?1:-1,W=.145*mx(1,.62,t0),pts=[];for(let k=0;k<7;k++){const h=k/6,t=mx(t0,t1,h),c0=C(t),x=z*mx(1,-.55,h)*W*.62;pts.push([c0[0]+x,c0[1]+.03*sin(h*PI),c0[2]+.055*sin(h*PI)+.02])}q.bota(pts,[0,.1,1],.105,.060,(r()*400|0)+1,v=>.35+.65*sin(v*PI))}
   for(let i=0;i<10;i++){const c0=C(.98),pts=[];for(let k=0;k<5;k++)pts.push([c0[0]+(i-4.5)*.012*(1+k*.35),c0[1]-k*.065,c0[2]+.03]);q.bota(pts,[0,0,1],.026,.014,i+9)}
   const c0=C(.95);pon(superf((u,v)=>{const an=u*2*PI;return[c0[0]+.078*cos(an),c0[1]+(v-.5)*.11,c0[2]+.02+.078*sin(an)+.0,u,v]},20,4),M.ouro,c.OURO())}}
 const l=cp.map(v=>min(1,v*1.0+.32));pon(q.m,M.pelo,crx,{luz:l,ton:1,linha:.5});
}
function RFbarba(c){const {A,pon,sup,nor,RH,rng,M,crx,lod,cp,my,F,vai,vaid}=c,{sin,cos,sqrt,abs,min,max,PI,floor,cl,ss,mx,norm,Mechas,superf}=RE,est=A.barba;if(est==='ningunha'||est==='tresdias'||c.BE)return;
 const r=rng(3),longa={curta:.13,longa:.62,anana:.80,perilla:.20,bigote:.0}[est],q=new Mechas(9000),cho=F.chinY;
 const bota=(x,y,len,dx,dy,w,seed,ns=7,sep=.012,rec=0)=>{const pts=[];let X=x,Y=y,z=sup(abs(x),y);let p=[x,y,z],n=nor(x,y,z),d=norm([dx,dy,.12]);p=p.map((v,i)=>v+n[i]*sep);pts.push(p.slice());for(let k=1;k<ns;k++){const ds=len/(ns-1);d=norm([d[0]*.92-(rec?p[0]*.10:0),d[1]-.16,d[2]*.9+(p[1]<cho?-.02:.03)]);p=[p[0]+d[0]*ds,p[1]+d[1]*ds,p[2]+d[2]*ds];if(p[1]>cho+.02){const zz=sup(abs(p[0]),max(p[1],cho+.06))+sep+.02*k/ns;if(p[2]<zz&&zz<1&&zz>-.2)p[2]=mx(p[2],zz,.8)}pts.push(p.slice())}q.bota(pts,(P)=>norm([P[0]*.9,-.12,.75]),w,w*.42,seed)};
 if(est!=='bigote'){const N=floor((est==='perilla'?60:longa>.4?170:300)*mx(1,lod,.6));let k=0;for(let i=0;i<N*5&&k<N;i++){const x=(r()*2-1)*.60,X=abs(x),alto=est==='perilla'?-.60:mx(-.36,-.02,ss(.36,.58,X)),y=mx(cho+.03,alto,r());if(est==='perilla'&&X>.17)continue;const bx=X/.225,by=(y-my+.012)/.105;if(bx*bx+by*by<1)continue;if(y>my+.05&&X<.24)continue;const z=sup(X,y);if(z<.06)continue;k++;const v=ss(-.1,cho,y),l=longa*mx(.30,1,v)*(.75+.5*r())*(est==='perilla'?mx(1.35,.35,X/.17):mx(1.1,.75,X/.6))+.07;bota(x,y,l,x*.55,-1,(.050+.026*r())*(longa>.4?1.30:.62),(r()*400|0)+1,longa>.4?10:6,.012+.03*r()*(longa>.4?1.6:.35),longa>.4)}}
 // bigote
 {const N=floor(20*mx(1,lod,.8)),L=est==='bigote'||est==='anana'?.34:.24;for(let i=0;i<N;i++)for(const s of[-1,1]){const t=r(),x=s*mx(.012,.115,t),y=mx(my+.085,my+.150,r())-.02*t;bota(x,y,L*(.65+.5*r()),s*1.05,-.32+(est==='bigote'?.12:0),.034+.016*r(),(r()*400|0)+1,6,.018+.016*r())}}
 const l=cp.map(v=>min(1,v+.30));pon(q.m,M.pelo,crx,{R:RH,luz:l,ton:1,linha:.4});
 if(est==='anana'){for(const[y,R,x0]of[[cho-.50,.135,0]]){const z=.50;pon(superf((u,v)=>{const an=u*2*PI,w=1+.10*sin(v*PI);return[x0+R*w*cos(an),y+(v-.5)*.13,z+R*.75*w*sin(an),u*10,v]},30,8),(a,p)=>{M.ouro(a,p);const b=((a.u%1)+1)%1;a.tex-=(abs(b-.5)<.12&&a.v>.25&&a.v<.75?.35:0)+(abs(a.v-.12)<.05||abs(a.v-.88)<.05?.2:0)},c.OURO(),{R:RH})}}
}
