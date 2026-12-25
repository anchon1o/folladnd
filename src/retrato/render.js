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
function mundo(p){const m=p.m,n=m.nv,R=p.R,P=m.P,N=m.N,w=new Float32Array(n*3),q=new Float32Array(n*3);
 if(!R){w.set(P.subarray(0,n*3));q.set(N.subarray(0,n*3));p.w=w;p.q=q;return}
 const[a,b,c,d,e,f,g,h,i]=R.r,[px,py,pz]=R.p;
 for(let k=0;k<n;k++){const x=P[k*3]-px,y=P[k*3+1]-py,z=P[k*3+2]-pz;w[k*3]=a*x+b*y+c*z+px;w[k*3+1]=d*x+e*y+f*z+py;w[k*3+2]=g*x+h*y+i*z+pz;const X=N[k*3],Y=N[k*3+1],Z=N[k*3+2];q[k*3]=a*X+b*Y+c*Z;q[k*3+1]=d*X+e*Y+f*Z;q[k*3+2]=g*X+h*Y+i*Z}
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
   const uu=w0*U[a*2]+w1*U[b*2]+w2*U[c*2],vv=w0*U[a*2+1]+w1*U[b*2+1]+w2*U[c*2+1];if(disc&&z>-.3&&disc(uu,vv))continue;
   ZB[k]=z;id[k]=idx;UB[k]=uu;VB[k]=vv;nx[k]=w0*Q[a*3]+w1*Q[b*3]+w2*Q[c*3];ny[k]=w0*Q[a*3+1]+w1*Q[b*3+1]+w2*Q[c*3+1];nz[k]=w0*Q[a*3+2]+w1*Q[b*3+2]+w2*Q[c*3+2]}}}}
/* mapa de sombras dende a luz */
const L=norm([-.60,.62,.66]),LX=norm([L[2],0,-L[0]]),LY=[L[1]*LX[2],L[2]*LX[0]-L[0]*LX[2],-L[1]*LX[0]].map(v=>v);
{const c=RE.cr(L,LX);LY[0]=c[0];LY[1]=c[1];LY[2]=c[2]}
const V2=norm([L[0],L[1],L[2]+1]);
const R2=norm([.88,.18,-.30]);
function sombras(ps,n){const Z=new Float32Array(n*n).fill(-1e9),S=n/4.6;
 for(const p of ps){if(p.senSombra)continue;const m=p.m,w=p.w,I=m.I,nn=m.nv,a=new Float32Array(nn),b=new Float32Array(nn),d=new Float32Array(nn);
  for(let k=0;k<nn;k++){const x=w[k*3],y=w[k*3+1]+.5,z=w[k*3+2];a[k]=n/2+S*(x*LX[0]+y*LX[1]+z*LX[2]);b[k]=n/2+S*(x*LY[0]+y*LY[1]+z*LY[2]);d[k]=x*L[0]+y*L[1]+z*L[2]}
  for(let t=0;t<m.ni;t+=3){const i=I[t],j=I[t+1],k=I[t+2],ar=(a[j]-a[i])*(b[k]-b[i])-(b[j]-b[i])*(a[k]-a[i]);if(!ar)continue;const ia=1/ar;
   const x0=max(0,floor(min(a[i],a[j],a[k]))),x1=min(n-1,floor(max(a[i],a[j],a[k]))+1),y0=max(0,floor(min(b[i],b[j],b[k]))),y1=min(n-1,floor(max(b[i],b[j],b[k]))+1);
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const w1=((x+.5-a[i])*(b[k]-b[i])-(y+.5-b[i])*(a[k]-a[i]))*ia,w2=((a[j]-a[i])*(y+.5-b[i])-(b[j]-b[i])*(x+.5-a[i]))*ia,w0=1-w1-w2;if(w0<0||w1<0||w2<0)continue;const z=w0*d[i]+w1*d[j]+w2*d[k],q=y*n+x;if(z>Z[q])Z[q]=z}}}
 return(x,y,z,bias)=>{y+=.5;const a=n/2+S*(x*LX[0]+y*LX[1]+z*LX[2]),b=n/2+S*(x*LY[0]+y*LY[1]+z*LY[2]),d=x*L[0]+y*L[1]+z*L[2]+bias;let s=0;
  for(let j=-1.5;j<=1.5;j+=1)for(let i=-1.5;i<=1.5;i+=1){const X=floor(a+i*1.3),Y=floor(b+j*1.3);if(X<0||Y<0||X>=n||Y>=n){s++;continue}s+=Z[Y*n+X]<=d?1:cl(1-(Z[Y*n+X]-d-.02)*18,0,1)}return s/16}}
