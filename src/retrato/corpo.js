/* ---------- pescozo, ombreiros e roupa ---------- */
function RFcorpo(c){
 const {A,ex,co,pon,pr,pel,RH,RB,ya,seg,lod,M,rampla,rng,vai,mestura}=c,{sin,cos,sqrt,abs,min,max,exp,PI,floor,pow,cl,ss,mx,noi,fbm,hex,norm,superf,Mechas}=RE;
 const sw=co.sw,nw=co.nw,OU=c.OURO(),FE=c.FERRO(),c1=hex(A.corRoupa),c2=hex(A.cor2),r1=rampla(c1,{hs:330}),r2=rampla(c2,{hs:330}),r1c=rampla(c1.map(v=>v*.72+.10));
 const T=[0,.14,.27,.40,.54,.72,1],Y=[-.55,-.94,-1.18,-1.34,-1.55,-1.97,-3.1],W=[nw+.02,nw,nw+.09,nw+.36,sw-.12,sw,sw+.02],D=[nw+.02,nw+.01,nw+.06,.46,.55,.62,.64],Z=[-.12,-.17,-.24,-.30,-.32,-.30,-.24];
 const cat=(K,v)=>{v=cl(v,0,1);let i=0;while(i<T.length-2&&v>T[i+1])i++;const t=(v-T[i])/(T[i+1]-T[i]),p0=K[max(0,i-1)],p1=K[i],p2=K[i+1],p3=K[min(K.length-1,i+2)],m1=(p2-p0)*.5*(i?1:.6),m2=(p3-p1)*.5,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*p1+(t3-2*t2+t)*m1+(-2*t3+3*t2)*p2+(t3-t2)*m2};
 /* punto do torso: u∈[0,1] (.25 = diante), v de pescozo a peito, off = grosor */
 const tor=(u,v,off)=>{const a=u*2*PI,ca=cos(a),sa=sin(a),w=cat(W,v)+off,d=cat(D,v)+off,fr=max(0,sa),e=pow(abs(ca),.92)*(ca<0?-1:1);const pe=ss(.45,.8,v)*fr*.10*(1-.5*exp(-ca*ca*30));return[w*e,cat(Y,v)-.16*fr*ss(.12,.45,v)*ss(1.05,.6,v)+off*.35*ss(.55,.25,v),cat(Z,v)+d*sa+pe]};
 const corpo=o=>Object.assign({R:RB},o);
 /* pescozo: nace na cabeza (xirada) e chega ao corpo */
 pon(superf((u,v)=>{const p=tor(u,v,0),a=u*2*PI,ca=cos(a),sa=sin(a);const te=sa>.1?exp(-pow((abs(ca)-mx(.80,.16,ss(.05,.27,v)))/.13,2))*.035*ss(0,.08,v)*ss(.34,.24,v):0;const nz=sa>.8?exp(-pow(ca/.10,2))*.030*exp(-pow((v-.10)/.03,2)):0;const cl2=sa>0?exp(-pow((v-.335-.045*abs(ca))/.022,2))*.035*ss(.10,.3,abs(ca)):0;
   const q=[p[0]*(1+te*.5),p[1],p[2]+te+nz+cl2];const w=ss(.20,.0,v);const h=vai(RH,[q[0],q[1],q[2]]);const bi=RB.p,cy=cos(ya*.45),sy=sin(ya*.45);const X=q[0]-bi[0],ZZ=q[2]-bi[2];const b=[cy*X+sy*ZZ+bi[0],q[1],-sy*X+cy*ZZ+bi[2]];return[mx(b[0],h[0],w),mx(b[1],h[1],w),mx(b[2],h[2],w),u,v]},seg(80),seg(70)),
  (a)=>{a.sss=1;a.spec=.13;a.pw=15;a.hatch=.85;a.tex=(fbm(a.X*8,a.Y*8)-.5)*.07},pr);
 /* roupa xenérica: escote v0(ángulo) */
 const pano=(o)=>superf((u,v)=>{const a=u*2*PI,ca=cos(a),sa=sin(a),v0=o.v0(ca,sa),vv=mx(v0,o.v1||1,v);let of=o.off;if(o.dob)of+=o.dob(u,vv,ca,sa)*ss(0,.10,v);const p=tor(u,vv,of);if(o.extra)o.extra(p,u,vv,ca,sa);return[p[0],p[1],p[2],o.uv?u*o.uv[0]:u,o.uv?vv*o.uv[1]:vv]},o.nu||seg(150),o.nv||seg(70));
 const beira=(v0,off,R,mat,ramp,o={})=>pon(superf((u,v)=>{const a=u*2*PI,ca=cos(a),sa=sin(a),b=v*2*PI,p=tor(u,v0(ca,sa),off),q=tor(u,v0(ca,sa)-.02,off);const n=norm([ca,.35,sa]),t=norm([p[0]-q[0],p[1]-q[1],p[2]-q[2]]);const rr=o.corda?R*(1+.22*sin(u*340+b*2)):R;return[p[0]+(n[0]*cos(b)-t[0]*sin(b))*rr,p[1]+(n[1]*cos(b)-t[1]*sin(b))*rr,p[2]+(n[2]*cos(b)-t[2]*sin(b))*rr,u*60,v]},seg(o.corda?300:130),8),mat,ramp,corpo());
 const pregas=(amp,fr,s)=>(u,v,ca,sa)=>amp*(sin(u*fr+fbm(u*9+s,v*5)*7)*.5+(fbm(u*14+s,v*4)-.5)*1.4)*ss(.30,.55,v);
 const perla=(p,R,mat,ramp)=>pon(superf((u,v)=>{const la=(v-.5)*PI,lo=u*2*PI;return[p[0]+R*cos(la)*cos(lo),p[1]+R*sin(la),p[2]+R*cos(la)*sin(lo),u,v]},lod<.6?7:12,lod<.6?5:8),mat,ramp,corpo({liña:.6}));
 const med=(ca)=>exp(-ca*ca*9), est=A.roupa;
 if(est==='camisa'){
  const v0=(ca,sa)=>.285+(sa>0?.20*exp(-ca*ca*22):-.02);
  pon(pano({v0,off:.045,dob:pregas(.040,30,3)}),M.tea,r1,corpo());
  // colo aberto con caída
  for(const s of[-1,1])pon(superf((u,v)=>{const a=PI/2+s*mx(.10,1.9,u),uu=a/(2*PI),ca=cos(a),sa=sin(a),b=tor(uu,v0(ca,sa)-.012,.055),alto=.17*sin(min(1,u*1.25+.22)*PI*.62)+.05;const an=v*PI*1.05,k=norm([ca,0,sa]);const h=sin(an)*alto*.62,ou=(1-cos(an))*alto*.60+.012;return[b[0]+k[0]*ou,b[1]+h-(v>.5?(v-.5)*alto*.9:0),b[2]+k[2]*ou,u,v]},seg(50),seg(20)),M.tea,rampla(c1.map(v=>min(1,v*1.05+.03)),{hs:330}),corpo({}));
  // cordóns cruzados
  for(let i=0;i<4;i++)for(const s of[-1,1]){const y0=.405+i*.032,w=.085*(1-i*.2);pon(superf((u,v)=>{const x=s*mx(-w,w,u),uu=.25-x/(2*PI*.8),p=tor(uu,y0+.030*u,.075+.02*sin(u*PI)),b=v*2*PI;return[x,p[1]+.010*cos(b),p[2]+.010*sin(b)+.012,u,v]},8,6),M.coiro,rampla(c2.map(v=>v*.7)),corpo())}
  beira(ca=>.53,.05,.0001,M.tea,r1);
 }else if(est==='coiro'){
  const v0=(ca,sa)=>.27+(sa>0?.10*exp(-ca*ca*14):0);
  pon(pano({v0:(ca,sa)=>v0(ca,sa)-.02,off:.035,dob:pregas(.02,30,2)}),M.tea,rampla([.80,.74,.62]),corpo());
  const v1=(ca,sa)=>.345+(sa>0?.13*exp(-ca*ca*12):0);
  pon(pano({v0:v1,off:.085,dob:(u,v,ca,sa)=>{const p=(u*26+v*13)%1,q=(u*26-v*13+20)%1;return .018*(min(abs(p-.5),abs(q-.5))*4-.6)*ss(.42,.5,v)}}),(a,p)=>{M.coiro(a,p);a.tex*=.5;const P=(a.u*26+a.v*13)%1,Q=(a.u*26-a.v*13+20)%1,d=.5-max(abs(P-.5),abs(Q-.5));a.tex-=ss(.075,.0,d)*.42*ss(.42,.5,a.v)},r1,corpo());
  beira(v1,.095,.026,M.coiro,r1c);
  for(const s of[-1,1])for(let k=2;k>=0;k--)pon(superf((u,v)=>{const la=mx(.05,1.25,v)+k*.0,lo=mx(-1.7,1.9,u),R=.40+k*.035,y=cos(la)*R*.78,rr=sin(la)*R;return[s*(sw-.20+k*.065+rr*cos(lo)*.92),-1.66-k*.155+y*.62-rr*max(0,cos(lo))*.42,-.30+rr*sin(lo)*1.12,u,v]},seg(34),seg(16)),(a,p)=>{M.coiro(a,p);a.tex-=ss(.86,.90,a.v)*.18*(a.v<.95?1:0);const t=abs(((a.u*26)%1)-.5);if(abs(a.v-.88)<.022&&t<.26)a.tex+=.42},r1c,corpo());
  // correa en bandoleira con fibela
  pon(superf((u,v)=>{const x=mx(-(sw-.26),.95,u),vv=mx(.46,1,u*.9),uu=.25-Math.asin(cl(x/(sw+.05),-1,1))/(2*PI),p=tor(uu,vv,.135);return[p[0]+(v-.5)*.13,p[1]+(v-.5)*.13,p[2]+.012*sin(v*PI),u*40,v]},seg(60),6),(a,p)=>{M.coiro(a,p);if((abs(a.v-.14)<.05||abs(a.v-.86)<.05)&&((a.u%1)<.55))a.tex+=.35},r2,corpo());
  {const p=tor(.25+.045,.62,.17);for(const[dx,dy,w,h]of[[0,.085,.10,.022],[0,-.085,.10,.022],[-.09,0,.022,.09],[.09,0,.022,.09]])pon(superf((u,v)=>{const la=(v-.5)*PI,lo=u*2*PI,sg=x=>pow(abs(x),.45)*(x<0?-1:1);const X=dx+w*sg(cos(la))*sg(cos(lo)),Y=dy+h*sg(sin(la));const q=.75;return[p[0]+X*cos(-q)-Y*sin(-q),p[1]+X*sin(-q)+Y*cos(-q),p[2]+.03+.022*sg(cos(la))*sg(sin(lo)),u,v]},12,8),M.ouro,OU,corpo())}
 }else if(est==='placas'){
  const v1=(ca,sa)=>.40+(sa>0?.02*exp(-ca*ca*8):0);
  pon(pano({v0:v1,off:.10,dob:(u,v,ca,sa)=>sa>0?.075*exp(-ca*ca*26)+.02*exp(-pow((v-.60-.10*abs(ca))/.018,2)):0}),(a,p)=>{M.metal(a,p);const ca=cos(a.u*2*PI);a.tex-=exp(-pow((a.v-.635-.10*abs(ca))/.012,2))*.25},FE,corpo());
  // gorxal en tres aneis
  for(let k=0;k<3;k++){const b=.27+k*.055;pon(superf((u,v)=>{const p=tor(u,b+.060*v,.055+k*.030+.030*(1-v)*(k===0?1.6:.5)),a=u*2*PI;return[p[0],p[1]+(k===0?.07*(1-v):0),p[2],u,v]},seg(90),6),M.metal,FE,corpo());beira(()=>b,.055+k*.030+(k===0?.05:.02),.017,k===0?M.ouro:M.metal,k===0?OU:FE)}
  for(const s of[-1,1]){for(let k=3;k>=0;k--){const g=(u,v)=>{const la=mx(k===0?.02:.62,1.30,v),lo=mx(-1.75,1.95,u),R=.475+k*.020,rr=sin(la)*R,y=cos(la)*R;return[s*(sw-.20+k*.060+rr*cos(lo)*.90),-1.70-k*.135+y*.78-rr*max(0,cos(lo))*.34,-.29+rr*sin(lo)*1.10,u,v]};pon(superf(g,seg(40),seg(18)),(a,p)=>{M.metal(a,p);if(k===0){const e=abs(((a.u*3.0)%1)-.5);a.tex-=ss(.03,0,e)*.18*ss(.2,.4,a.v)}},FE,corpo());
    pon(superf((u,v)=>{const p=g(u,1),q=g(u,.93),b=v*2*PI,t=norm([p[0]-q[0],p[1]-q[1],p[2]-q[2]]),n=norm([p[0]-s*(sw-.2),p[1]+1.9,p[2]+.29]);return[p[0]+(n[0]*cos(b)+t[0]*sin(b))*.020,p[1]+(n[1]*cos(b)+t[1]*sin(b))*.020,p[2]+(n[2]*cos(b)+t[2]*sin(b))*.020,u,v]},seg(40),7),k===0?M.ouro:M.metal,k===0?OU:FE,corpo());
    if(lod>.6||k===0)for(let i=0;i<5;i++){const p=g(.18+i*.16,.86);perla([p[0]+s*.01,p[1],p[2]+.012],.021,M.ouro,OU)}}}
  // emblema: sol gravado no peito
  {const p=tor(.25,.70,.20);pon(superf((u,v)=>{const a=u*2*PI,R=v*(.15+.055*pow(abs(cos(a*4)),3));return[p[0]+R*cos(a),p[1]+R*sin(a),p[2]+.035*(1-v*v)+.012*cos(v*14),u,v]},seg(80),seg(12)),M.ouro,OU,corpo())}
 }else if(est==='malla'){
  const aneis=(a,p)=>{const U=a.u*150,Vv=a.v*62,fi=floor(Vv),x=((U+(fi%2)*.5)%1+1)%1-.5,y=Vv-fi-.5,r=sqrt(x*x+y*y*1.1);M.metal(a,p);a.nx+=x*1.1;a.ny-=y*1.1;a.tex=a.tex*.35+(ss(.20,.34,r)*ss(.56,.44,r)*.30)-ss(.22,.06,r)*.42-ss(.46,.62,r)*.30;a.hatch=.15;a.spec=.35},FM=rampla([.52,.55,.60],{hs:250});
  pon(pano({v0:()=>.40,off:.075,dob:pregas(.022,22,4)}),aneis,FM,corpo());
  // cofia caída arredor do pescozo
  pon(superf((u,v)=>{const a=u*2*PI,sa=sin(a),ca=cos(a),p=tor(u,mx(.13,.47+.05*max(0,sa),v),.055+.12*sin(v*PI*.9)+.020*sin(u*44+v*6)*sin(v*PI));return[p[0],p[1]+.05*(1-v),p[2],u*.62,v*.42]},seg(110),seg(34)),aneis,FM,corpo());
  pon(superf((u,v)=>{const x=mx(-.60,.60,u)*(1+.10*v),vv=mx(.485,1,v),uu=.25-Math.asin(cl(x/(sw+.02),-1,1))/(2*PI),p=tor(uu,vv,.115+.018*sin(u*17+v*5)*v);return[p[0],p[1],p[2]+.01,u,v]},seg(60),seg(36)),(a,p)=>{M.tea(a,p);const X=(a.u-.5)*2,Yy=(a.v-.42)*2.1;const bo=max(ss(.90,.93,abs(X)),0)*(abs(X)<.985?1:0);
    // emblema: lis
    const d=(x,y)=>{const p1=abs(x)-.13*(1-pow(abs(y-.05)/.46,1.8));const lx=abs(x)-.20,ly=y-.02;const p2=abs(sqrt(lx*lx*1.3+ly*ly)-.15)-.045*(1-.3*ly);const p3=max(abs(y+.16)-.035,abs(x)-.25);return min(p1<0&&abs(y-.05)<.46?p1:9,p2<0&&(ly>-.05||abs(x)>.18)?p2:9,p3)};const e=d(X,-Yy);const k=max(bo,e<0?1:0);if(k>0){a.ramp=mestura(r1,OU,.92*k);a.tex+=.05}},r1,corpo());
  beira(ca=>.47,.13,.022,M.ouro,OU);
 }else if(est==='tunica'){
  const v0=(ca,sa)=>.255+(sa>0?.24*exp(-ca*ca*16):-.03);
  pon(pano({v0:(ca,sa)=>.26+(sa>0?.13*exp(-ca*ca*24):0),v1:.56,off:.030}),M.tea,r2,corpo());
  pon(pano({v0,off:.075,dob:(u,v,ca,sa)=>(.034+.045*sin(u*40+fbm(u*8,v*3)*5)+.05*(fbm(u*12,v*3)-.5))*ss(.46,.66,v)}),M.tea,r1,corpo());
  // banda bordada
  pon(superf((u,v)=>{const a=u*2*PI,ca=cos(a),sa=sin(a),p=tor(u,v0(ca,sa)+mx(-.012,.085,v)*(1+.35*max(0,sa)*exp(-ca*ca*9)),.092+.014*sin(v*PI));return[p[0],p[1],p[2],u*34,v]},seg(170),seg(14)),(a,p)=>{M.tea(a,p);const x=((a.u%1)+1)%1-.5,y=a.v-.5;const r=abs(x)*1.1+abs(y)*1.35;const on=(abs(r-.40)<.055||r<.15)||abs(y)>.40;const on2=(abs(abs(x)-.5)<.07&&abs(y)<.12);if(on||on2){a.ramp=OU;a.tex+=.12;a.spec=.5;a.pw=18;a.sc=[1,.86,.5]}else a.tex-=.14},r2,corpo());
  beira((ca,sa)=>v0(ca,sa)-.012,.098,.019,M.ouro,OU,{corda:1});
  // colo alto por detrás
  pon(superf((u,v)=>{const a=mx(-.25,1.25,u)*PI+PI,uu=a/(2*PI),ca=cos(a),sa=sin(a),p=tor(uu,.27,.055),k=sin(u*PI);return[p[0]*(1+.42*v*k)+ca*.04,p[1]+v*(.50*pow(k,.6))+.01,p[2]+sa*.16*v*k,u,v]},seg(60),seg(16)),(a,p)=>{M.tea(a,p);a.tex-=.05;if(a.v>.90){a.ramp=OU;a.spec=.4}},r1,corpo());
  {const v=v0(0,1)+.10,p=tor(.25,v,.15);pon(superf((u,w)=>{const a=u*2*PI,R=w*(.115+.022*cos(a*8));return[p[0]+R*cos(a),p[1]+R*1.12*sin(a),p[2]+.05*sqrt(max(0,1-w*w)),u,w]},seg(64),seg(12)),M.ouro,OU,corpo());pon(superf((u,w)=>{const la=(w-.5)*PI,lo=u*2*PI;return[p[0]+.062*cos(la)*cos(lo),p[1]+.074*sin(la),p[2]+.045+.04*cos(la)*sin(lo),u,w]},16,12),M.xema,rampla([.16,.46,.62],{hs:250}),corpo())}
 }else if(est==='capa'){
  pon(pano({v0:(ca,sa)=>.28+(sa>0?.10*exp(-ca*ca*18):0),off:.04,dob:pregas(.018,24,7)}),M.tea,rampla(c2.map(v=>v*.62+.06)),corpo());
  pon(pano({v0:(ca,sa)=>.40,off:.12,dob:(u,v,ca,sa)=>{const d=abs(((u-.25+1.5)%1)-.5);return(.075*sin(d*64+v*7+fbm(u*6,v*2)*3)+.03)*ss(.36,.62,v)}}),M.tea,r1,corpo({disc:(u,v)=>{const d=abs(((u-.25+1.5)%1)-.5);return d<.004+max(0,v-.60)*.075+.004*sin(v*26)}}));
  // carapucha recollida: un só pano que cae en ondas arredor do pescozo
  pon(superf((u,v)=>{const a=u*2*PI,ca=cos(a),sa=sin(a),fr=max(0,sa),de=max(0,-sa),caida=.10*fr*fr;const p=tor(u,mx(.20,.47+.04*fr,v),0);
    const on=v*(2.55+.5*fr)+.55*fbm(u*5+2,v*1.5)+.10*sin(u*13)-caida*3*v,q=on-floor(on),cr=pow(sin(min(1,q*1.12)*PI*.90),.75);
    const o1=.075+.115*sin(min(1,v*1.02)*PI*.80)+.062*cr*ss(0,.10,v)*ss(1.02,.86,v)+.020*sin(u*34+fbm(u*8,v*4)*8)*ss(.1,.5,v)+de*.10*sin(v*PI);
    return[p[0]+ca*o1,p[1]+.13*(1-v)*(1-.55*fr)-caida*v*1.1+.035*cr+de*.16*sin(v*PI),p[2]+sa*o1,u,v]},seg(190),seg(70)),(a,p)=>{M.tea(a,p);a.tex-=.02},r1,corpo({liña:.9}));
  {const p=tor(.25,.545,.20);const lea=(u,v)=>{const x=(u-.5)*2,w=.085*pow(1-x*x,.7)*(1+.16*cos(x*22));return[p[0]+x*.20,p[1]+(v-.5)*2*w+.05*x*x,p[2]+.04*sin(v*PI)*(1-x*x)+.02]};pon(superf(lea,seg(50),10),(a,p)=>{M.ouro(a,p);a.tex-=ss(.05,.0,abs(a.v-.5))*.35;a.tex-=ss(.08,0,abs(((a.u*9+abs(a.v-.5)*3)%1)-.5))*.22},OU,corpo());perla([p[0],p[1],p[2]+.07],.045,M.xema,rampla([.62,.12,.12]))}
 }else if(est==='peles'){
  const v1=(ca,sa)=>.33+(sa>0?.22*exp(-ca*ca*10):0);
  pon(pano({v0:v1,off:.06,dob:pregas(.03,26,1)}),M.coiro,r1,corpo());
  const r=rng(21),q=new Mechas(16000),N=floor(2900*mx(1,lod,.4)),fur=A.cor2==='#d1a23a'?[.42,.30,.20]:c2;
  for(let i=0;i<N;i++){const u=r(),a=u*2*PI,ca=cos(a),sa=sin(a),v=mx(.27,.62,pow(r(),.8))+(sa>0?.07*exp(-ca*ca*6):0),p=tor(u,v,.09+.05*r()),n=norm([ca,.5,sa]),pts=[];let P=p.slice(),d=norm([ca*.9+(r()-.5)*.8,-.35-v*.6,sa*.8]);const L=.20+.16*r();for(let k=0;k<5;k++){pts.push(P.slice());d=norm([d[0],d[1]-.22,d[2]]);P=P.map((x,j)=>x+d[j]*L/4)}q.bota(pts,n,.015+.013*r(),.012,(r()*400|0)+1)}
  pon(q.m,M.pelo,rampla(fur,{hs:20}),corpo({luz:fur.map(v=>min(1,v+.35)),ton:1,liña:.35}));
  pon(superf((u,v)=>{const x=mx(-(sw-.30),1.0,u),vv=mx(.50,1,u*.92),uu=.25-Math.asin(cl(x/(sw+.05),-1,1))/(2*PI),p=tor(uu,vv,.20);return[p[0]+(v-.5)*.13,p[1]+(v-.5)*.13,p[2]+.012*sin(v*PI),u*40,v]},seg(60),6),(a,p)=>{M.coiro(a,p);if((abs(a.v-.14)<.05||abs(a.v-.86)<.05)&&((a.u%1)<.55))a.tex+=.32},rampla([.36,.22,.13]),corpo());
  // colar de cairos
  for(let i=-3;i<=3;i++){const uu=.25-i*.026,p=tor(uu,.415-abs(i)*.018,.075);const L=.135-abs(i)*.012;pon(superf((u,v)=>{const a=u*2*PI,R=.024*(1-v)+.002;return[p[0]+R*cos(a)+.02*v*v*(i||1)*.6,p[1]-v*L,p[2]+R*sin(a)+.03*sin(v*2),u,v]},8,8),M.oso,rampla([.88,.82,.66]),corpo())}
  beira((ca,sa)=>.40+(sa>0?.012:0),.070,.012,M.coiro,rampla([.30,.18,.10]),{corda:1});
 }else{ // hábito
  pon(pano({v0:(ca,sa)=>.27+(sa>0?.10*exp(-ca*ca*18):0),off:.035,dob:pregas(.014,30,9)}),M.tea,r2,corpo());
  const dia=(s,off,ramp)=>pon(superf((u,v)=>{const a0=PI/2+s*mx(-.62,2.6,u),uu=a0/(2*PI),ca=cos(a0),sa=sin(a0),t=ss(0,.40,u);const v0=mx(.72,.335,pow(t,.8)),p=tor(uu,mx(v0,1,v),off+(.032*sin((v*9-u*7)*2.4+fbm(u*6,v*4)*3)+.02)*ss(0,.12,v));return[p[0],p[1],p[2],u,v]},seg(110),seg(50)),M.tea,ramp,corpo());
  dia(1,.070,r1);dia(-1,.115,r1);
  for(const[s,off]of[[1,.085],[-1,.130]])pon(superf((u,v)=>{const a0=PI/2+s*mx(-.62,2.6,u),uu=a0/(2*PI),t=ss(0,.40,u),v0=mx(.72,.335,pow(t,.8)),p=tor(uu,v0+v*.045,off+.022*sin(v*PI));return[p[0],p[1],p[2],u,v]},seg(100),7),(a,p)=>{M.tea(a,p);a.tex+=abs(a.v-.5)>.36?-.15:0},r2,corpo());
  const B=rampla([.40,.22,.12]);for(let i=0;i<23;i++){const t=i/22*2-1,uu=.25-t*.17,v=.30+.265*pow(1-t*t,.72),p=tor(uu,v,.15);perla(p,i===11?.062:.040,i===11?M.ouro:M.coiro,i===11?OU:B)}
 }}
