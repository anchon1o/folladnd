/* ================= HEROE ESCULPIDO · Libro de Heroes =================
   ESTILO (ficha fixa): "miniatura pintada a man"
   - Figura enteira en volume, proporción heroica (cabeza, mans e botas algo grandes), sobre peana.
   - Luz principal arriba-esquerda cálida, contraluz fría á dereita, sombras proxectadas.
   - Pintura: base, lavado escuro nos ocos, fío de luz nas arestas, brillo segundo o material.
   - Pelo en mechas esculpidas, non en fíos. Sombras cara ao violeta, luces cara ao amarelo.
   - Tres acabados sobre a mesma escultura: pintada, comic e gravado.
   O retrato e o corpo enteiro saen da mesma figura. Todo é código propio. */
const RE=(()=>{
const {sin,cos,sqrt,abs,min,max,exp,PI,floor,pow,atan2,hypot}=Math;
const cl=(x,a,b)=>x<a?a:x>b?b:x, ss=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)}, mx=(a,b,t)=>a+(b-a)*t;
const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25}, smax=(a,b,k)=>-smin(-a,-b,k);
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ruído de valor 2D con táboa */
const NT=new Float32Array(65536);{const r=rng(77);for(let i=0;i<65536;i++)NT[i]=r()}
function noi(x,y){const xi=floor(x),yi=floor(y);let fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);const a=(xi&255),b=(xi+1&255),c=(yi&255)<<8,d=(yi+1&255)<<8;return (NT[a+c]*(1-fx)+NT[b+c]*fx)*(1-fy)+(NT[a+d]*(1-fx)+NT[b+d]*fx)*fy}
const fbm=(x,y)=>noi(x,y)*.55+noi(x*2.1+7,y*2.1)*.3+noi(x*4.3,y*4.3+9)*.15;
const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
/* primitivas */
const ell=(x,y,z,a,b,c)=>{const k0=sqrt(x*x/(a*a)+y*y/(b*b)+z*z/(c*c)),k1=sqrt(x*x/(a*a*a*a)+y*y/(b*b*b*b)+z*z/(c*c*c*c));return k1<1e-6?-min(a,b,c):k0*(k0-1)/k1};
const cap=(x,y,z,ax,ay,az,bx,by,bz,r1,r2)=>{const bax=bx-ax,bay=by-ay,baz=bz-az,px=x-ax,py=y-ay,pz=z-az;const h=cl((px*bax+py*bay+pz*baz)/(bax*bax+bay*bay+baz*baz),0,1);return hypot3(px-bax*h,py-bay*h,pz-baz*h)-(r1+(r2-r1)*h)};
const hypot3=(a,b,c)=>sqrt(a*a+b*b+c*c);