/* desenfoque de caixa separable para a oclusión */
function borra(A,W,H,r){const T=new Float32Array(W*H);for(let y=0;y<H;y++){let s=0;const o=y*W;for(let x=-r;x<=r;x++)s+=A[o+cl(x,0,W-1)];for(let x=0;x<W;x++){T[o+x]=s/(2*r+1);s+=A[o+min(W-1,x+r+1)]-A[o+max(0,x-r)]}}
 for(let x=0;x<W;x++){let s=0;for(let y=-r;y<=r;y++)s+=T[cl(y,0,H-1)*W+x];for(let y=0;y<H;y++){A[y*W+x]=s/(2*r+1);s+=T[min(H-1,y+r+1)*W+x]-T[max(0,y-r)*W+x]}}}
/* pinta: devolve ImageData.data */
function pinta(ps,W,H,cam,fondo,o={}){
 const B=buffers(W,H);ps.forEach(mundo);ps.forEach((p,i)=>raster(B,p,i+1,cam));const sh=sombras(ps,o.sn||420);
 const n=W*H,{z,id,nx,ny,nz}=B,esc=cam.S/200;
 /* oclusión: canto está por baixo da media do seu arredor */
 const A1=new Float32Array(n),A2=new Float32Array(n);for(let k=0;k<n;k++){const q=id[k]?z[k]:-1.1;A1[k]=q;A2[k]=q}
 const r1=max(1,floor(7*esc)),r2=max(2,floor(24*esc));borra(A1,W,H,r1);borra(A1,W,H,r1);borra(A2,W,H,r2);borra(A2,W,H,r2);
 const out=new Uint8ClampedArray(n*4),c=[0,0,0],aux={};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=y*W+x,i=id[k];
  if(!i){fondo(x/W,y/H,c);out[k*4]=c[0]*255;out[k*4+1]=c[1]*255;out[k*4+2]=c[2]*255;out[k*4+3]=255;continue}
  const p=ps[i-1],Z=z[k],q=cam.S*cam.f/(cam.f-Z),X=(x+.5-W/2)/q+cam.cx,Y=-(y+.5-H/2)/q+cam.cy;
  let a=nx[k],b=ny[k],d=nz[k];let l=1/(sqrt(a*a+b*b+d*d)||1);a*=l;b*=l;d*=l;if(d<-.05&&!p.un){a=-a;b=-b;d=-d}
  aux.nx=a;aux.ny=b;aux.nz=d;aux.u=B.u[k];aux.v=B.v[k];aux.X=X;aux.Y=Y;aux.Z=Z;aux.spec=0;aux.tex=0;aux.ramp=null;aux.ink=0;aux.pw=40;aux.sc=null;aux.un=0;aux.t=0;aux.hatch=1;aux.sss=0;aux.esc=esc;
  p.mat(aux,p);a=aux.nx;b=aux.ny;d=aux.nz;l=1/(sqrt(a*a+b*b+d*d)||1);a*=l;b*=l;d*=l;
  const ao=cl(1-max(0,A1[k]-Z-.004)*4.2,.45,1)*cl(1-max(0,A2[k]-Z-.03)*1.15,.42,1);
  const nl=a*L[0]+b*L[1]+d*L[2],s=nl>-.1?sh(X+a*.03,Y+b*.03,Z+d*.03,.028):0;
  let key=ss(-.12-aux.sss*.15,.98,nl)*mx(.12+aux.sss*.10,1,s),fill=.5+.5*(d*.55+b*.45);
  let k1=cl((key*.86+fill*.20)*ao+aux.tex,0,1.15);
  const R=aux.ramp||p.ramp;
  let t,c0,c1;if(k1<.24){t=ss(0,.24,k1);c0=R[0];c1=R[1]}else if(k1<.66){t=(k1-.24)/.42;t=t*.6+t*t*(3-2*t)*.4;c0=R[1];c1=R[2]}else{t=ss(.66,1.12,k1)*.9;c0=R[2];c1=R[3]}
  let r=mx(c0[0],c1[0],t),g=mx(c0[1],c1[1],t),bl=mx(c0[2],c1[2],t);
  if(aux.sss){const w=exp(-pow((k1-.34)/.13,2))*.055*aux.sss;r+=w;g+=w*.10;bl-=w*.10}
  /* contraluz */
  const rim=pow(1-cl(d,0,1),2.4)*max(0,a*R2[0]+b*R2[1]+d*R2[2]+.25)*ao;r+=rim*.30;g+=rim*.38;bl+=rim*.46;
  if(aux.spec){const h=cl(a*V2[0]+b*V2[1]+d*V2[2],0,1),e=pow(h,aux.pw||40)*aux.spec*mx(.15,1,s)*ao;r+=e*(aux.sc?aux.sc[0]:1);g+=e*(aux.sc?aux.sc[1]:.96);bl+=e*(aux.sc?aux.sc[2]:.86)}
  /* buril: planos paralelos que cortan o volume → as liñas seguen a forma */
  const dk=1-k1;if(aux.hatch>0&&dk>.36){const fr=o.buril||46,ph=(Y*1.0+X*.42-Z*.75)*fr+noi(X*5,Y*5)*1.1,ln=abs(ph-floor(ph)-.5)*2,wd=ss(.36,1.0,dk)*.80*aux.hatch,aa=.20;let ink=ss(wd+aa,wd-aa*.4,ln)*ss(.36,.5,dk)*.42;
   if(dk>.70){const p2=(Y*.9-X*.8+Z*.4)*fr,l2=abs(p2-floor(p2)-.5)*2;ink=max(ink,ss(.50,.18,l2)*ss(.70,.9,dk)*.40*aux.hatch)}
   r=mx(r,TINTA[0]*.8,ink);g=mx(g,TINTA[1]*.8,ink);bl=mx(bl,TINTA[2]*.9,ink)}
  if(aux.ink){r=mx(r,TINTA[0],aux.ink);g=mx(g,TINTA[1],aux.ink);bl=mx(bl,TINTA[2],aux.ink)}
  out[k*4]=r*255;out[k*4+1]=g*255;out[k*4+2]=bl*255;out[k*4+3]=255}
 /* tinta só onde un volume tapa a outro */
 const rr=max(1,Math.round(1.5*esc)),lim=p=>ps[p-1]?ps[p-1].liña??1:1;
 for(let y=rr;y<H-rr;y++)for(let x=rr;x<W-rr;x++){const k=y*W+x,Z=id[k]?z[k]:-9;let e=0;
  for(let j=0;j<4;j++){const kk=k+(j===0?rr:j===1?-rr:j===2?rr*W:-rr*W),q=id[kk]?z[kk]:-9;const df=q-Z;if(df>.05&&id[kk]){const w=ss(.05,.22,df)*lim(id[kk])*(j===0||j===2?.75:1);if(w>e)e=w}}
  if(e>.02){e*=.86;const o4=k*4;out[o4]=mx(out[o4],TINTA[0]*255,e);out[o4+1]=mx(out[o4+1],TINTA[1]*255,e);out[o4+2]=mx(out[o4+2],TINTA[2]*255,e)}}
 /* papel: gran e augada */
 if(!o.senPapel)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const k=(y*W+x)*4,g=1+(noi(x*.9/esc,y*.9/esc)-.5)*.055+(fbm(x*.03/esc,y*.03/esc)-.5)*.10;out[k]*=g;out[k+1]*=g;out[k+2]*=g*.995}
 return out}
return{pinta,rampla,TINTA,hsl2rgb,rgb2hsl,L}
})();