/* ---------- extras ---------- */
function RFextras(c){const {A,ex,pon,sup,nor,RH,ya,seg,M,F,f,rampla,lod}=c,{sin,cos,sqrt,abs,min,max,PI,floor,cl,ss,mx,norm,superf}=RE,OU=c.OURO(),EX=.265,EY=.02;
 const tubo=(C,R,n,mat,ramp,o={})=>pon(superf((u,v)=>{const p=C(u),q=C(min(1,u+.01)),q0=C(max(0,u-.01)),t=norm([q[0]-q0[0],q[1]-q0[1],q[2]-q0[2]]),up=abs(t[1])>.9?[1,0,0]:[0,1,0],s=norm(RE.cr(t,up)),w=RE.cr(s,t),b=v*2*PI,r=typeof R==='function'?R(u,v):R;return[p[0]+(s[0]*cos(b)+w[0]*sin(b))*r,p[1]+(s[1]*cos(b)+w[1]*sin(b))*r,p[2]+(s[2]*cos(b)+w[2]*sin(b))*r,u*(o.ru||1),u]},n,o.k||9),mat,ramp,Object.assign({R:RH},o));
 if(ex.has('cornos')){const hr=rampla([.40,.32,.27],{hs:18});for(const s of[-1,1])tubo(u=>{const a=u*2.5;return[s*(.36+.36*sin(a*.86)+.10*u),.80+.46*u+.10*sin(a),.16-.62*u*u-.30*sin(a*.8)*.6]},(u,v)=>.135*Math.pow(1-u,.75)*(1+.075*sin(u*78))+.004,seg(90),(a,p)=>{M.oso(a,p);a.tex=sin(a.v*78)*.13-a.v*.10+(RE.noi(a.u*30,a.v*40)-.5)*.1},hr,{k:14})}
 if(ex.has('diadema')){const alto=x=>.50-.10*x*x;const C=t=>{const a=mx(-1.75,1.75,t),x=sin(a)*.72,h=.46+.05*cos(a)*0-.03*abs(a);let r=1.4,dx=sin(a),dz=cos(a);for(let k=0;k<14;k++){const d=f(dx*r,h,dz*r);r-=d*.9}return[dx*(r+.03),h-.09*Math.pow(max(0,cos(a)),6),dz*(r+.03)]};
  tubo(C,.024,seg(90),M.ouro,OU);tubo(t=>{const p=C(t),a=(t-.5)*2;return[p[0],p[1]+.045+.055*Math.pow(max(0,cos((t-.5)*3.5)),3)+.018*sin(t*70)*ss(.42,.2,abs(t-.5)),p[2]]},.013,seg(120),M.ouro,OU);
  const p=C(.5),g=rampla([.60,.10,.12]);pon(superf((u,v)=>{const la=(v-.5)*PI,lo=u*2*PI;return[p[0]+.050*cos(la)*cos(lo),p[1]+.02+.080*sin(la),p[2]+.02+.04*cos(la)*sin(lo),u,v]},14,10),M.xema,g,{R:RH});for(const s of[-1,1]){const q=C(.5+s*.085);pon(superf((u,v)=>{const la=(v-.5)*PI,lo=u*2*PI;return[q[0]+.026*cos(la)*cos(lo),q[1]+.03+.034*sin(la),q[2]+.015+.024*cos(la)*sin(lo),u,v]},10,8),M.xema,g,{R:RH})}}
 if(ex.has('lentes')){for(const s of[-1,1]){tubo(t=>{const a=t*2*PI;return[s*(.272+.158*cos(a)),EY-.012+.142*sin(a),.735-.10*(.5+.5*cos(a))]},.0125,seg(60),M.ouro,OU);pon(superf((u,v)=>{const a=u*2*PI;return[s*(.272+.150*v*cos(a)),EY-.012+.135*v*sin(a),.730-.10*(.5+.5*v*cos(a)),u,v]},30,5),()=>{},OU,{R:RH,vidro:1,senSombra:1,disc:(u,v)=>{const x=v*cos(u*2*PI)*s,y=v*sin(u*2*PI);const d=x*.7+y*.7;return !(d>.30&&d<.40||d>.47&&d<.53)},liña:0,mat:(a)=>{a.ramp=[[1,1,.96],[1,1,.96],[1,1,.96],[1,1,.96]];a.hatch=0}});tubo(t=>[s*mx(.425,.68,t),EY+.02+.03*t,mx(.64,-.05,t)],.010,12,M.ouro,OU)}
  tubo(t=>[mx(-.118,.118,t),EY+.025+.035*sin(t*PI),.745+.05*sin(t*PI)],.012,14,M.ouro,OU)}
 if(ex.has('parche')){const s=ya<=0?-1:1,cr=rampla([.17,.12,.10]);pon(superf((u,v)=>{const a=u*2*PI,ca=cos(a),sa=sin(a),R=v,x=.262+.185*R*(ca+.10*ca*sa),y=EY-.015+.165*R*(sa>0?sa*.86:sa*1.10);const z=sup(x,y);return[s*x,y,z+.030+.035*(1-R*R),u*30,v]},seg(50),seg(12)),(a,p)=>{M.coiro(a,p);if(abs(a.v-.86)<.04&&((a.u%1)<.55))a.tex+=.30},cr,{R:RH});
  for(const[a0,a1,h0,h1]of[[.42,2.9,.13,.52],[-.05,-2.9,.13,.62]])tubo(t=>{const a=mx(a0,a1,t)*s*(1),dx=sin(a),dz=cos(a),h=mx(h0,h1,ss(0,.55,t));let r=1.4;for(let k=0;k<14;k++)r-=f(dx*r,h,dz*r)*.9;return[dx*(r+.02),h,dz*(r+.02)]},.018,seg(60),M.coiro,cr)}
 if(ex.has('pendente'))for(const s of[-1,1]){const x=.655*F.temple+.09,y=-.265,z=-.06;tubo(t=>{const a=t*2*PI;return[s*(x+.012*cos(a)),y-.055+.062*cos(a),z+.055*sin(a)]},.0125,28,M.ouro,OU);pon(superf((u,v)=>{const la=(v-.5)*PI,lo=u*2*PI,w=.030*cos(la)*(1-.35*sin(la));return[s*x+w*cos(lo),y-.165+.052*sin(la),z+w*sin(lo),u,v]},10,8),M.xema,rampla([.12,.45,.40]),{R:RH})}
 if(A.boca==='cairos'){const mr=rampla([.90,.85,.70]);for(const s of[-1,1]){const x=.105,y=c.my-.045,z=sup(x,y);pon(superf((u,v)=>{const a=u*2*PI,R=.021*Math.pow(1-v,.7)+.002;return[s*x+R*cos(a)+s*.012*v*v,y+.012+v*.115,z+.012+R*sin(a)-.018*v,u,v]},9,10),M.oso,mr,{R:RH})}}
}