/* ---------- a cabeza: campo de distancias parametrizado ---------- */
function cabeza(F){
 const J=F.jaw,CH=F.chin,CY=F.chinY,CK=F.cheek,BR=F.brow,TW=F.temple;
 const N=F.nose,M=F.mouth,ex=.285,ey=.02,SU=F.suave||0;
 return function(x0,y,z){
  const x=abs(x0),sg=x0<0?-1:1;
  let d=ell(x,y-.30,z+.16,.685*TW,.665,.82);                         // cranio
  d=smin(d,ell(x,y-.36,z-.28,.52*TW,.40,.42),.22);                 // fronte
  d=smin(d,ell(x,y+.20,z-.10,.555*mx(1,J,.6),.64,.56),.22);
  d=smin(d,ell(x-(.28-.03*F.gaunt)*J,y+.37,z-.23+.05*F.gaunt,.215-.045*F.gaunt,.30,.275-.05*F.gaunt),.27-.06*F.gaunt);        // macizo facial
  d=smin(d,cap(x,y,z,.44*J,-.42,-.02,CH*.9,CY+.13,.40,.15,.15),.22); // mandíbula
  d=smin(d,cap(x,y,z,0,CY+.15,.42,CH,CY+.14,.40,.165,.13),.19);     // queixo
  d=smin(d,ell(x-.365*CK,y+.13,z-.35,.17,.13,.20),.22);            // pómulo
  d=smin(d,cap(x,y,z,.05,.155,.665,.40,.175,.44,.055+.03*BR,.05+.02*BR),.10); // arco da cella
  d=smax(d,-ell(x-.29,y-.015,z-.70,.185,.125,.14),.12);            // conca
  d=smin(d,ell(x-ex,y-ey,z-.445,.192,.184,.188),.06);              // pálpebras
  
  // nariz
  const nl=N.len,nt=-.27-nl,nz=.865+N.out;
  d=smin(d,cap(x,y,z,0,.13,.63,0,nt+.10,nz-.045+N.hook,.055*N.w,.075*N.w),.10);
  d=smin(d,ell(x,y-nt,z-nz+.02,.088*N.w,.078,.095),.07);
  d=smin(d,ell(x-.105*N.w,y-nt+.018,z-nz+.125,.062*N.w,.058,.088),.045);
  d=smax(d,-ell(x-.052*N.w,y-nt+.072,z-nz+.06,.032*N.w,.024,.05),.025);
  if(SU)d=smin(d,ell(x,y-CY-.17,z-.45,.125,.10,.135),.14);
  // boca
  const my=M.y,smile=M.sl*(x*x)*5+ (sg>0?M.asym:0)*x*x*5, yy=y-my-smile;
  d=smin(d,ell(x,y-my-.01,z-.44,.30,.21,.235),.12);
  d=smax(d,-cap(x,y,z,0,my+.20,.80,0,my+.10,.775,.016,.024),.05); // surco
  const lw=M.w,zl=.655-x*x*.95;
  d=smin(d,ell(x-.05,yy-.026,z-zl+.01,lw*.72,.030+M.ut,.050),.035);
  d=smin(d,ell(x,yy+.052,z-zl+.012,lw*.66,.036+M.lt,.056),.04);
  d=smax(d,-(max(abs(yy-.002+.006*cos(x*22))+.012,x-lw*1.02)+max(0,.60-z)),.055);
  d=smax(d,-ell(x,yy+.155,z-.70,.13,.035,.06),mx(.05,.02,SU));
  if(F.age>0){ // pregamentos
   const fold=cap(x,y,z,.135,-.27,.70,.265,my+.01,.575,.012,.016);d=smax(d,-fold,.05*F.age+.01);
   d=smax(d,-cap(x,y,z,.16,-.115,.60,.34,-.15,.505,.004,.006),.045*F.age+.005);
   if(y>.3)d+=F.age*.0065*sin(y*46+sin(x*5)*1.6)*ss(.30,.42,y)*ss(.78,.6,y)*ss(.5,.2,x);
  }
  return d}}

/* ---------- mallas ---------- */
function Malla(nv,ni){return{P:new Float32Array(nv*3),N:new Float32Array(nv*3),U:new Float32Array(nv*2),I:new Uint32Array(ni),nv:0,ni:0}}
function norm(a){const l=sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}
const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function mallaCabeza(f,nu,nv){
 const m=Malla((nu+1)*(nv+1),nu*nv*6),cy=-.08,cz=-.02;let k=0;
 for(let j=0;j<=nv;j++){const b=j/nv,la=mx(-1.42,1.5707,b);
  for(let i=0;i<=nu;i++){const t=i/nu*2-1,lo=PI*(t*.52+t*t*t*.48);
   const dx=sin(lo)*cos(la),dy=sin(la),dz=cos(lo)*cos(la);let r=1.95;
   for(let s=0;s<20;s++){const d=f(dx*r,cy+dy*r,cz+dz*r);r-=d*.88;if(d<.0012&&d>-.0012)break}
   const x=dx*r,y=cy+dy*r,z=cz+dz*r,e=.0035;
   const a=f(x+e,y-e,z-e),b1=f(x-e,y-e,z+e),c=f(x-e,y+e,z-e),d=f(x+e,y+e,z+e);
   const n=norm([a-b1-c+d,-a-b1+c+d,-a+b1-c+d]);
   m.P.set([x,y,z],k*3);m.N.set(n,k*3);m.U.set([x,y],k*2);k++}}
 let q=0;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;m.I[q++]=a;m.I[q++]=b;m.I[q++]=d;m.I[q++]=a;m.I[q++]=d;m.I[q++]=c}
 m.nv=k;m.ni=q;return m}
/* superficie paramétrica xenérica (normais por diferenzas) */
function superf(fn,nu,nv,pechada){
 const m=Malla((nu+1)*(nv+1),nu*nv*6);let k=0;const e=1e-3;
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=fn(u,v),pu=fn(u+e,v),pu0=fn(u-e,v),v1=min(1,v+e),v0=max(0,v-e),pv=fn(u,v1),pv0=fn(u,v0);
  let n=cr([pu[0]-pu0[0],pu[1]-pu0[1],pu[2]-pu0[2]],[pv[0]-pv0[0],pv[1]-pv0[1],pv[2]-pv0[2]]);n=norm(n);
  m.P.set(p.slice(0,3),k*3);m.N.set(n,k*3);m.U.set(p.length>3?[p[3],p[4]]:[u,v],k*2);k++}
 let q=0;for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;m.I[q++]=a;m.I[q++]=b;m.I[q++]=d;m.I[q++]=a;m.I[q++]=d;m.I[q++]=c}
 m.nv=k;m.ni=q;return m}
