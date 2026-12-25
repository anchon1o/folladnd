/* ---------- render por software: raster con profundidade, sombras, buril e acuarela ---------- */
const RR=(()=>{
const {sin,cos,sqrt,abs,min,max,exp,PI,floor,pow,cl,ss,mx,noi,fbm,hex,norm}=RE;
const TINTA=[.165,.102,.07];
function rgb2hsl(c){const [r,g,b]=c,M=max(r,g,b),m=min(r,g,b),l=(M+m)/2;let h=0,s=0;if(M!==m){const d=M-m;s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function hsl2rgb(h,s,l){h=((h%360)+360)%360;s=cl(s,0,1);l=cl(l,0,1);const c=(1-abs(2*l-1))*s,x=c*(1-abs(h/60%2-1)),m=l-c/2;const t=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return[t[0]+m,t[1]+m,t[2]+m]}
const cara=(h,t,a)=>{const d=((t-h+540)%360)-180;return h+max(-a,min(a,d))};
/* rampla: sombra fonda, sombra, base, luz */
function rampla(c,o={}){let[h,s,l]=rgb2hsl(c);if(l>.80){l=.80;c=hsl2rgb(h,s*.8,l)}return[hsl2rgb(cara(h,o.hs??325,24),s*.50+.05,l*.27+.03),hsl2rgb(cara(h,o.hs??345,9),s*.74+.02,l*.64+.01),c,hsl2rgb(cara(h,48,12),s*.95,l+(1-l)*(o.lz||mx(.20,.46,l)))]}
function buffers(W,H){const n=W*H;return{W,H,z:new Float32Array(n).fill(-1e9),nx:new Float32Array(n),ny:new Float32Array(n),nz:new Float32Array(n),u:new Float32Array(n),v:new Float32Array(n),id:new Uint8Array(n)}}
/* pezas: {m,tr(rot 3x3 + desprazamento),mat,...}  → coordenadas de mundo */
/* p.X: lista de transformacións {r:[9],s,t} da peza ao mundo; compóñense nunha soa */
const ID={r:[1,0,0,0,1,0,0,0,1],s:1,t:[0,0,0]};
function comp(A,B){const r=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.push(A.r[i*3]*B.r[j]+A.r[i*3+1]*B.r[3+j]+A.r[i*3+2]*B.r[6+j]);const t=[0,1,2].map(i=>A.s*(A.r[i*3]*B.t[0]+A.r[i*3+1]*B.t[1]+A.r[i*3+2]*B.t[2])+A.t[i]);return{r,s:A.s*B.s,t}}
const xiro=(R)=>{const[x,y,z]=R.p,r=R.r;return{r,s:1,t:[x-(r[0]*x+r[1]*y+r[2]*z),y-(r[3]*x+r[4]*y+r[5]*z),z-(r[6]*x+r[7]*y+r[8]*z)]}};
function mundo(p,VX){let X=VX;if(p.X)X=comp(X,p.X);if(p.R)X=comp(X,xiro(p.R));p.G=X;const m=p.m,n=m.nv,P=m.P,N=m.N,w=new Float32Array(n*3),q=new Float32Array(n*3),[a,b,c,d,e,f,g,h,i]=X.r,s=X.s,[tx,ty,tz]=X.t;
 for(let k=0;k<n;k++){const x=P[k*3]*s,y=P[k*3+1]*s,z=P[k*3+2]*s,A=N[k*3],B=N[k*3+1],C=N[k*3+2];w[k*3]=a*x+b*y+c*z+tx;w[k*3+1]=d*x+e*y+f*z+ty;w[k*3+2]=g*x+h*y+i*z+tz;q[k*3]=a*A+b*B+c*C;q[k*3+1]=d*A+e*B+f*C;q[k*3+2]=g*A+h*B+i*C}
 p.w=w;p.q=q}
function raster(B,p,idx,cam){const{W,H}=B,m=p.m,n=m.nv,w=p.w,sx=new Float32Array(n),sy=new Float32Array(n),{S,cx,cy,f}=cam;
 for(let k=0;k<n;k++){const z=w[k*3+2],q=S*f/(f-z);sx[k]=W/2+(w[k*3]-cx)*q;sy[k]=H/2-(w[k*3+1]-cy)*q}
 const I=m.I,U=m.U,Q=p.q,disc=p.disc,{z:ZB,nx,ny,nz,u:UB,v:VB,id}=B;
 for(let t=0;t<m.ni;t+=3){const a=I[t],b=I[t+1],c=I[t+2],ax=sx[a],ay=sy[a],bx=sx[b],by=sy[b],dx=sx[c],dy=sy[c];
  let ar=(bx-ax)*(dy-ay)-(by-ay)*(dx-ax);if(ar===0||ar!==ar)continue;
  const x0=max(0,floor(min(ax,bx,dx))),x1=min(W-1,floor(max(ax,bx,dx))+1),y0=max(0,floor(min(ay,by,dy))),y1=min(H-1,floor(max(ay,by,dy))+1);if(x0>x1||y0>y1)continue;
  const ia=1/ar,az=w[a*3+2],bz=w[b*3+2],cz=w[c*3+2];
  for(let y=y0;y<=y1;y++){const py=y+.5;for(let x=x0;x<=x1;x++){const px=x+.5;const w1=((px-ax)*(dy-ay)-(py-ay)*(dx-ax))*ia,w2=((bx-ax)*(py-ay)-(by-ay)*(px-ax))*ia,w0=1-w1-w2;if(w0<-1e-4||w1<-1e-4||w2<-1e-4)continue;
   const z=w0*az+w1*bz+w2*cz,k=y*W+x;if(z<=ZB[k])continue;
   const uu=w0*U[a*2]+w1*U[b*2]+w2*U[c*2],vv=w0*U[a*2+1]+w1*U[b*2+1]+w2*U[c*2+1];if(disc&&disc(uu,vv))continue;
   ZB[k]=z;id[k]=idx;UB[k]=uu;VB[k]=vv;nx[k]=w0*Q[a*3]+w1*Q[b*3]+w2*Q[c*3];ny[k]=w0*Q[a*3+1]+w1*Q[b*3+1]+w2*Q[c*3+1];nz[k]=w0*Q[a*3+2]+w1*Q[b*3+2]+w2*Q[c*3+2]}}}}
/* mapa de sombras dende a luz */
const L=norm([-.60,.62,.66]),LX=norm([L[2],0,-L[0]]),LY=[L[1]*LX[2],L[2]*LX[0]-L[0]*LX[2],-L[1]*LX[0]].map(v=>v);
{const c=RE.cr(L,LX);LY[0]=c[0];LY[1]=c[1];LY[2]=c[2]}
const V2=norm([L[0],L[1],L[2]+1]);
const R2=norm([.88,.18,-.30]);
function sombras(ps,n,ex,oy){const Z=new Float32Array(n*n).fill(-1e9),S=n/ex;
 for(const p of ps){if(p.senSombra)continue;const m=p.m,w=p.w,I=m.I,nn=m.nv,a=new Float32Array(nn),b=new Float32Array(nn),d=new Float32Array(nn);
  for(let k=0;k<nn;k++){const x=w[k*3],y=w[k*3+1]-oy,z=w[k*3+2];a[k]=n/2+S*(x*LX[0]+y*LX[1]+z*LX[2]);b[k]=n/2+S*(x*LY[0]+y*LY[1]+z*LY[2]);d[k]=x*L[0]+y*L[1]+z*L[2]}
  for(let t=0;t<m.ni;t+=3){const i=I[t],j=I[t+1],k=I[t+2],ar=(a[j]-a[i])*(b[k]-b[i])-(b[j]-b[i])*(a[k]-a[i]);if(!ar)continue;const ia=1/ar;
   const x0=max(0,floor(min(a[i],a[j],a[k]))),x1=min(n-1,floor(max(a[i],a[j],a[k]))+1),y0=max(0,floor(min(b[i],b[j],b[k]))),y1=min(n-1,floor(max(b[i],b[j],b[k]))+1);
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const w1=((x+.5-a[i])*(b[k]-b[i])-(y+.5-b[i])*(a[k]-a[i]))*ia,w2=((a[j]-a[i])*(y+.5-b[i])-(b[j]-b[i])*(x+.5-a[i]))*ia,w0=1-w1-w2;if(w0<0||w1<0||w2<0)continue;const z=w0*d[i]+w1*d[j]+w2*d[k],q=y*n+x;if(z>Z[q])Z[q]=z}}}
 return(x,y,z,bias)=>{y-=oy;const a=n/2+S*(x*LX[0]+y*LX[1]+z*LX[2]),b=n/2+S*(x*LY[0]+y*LY[1]+z*LY[2]),d=x*L[0]+y*L[1]+z*L[2]+bias;let s=0;
  for(let j=-1.5;j<=1.5;j+=1)for(let i=-1.5;i<=1.5;i+=1){const X=floor(a+i*1.3),Y=floor(b+j*1.3);if(X<0||Y<0||X>=n||Y>=n){s++;continue}s+=Z[Y*n+X]<=d?1:cl(1-(Z[Y*n+X]-d-.02)*18,0,1)}return s/16}}
/* desenfoque de caixa separable para a oclusión */
function borra(A,W,H,r){const T=new Float32Array(W*H);for(let y=0;y<H;y++){let s=0;const o=y*W;for(let x=-r;x<=r;x++)s+=A[o+cl(x,0,W-1)];for(let x=0;x<W;x++){T[o+x]=s/(2*r+1);s+=A[o+min(W-1,x+r+1)]-A[o+max(0,x-r)]}}
 for(let x=0;x<W;x++){let s=0;for(let y=-r;y<=r;y++)s+=T[cl(y,0,H-1)*W+x];for(let y=0;y<H;y++){A[y*W+x]=s/(2*r+1);s+=T[min(H-1,y+r+1)*W+x]-T[max(0,y-r)*W+x]}}}
/* pinta: base + lavado + fío de luz. o.acabado: pintada | comic | gravado */
let FM={k:'',d:null};/* o fondo gárdase: ao xirar ou cambiar roupa non se repite */
function pinta(ps,W,H,cam,fondo,o={}){
 const fb=o.bloque||1,FW=Math.ceil(W/fb),FH=Math.ceil(H/fb),fk=o.fk+'|'+FW+'x'+FH;if(FM.k!==fk||!o.fk)FM={k:fk,d:new Float32Array(FW*FH*3).fill(-1)};const FD=FM.d;
 const B=buffers(W,H),VX=o.vista||ID,ac=o.acabado||'pintada',CO=ac==='comic',GR=ac==='gravado';ps.forEach(p=>mundo(p,VX));ps.forEach((p,i)=>raster(B,p,i+1,cam));const sh=sombras(ps,o.sn||420,o.ext||4.6,o.oy??-.5);
 const n=W*H,{z,id,nx,ny,nz}=B,esc=cam.S/200,E=o.esc||1;
 const A1=new Float32Array(n),A2=new Float32Array(n);let fz=-1e9;for(let k=0;k<n;k++)if(id[k]&&(fz===-1e9||z[k]<fz))fz=z[k];fz=max(fz,-1.6*E);for(let k=0;k<n;k++){const q=id[k]?z[k]:fz;A1[k]=q;A2[k]=q}
 const r1=max(1,Math.round(8*esc)),r2=max(2,Math.round(26*esc*sqrt(E)));borra(A1,W,H,r1);borra(A1,W,H,r1);borra(A2,W,H,r2);borra(A2,W,H,r2);
 for(let k=0;k<n;k++)if(id[k]){const l=1/(sqrt(nx[k]*nx[k]+ny[k]*ny[k]+nz[k]*nz[k])||1);nx[k]*=l;ny[k]*=l;nz[k]*=l;if(nz[k]<-.05&&!ps[id[k]-1].un){nx[k]=-nx[k];ny[k]=-ny[k];nz[k]=-nz[k]}}
 const out=new Uint8ClampedArray(n*4),c=[0,0,0],aux={},rc=max(1,Math.round(1.7*esc*E)),luces=[];for(const p of ps)if(p.brillo){const g=p.G,b=p.brillo,[x,y,q]=b.p.map(v=>v*g.s),X=g.r[0]*x+g.r[1]*y+g.r[2]*q+g.t[0],Y=g.r[3]*x+g.r[4]*y+g.r[5]*q+g.t[1],Z=g.r[6]*x+g.r[7]*y+g.r[8]*q+g.t[2],s=cam.S*cam.f/(cam.f-Z);luces.push({X,Y,Z,x:W/2+(X-cam.cx)*s,y:H/2-(Y-cam.cy)*s,r:b.r*g.s*s,R:b.r*g.s,c:b.c,k:b.k||1})}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x,i=id[k];
  if(!i){const fq=((y/fb|0)*FW+(x/fb|0))*3;if(FD[fq]<0){fondo((x/fb|0)/FW,(y/fb|0)/FH,c);FD[fq]=c[0];FD[fq+1]=c[1];FD[fq+2]=c[2]}let r=FD[fq],g=FD[fq+1],b=FD[fq+2];for(const l of luces){const dx=x-l.x,dy=y-l.y,q=exp(-(dx*dx+dy*dy)/(l.r*l.r))*.62*l.k;r+=l.c[0]*q;g+=l.c[1]*q;b+=l.c[2]*q}out[k*4]=r*255;out[k*4+1]=g*255;out[k*4+2]=b*255;out[k*4+3]=255;continue}
  const p=ps[i-1],Z=z[k],q=cam.S*cam.f/(cam.f-Z),X=(x+.5-W/2)/q+cam.cx,Y=-(y+.5-H/2)/q+cam.cy;
  let a=nx[k],b=ny[k],d=nz[k];const g0=p.G,R=g0.r,wx=(X-g0.t[0])/g0.s,wy=(Y-g0.t[1])/g0.s,wz=(Z-g0.t[2])/g0.s;
  aux.nx=a;aux.ny=b;aux.nz=d;aux.X=R[0]*wx+R[3]*wy+R[6]*wz;aux.Y=R[1]*wx+R[4]*wy+R[7]*wz;aux.Z=R[2]*wx+R[5]*wy+R[8]*wz;if(p.volve)p.volve(aux);aux.lx=R[0]*a+R[3]*b+R[6]*d;aux.ly=R[1]*a+R[4]*b+R[7]*d;aux.lz=R[2]*a+R[5]*b+R[8]*d;
  aux.u=B.u[k];aux.v=B.v[k];aux.spec=0;aux.tex=0;aux.ramp=null;aux.ink=0;aux.pw=40;aux.sc=null;aux.sss=0;aux.luz=0;aux.fio=p.fio??1;aux.hatch=1;aux.un=0;aux.esc=esc;
  p.mat(aux,p);a=aux.nx;b=aux.ny;d=aux.nz;let l=1/(sqrt(a*a+b*b+d*d)||1);a*=l;b*=l;d*=l;
  const RA=aux.ramp||p.ramp;if(aux.luz>=1){out[k*4]=RA[3][0]*255;out[k*4+1]=RA[3][1]*255;out[k*4+2]=RA[3][2]*255;out[k*4+3]=255;continue}
  const ao=cl(1-max(0,A1[k]-Z-.004*E)*4.2/E,.42,1)*cl(1-max(0,A2[k]-Z-.03*E)*1.05/E,.42,1);
  const nl=a*L[0]+b*L[1]+d*L[2],s=nl>-.1?sh(X+a*.03*E,Y+b*.03*E,Z+d*.03*E,.028*E):0;
  let key=ss(-.16-aux.sss*.15,.98,nl)*mx(.12+aux.sss*.10,1,s),fill=.5+.5*(d*.55+b*.45);
  /* curvatura en pantalla: aresta → fío de luz, oco → lavado */
  let cv=0;{const x0=x>=rc?k-rc:k,x1=x<W-rc?k+rc:k,y0=y>=rc?k-rc*W:k,y1=y<H-rc?k+rc*W:k,li=.16*E;const ok=j=>id[j]===i&&abs(z[j]-Z)<li;if(ok(x0)&&ok(x1))cv+=nx[x1]-nx[x0];if(ok(y0)&&ok(y1))cv+=ny[y0]-ny[y1]}
  const fio=ss(.16,.95,cv)*aux.fio,lav=ss(.10,.85,-cv);
  let k1=cl((key*.84+fill*.23)*ao+aux.tex+fio*(.10+.24*mx(.35,1,s)*max(0,nl+.35))-lav*.20,0,1.2),amb=0;
  if(CO){const q=k1<.34?.16:k1<.72?.55:1.02,A=k1<.34?.34:.72,w=ss(.035,0,abs(k1-A));k1=mx(q,k1<A?q+(k1<.5?.39:.47)*.5:q-(k1<.5?.39:.47)*.5,w*.8)}
  let t,c0,c1;if(k1<.24){t=ss(0,.24,k1);c0=RA[0];c1=RA[1]}else if(k1<.66){t=(k1-.24)/.42;t=t*.6+t*t*(3-2*t)*.4;c0=RA[1];c1=RA[2]}else{t=ss(.66,1.14,k1)*.92;c0=RA[2];c1=RA[3]}
  let r=mx(c0[0],c1[0],t),g=mx(c0[1],c1[1],t),bl=mx(c0[2],c1[2],t);
  if(aux.sss&&!CO){const w=exp(-pow((k1-.36)/.14,2))*.05*aux.sss;r+=w;g+=w*.12;bl-=w*.06}
  const rim=pow(1-cl(d,0,1),2.6)*max(0,a*R2[0]+b*R2[1]+d*R2[2]+.25)*ao*(CO?.4:1);r+=rim*.24;g+=rim*.31;bl+=rim*.42;
  if(aux.spec){const h=cl(a*V2[0]+b*V2[1]+d*V2[2],0,1);let e=pow(h,aux.pw||40)*aux.spec*mx(.15,1,s)*ao;if(CO)e=ss(.10,.16,e)*.42;r+=e*(aux.sc?aux.sc[0]:1);g+=e*(aux.sc?aux.sc[1]:.96);bl+=e*(aux.sc?aux.sc[2]:.86)}
  for(const l of luces){const dx=l.X-X,dy=l.Y-Y,dz=l.Z-Z,D=sqrt(dx*dx+dy*dy+dz*dz)+1e-4,w=max(0,(a*dx+b*dy+d*dz)/D*.75+.25)*exp(-D*D/(l.R*l.R*2.4))*.60*l.k;r+=w*l.c[0]*(.25+r);g+=w*l.c[1]*(.25+g);bl+=w*l.c[2]*(.25+bl);const px=x-l.x,py=y-l.y,v=exp(-(px*px+py*py)/(l.r*l.r*.6))*.14*l.k;r+=v*l.c[0];g+=v*l.c[1];bl+=v*l.c[2]}
  if(aux.luz){r=mx(r,RA[3][0],aux.luz);g=mx(g,RA[3][1],aux.luz);bl=mx(bl,RA[3][2],aux.luz)}
  if(GR){const dk=1-k1;if(aux.hatch>0&&dk>.36){const fr=(o.buril||46)/E,ph=(Y+X*.42-Z*.75)*fr+noi(X*5,Y*5)*1.1,ln=abs(ph-floor(ph)-.5)*2,wd=ss(.36,1.0,dk)*.80*aux.hatch;let ink=ss(wd+.2,wd-.08,ln)*ss(.36,.5,dk)*.42;if(dk>.70){const p2=(Y*.9-X*.8+Z*.4)*fr,l2=abs(p2-floor(p2)-.5)*2;ink=max(ink,ss(.50,.18,l2)*ss(.70,.9,dk)*.40*aux.hatch)}r=mx(r,TINTA[0]*.8,ink);g=mx(g,TINTA[1]*.8,ink);bl=mx(bl,TINTA[2]*.9,ink)}}
  if(aux.ink){r=mx(r,TINTA[0],aux.ink);g=mx(g,TINTA[1],aux.ink);bl=mx(bl,TINTA[2],aux.ink)}
  out[k*4]=r*255;out[k*4+1]=g*255;out[k*4+2]=bl*255;out[k*4+3]=255}
 /* contorno só onde un volume tapa a outro */
 const rr=max(1,Math.round((CO?2.6:1.15)*esc*sqrt(E))),fo=CO?.96:GR?.86:.50,li0=.05*E,li1=(CO?.12:.24)*E,lim=p=>ps[p-1]?ps[p-1].linha??1:1;
 for(let y=rr;y<H-rr;y++)for(let x=rr;x<W-rr;x++){const k=y*W+x,Z=id[k]?z[k]:-99;let e=0;
  for(let j=0;j<4;j++){const kk=k+(j===0?rr:j===1?-rr:j===2?rr*W:-rr*W),df=(id[kk]?z[kk]:-99)-Z;if(df>li0&&id[kk]){const w=ss(li0,li1,df)*lim(id[kk])*(j===0||j===2?.8:1);if(w>e)e=w}}
  if(e>.02){e*=fo;const o4=k*4;out[o4]=mx(out[o4],TINTA[0]*200,e);out[o4+1]=mx(out[o4+1],TINTA[1]*200,e);out[o4+2]=mx(out[o4+2],TINTA[2]*220,e)}}
 if(GR)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4,g=1+(noi(x*.9/esc,y*.9/esc)-.5)*.055+(fbm(x*.03/esc,y*.03/esc)-.5)*.10;out[k]*=g;out[k+1]*=g;out[k+2]*=g*.995}
 return out}
return{pinta,rampla,TINTA,hsl2rgb,rgb2hsl,L,comp,ID}
})();
