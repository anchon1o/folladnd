/* ================= RETRATO ESCULPIDO · Libro de Heroes =================
   ESTILO (ficha fixa): "gravado iluminado"
   - A figura constrúese en volume (cabeza, pescozo, mechas, roupa) e ilumínase de verdade:
     luz principal arriba-esquerda, contraluz fría á dereita, sombras proxectadas.
   - Acabado: cor de acuarela + raiado de buril que segue o volume, só nas sombras.
   - Sen contorno en cada peza: só tinta fina onde un volume tapa a outro.
   - Tinta sepia #2a1a12. Sombras cara ao violeta-granate, luces cara ao amarelo.
   Todo é código propio: nin imaxes nin librarías. */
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
 const N=F.nose,M=F.mouth,ex=.265,ey=.02;
 return function(x0,y,z){
  const x=abs(x0),sg=x0<0?-1:1;
  let d=ell(x,y-.30,z+.16,.685*TW,.665,.82);                         // cranio
  d=smin(d,ell(x,y-.36,z-.28,.52*TW,.40,.42),.22);                 // fronte
  d=smin(d,ell(x,y+.20,z-.10,.555*mx(1,J,.6),.64,.56),.22);
  d=smin(d,ell(x-(.28-.03*F.gaunt)*J,y+.37,z-.23+.05*F.gaunt,.215-.045*F.gaunt,.30,.275-.05*F.gaunt),.20-.06*F.gaunt);        // macizo facial
  d=smin(d,cap(x,y,z,.44*J,-.42,-.02,CH*.9,CY+.13,.40,.15,.15),.16); // mandíbula
  d=smin(d,cap(x,y,z,0,CY+.15,.42,CH,CY+.14,.40,.165,.13),.10);     // queixo
  d=smin(d,ell(x-.365*CK,y+.13,z-.35,.17,.13,.20),.22);            // pómulo
  d=smin(d,cap(x,y,z,.05,.155,.665,.40,.175,.44,.055+.03*BR,.05+.02*BR),.10); // arco da cella
  d=smax(d,-ell(x-.27,y-.015,z-.70,.165,.105,.14),.12);            // conca
  d=smin(d,ell(x-ex,y-ey,z-.455,.165,.155,.165),.045);              // pálpebras
  
  // nariz
  const nl=N.len,nt=-.27-nl,nz=.865+N.out;
  d=smin(d,cap(x,y,z,0,.13,.63,0,nt+.10,nz-.045+N.hook,.055*N.w,.075*N.w),.10);
  d=smin(d,ell(x,y-nt,z-nz+.02,.088*N.w,.078,.095),.07);
  d=smin(d,ell(x-.105*N.w,y-nt+.018,z-nz+.125,.062*N.w,.058,.088),.045);
  d=smax(d,-ell(x-.052*N.w,y-nt+.072,z-nz+.06,.032*N.w,.024,.05),.025);
  // boca
  const my=M.y,smile=M.sl*(x*x)*5+ (sg>0?M.asym:0)*x*x*5, yy=y-my-smile;
  d=smin(d,ell(x,y-my-.01,z-.44,.30,.21,.235),.12);
  d=smax(d,-cap(x,y,z,0,my+.20,.80,0,my+.10,.775,.016,.024),.05); // surco
  const lw=M.w,zl=.655-x*x*.95;
  d=smin(d,ell(x-.05,yy-.026,z-zl+.01,lw*.72,.030+M.ut,.050),.035);
  d=smin(d,ell(x,yy+.052,z-zl+.012,lw*.66,.036+M.lt,.056),.04);
  d=smax(d,-(max(abs(yy-.002+.006*cos(x*22))-.006,x-lw*1.06)+max(0,.60-z)),.022);
  d=smax(d,-ell(x,yy+.155,z-.70,.13,.035,.06),.05);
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
   const dx=sin(lo)*cos(la),dy=sin(la),dz=cos(lo)*cos(la);let r=1.45;
   for(let s=0;s<14;s++){const d=f(dx*r,cy+dy*r,cz+dz*r);r-=d*.92;if(d<.0012&&d>-.0012)break}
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
class Mechas{constructor(cap){this.R=5;this.m=Malla(cap*5,cap*4*6);this.cap=cap}
 /* pts: [[x,y,z],…]; fóra(p): normal cara a fóra; w ancho, h grosor, perfil */
 bota(pts,out,w,h,seed,perf){const n=pts.length,m=this.m;if(n<3||m.nv+n*5>this.cap*5)return;const b0=m.nv;
  for(let i=0;i<n;i++){const v=i/(n-1),a=pts[max(0,i-1)],b=pts[min(n-1,i+1)],t=norm([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);
   let o=typeof out==='function'?out(pts[i],i):out;const dt=o[0]*t[0]+o[1]*t[1]+o[2]*t[2];o=norm([o[0]-t[0]*dt,o[1]-t[1]*dt,o[2]-t[2]*dt]);const s=cr(t,o);
   const W=w*(perf?perf(v):(v<.18?mx(.55,1,v/.18):pow(1-(v-.18)/.82,.62))),Hh=h*(W/w+.0001);
   for(let j=0;j<5;j++){const an=(j/4-.5)*PI*.98,sa=sin(an),ca=cos(an),k=m.nv++;
    m.P[k*3]=pts[i][0]+s[0]*W*sa+o[0]*Hh*ca;m.P[k*3+1]=pts[i][1]+s[1]*W*sa+o[1]*Hh*ca;m.P[k*3+2]=pts[i][2]+s[2]*W*sa+o[2]*Hh*ca;
    const K=this.pl??.42,nx=norm([s[0]*sa*K+o[0],s[1]*sa*K+o[1],s[2]*sa*K+o[2]]);m.N[k*3]=nx[0];m.N[k*3+1]=nx[1];m.N[k*3+2]=nx[2];m.U[k*2]=seed*10+j/4;m.U[k*2+1]=v}}
  for(let i=0;i<n-1;i++)for(let j=0;j<4;j++){const a=b0+i*5+j;m.I[m.ni++]=a;m.I[m.ni++]=a+1;m.I[m.ni++]=a+6;m.I[m.ni++]=a;m.I[m.ni++]=a+6;m.I[m.ni++]=a+5}}
}
return{sin,cos,sqrt,abs,min,max,exp,PI,floor,pow,atan2,cl,ss,mx,smin,smax,rng,noi,fbm,hex,ell,cap,hypot3,cabeza,mallaCabeza,superf,Mechas,Malla,norm,cr}
})();