/* mechas: cintas avultadas que se afian na punta */
class Mechas{constructor(cap,R=5){this.R=R;this.m=Malla(cap*R,cap*(R-1)*6);this.cap=cap}
 /* pts: [[x,y,z],…]; fóra(p): normal cara a fóra; w ancho, h grosor, perfil. R alto = guedella esculpida con regos */
 bota(pts,out,w,h,seed,perf){const n=pts.length,m=this.m,R=this.R,gu=R>5;if(n<3||m.nv+n*R>this.cap*R)return;const b0=m.nv;let so=null;
  for(let i=0;i<n;i++){const v=i/(n-1),a=pts[max(0,i-1)],b=pts[min(n-1,i+1)],t=norm([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);
   let o=typeof out==='function'?out(pts[i],i):out;const dt=o[0]*t[0]+o[1]*t[1]+o[2]*t[2];o=norm([o[0]-t[0]*dt,o[1]-t[1]*dt,o[2]-t[2]*dt]);if(so){o=norm([o[0]+so[0]*.6,o[1]+so[1]*.6,o[2]+so[2]*.6])}so=o;const s=cr(t,o);
   const W=w*(perf?perf(v):(v<.18?mx(.55,1,v/.18):pow(1-(v-.18)/.82,.62))),Hh=h*(W/w+.0001);
   for(let j=0;j<R;j++){const q=j/(R-1),an=(q-.5)*PI*(gu?1.25:.98),sa=sin(an),ca=cos(an),k=m.nv++,re=gu?1+.09*sin(q*17+seed*1.7+v*2)*(1-abs(q-.5)*1.4):1;
    m.P[k*3]=pts[i][0]+s[0]*W*sa+o[0]*Hh*ca*re;m.P[k*3+1]=pts[i][1]+s[1]*W*sa+o[1]*Hh*ca*re;m.P[k*3+2]=pts[i][2]+s[2]*W*sa+o[2]*Hh*ca*re;
    const K=this.pl??(gu?.85:.42),nx=norm([s[0]*sa*K+o[0]*(gu?max(ca,.15):1),s[1]*sa*K+o[1]*(gu?max(ca,.15):1),s[2]*sa*K+o[2]*(gu?max(ca,.15):1)]);m.N[k*3]=nx[0];m.N[k*3+1]=nx[1];m.N[k*3+2]=nx[2];m.U[k*2]=seed*10+q;m.U[k*2+1]=v}}
  for(let i=0;i<n-1;i++)for(let j=0;j<R-1;j++){const a=b0+i*R+j;m.I[m.ni++]=a;m.I[m.ni++]=a+1;m.I[m.ni++]=a+R+1;m.I[m.ni++]=a;m.I[m.ni++]=a+R+1;m.I[m.ni++]=a+R}}
}
/* cabezas de besta: fuciño, mandíbula e arcos; ollos no mesmo sitio cás humanas */
function besta(F){const T=F.besta,L=T.longo,W=T.ancho,H=T.alto,B=F.brow;
 return function(x0,y,z){const x=abs(x0);
  let d=T.gato?ell(x,y-.26,z+.18,.66*F.temple,.60,.80):smin(ell(x,y-.20,z+.22,.60*F.temple,.50,.80),ell(x,y-.10,z+.62,.40,.40,.52),.25);
  d=smin(d,ell(x,y+.16,z-.02,.60*T.meixela,.58,.56),.25);
  d=smin(d,cap(x,y,z,0,-.12,.40,0,T.y,.62+L,.34*W,.225*W*T.punta),.18);        // fuciño
  d=smin(d,cap(x,y,z,.05,T.y-.16*H,.30,.02,T.y-.20*H,.50+L*.92,.26*W,.165*W),.09); // mandíbula
  d=smin(d,cap(x,y,z,.42,-.40,.0,.12,-.46,.40,.20,.16),.18);
  d=smin(d,cap(x,y,z,.06,.22,.60,.46,.26,.34,.075+.03*B,.085+.02*B),.10);       // arco
  d=smax(d,-ell(x-.31,y-.02,z-.70,.18,.12,.16),.12);
  d=smin(d,ell(x-.285,y-.02,z-.445,.190,.182,.186),.05);
  if(T.gato){d=smin(d,ell(x-.105,y+.36,z-.66,.135,.105,.15),.06);d=smin(d,ell(x,y+.245,z-.80,.075,.045,.05),.04);d=smin(d,cap(x,y,z,0,.18,.62,0,-.18,.76,.085,.075),.10)}
  if(!T.gato)d=smin(d,cap(x,y,z,.24,.40,.44,.40,.52,-.34,.085,.05),.12);
  if(T.crista)d=smin(d,cap(x,y,z,.20*W,-.02,.55,.13*W,T.y+.13,.55+L,.055,.045),.06); // cristas do fuciño
  const yb=T.y-.10*H-.10*max(0,z-.5)*T.curva+.05*x*x*8;                          // linha da boca
  if(!T.gato)d=smax(d,-(max(abs(y-yb)-.012,.34-z)),.035);
  if(!T.gato)d=smax(d,-ell(x-.085*W,y-T.y-.09,z-.80-L+.02,.035,.028,.05),.03);              // narices
  return d}}
/* malla dun campo calquera (surface nets con bloques) */
function tecer(f,b,h){const nx=Math.ceil((b[3]-b[0])/h)+2,ny=Math.ceil((b[4]-b[1])/h)+2,nz=Math.ceil((b[5]-b[2])/h)+2,V=new Float32Array(nx*ny*nz).fill(1),sy=nx,sz=nx*ny,Q=4,R=Q*h*1.35;
 for(let k=0;k<nz;k+=Q)for(let j=0;j<ny;j+=Q)for(let i=0;i<nx;i+=Q){const d=f(b[0]+(i+1.5)*h,b[1]+(j+1.5)*h,b[2]+(k+1.5)*h);if(d>R)continue;const ch=d<-R;
  for(let c=k;c<min(nz,k+Q);c++)for(let e=j;e<min(ny,j+Q);e++)for(let a=i;a<min(nx,i+Q);a++)V[a+e*sy+c*sz]=ch?-1:f(b[0]+a*h,b[1]+e*h,b[2]+c*h)}
 const ix=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[];let n=0;
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const o=i+j*sy+k*sz;let m=0;for(let c=0;c<8;c++)if(V[o+(c&1)+(c>>1&1)*sy+(c>>2)*sz]<0)m|=1<<c;if(m===0||m===255)continue;
  let x=0,y=0,z=0,q=0;for(let c=0;c<8;c++)for(let t=0;t<3;t++){const e=c^(1<<t);if(e<c)continue;const A=m>>c&1,B=m>>e&1;if(A===B)continue;const va=V[o+(c&1)+(c>>1&1)*sy+(c>>2)*sz],vb=V[o+(e&1)+(e>>1&1)*sy+(e>>2)*sz],w=va/(va-vb);x+=mx(c&1,e&1,w);y+=mx(c>>1&1,e>>1&1,w);z+=mx(c>>2,e>>2,w);q++}
  ix[o]=n++;P.push(b[0]+(i+x/q)*h,b[1]+(j+y/q)*h,b[2]+(k+z/q)*h)}
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=i+j*sy+k*sz,s=V[o]<0;
  for(let t=0;t<3;t++){const d=t===0?1:t===1?sy:sz;if((V[o+d]<0)===s)continue;const u=t===0?sy:t===1?sz:1,w=t===0?sz:t===1?1:sy,a=ix[o],e=ix[o-u],c=ix[o-u-w],g=ix[o-w];if(a<0||e<0||c<0||g<0)continue;I.push(a,e,c,a,c,g)}}
 const m=Malla(n,I.length);m.nv=n;m.ni=I.length;m.I.set(I);const e=h*.4;
 for(let i=0;i<n;i++){let x=P[i*3],y=P[i*3+1],z=P[i*3+2];const g=norm([f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)]),d=cl(f(x,y,z),-h*.7,h*.7);x-=g[0]*d;y-=g[1]*d;z-=g[2]*d;m.P[i*3]=x;m.P[i*3+1]=y;m.P[i*3+2]=z;m.N[i*3]=g[0];m.N[i*3+1]=g[1];m.N[i*3+2]=g[2];m.U[i*2]=x;m.U[i*2+1]=y}
 return m}
return{sin,cos,sqrt,abs,min,max,exp,PI,floor,pow,atan2,cl,ss,mx,smin,smax,rng,noi,fbm,hex,ell,cap,hypot3,besta,tecer,cabeza,mallaCabeza,superf,Mechas,Malla,norm,cr}
})();
