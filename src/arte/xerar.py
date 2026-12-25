import numpy as np, cv2, json, io, math, subprocess, cairocffi as cairo
from PIL import Image
J=json.load(open('/home/claude/taller/npm/node_modules/@iconify-json/game-icons/icons.json'))
rng=np.random.default_rng(7)
def ruido(h,w,esc,seed=0):
    """ruído periódico (sen costuras) filtrado en frecuencia"""
    r=np.random.default_rng(seed);f=np.fft.fft2(r.standard_normal((h,w)));y=np.fft.fftfreq(h)[:,None]*h;x=np.fft.fftfreq(w)[None]*w
    q=np.hypot(y*w/h if h<w else y,x);n=min(h,w)/esc;m=np.exp(-((q/n)**2));m[0,0]=0;o=np.real(np.fft.ifft2(f*m));return ((o-o.mean())/o.std()).astype(np.float32)
def icona(n,s,m=0):
    b=J['icons'][n]['body'];svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" color="#000">{b}</svg>'
    p=subprocess.run(['rsvg-convert','-w',str(s-2*m),'-h',str(s-2*m)],input=svg.encode(),capture_output=True).stdout
    a=np.array(Image.open(io.BytesIO(p)).convert('RGBA'))[:,:,3].astype(np.float32)/255;return np.pad(a,m)
def bl(a,s):return cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def dist(m):return cv2.distanceTransform((m>.5).astype(np.uint8),cv2.DIST_L2,5)
def bisel(m,R,p=.5):d=np.clip(dist(m)/R,0,1);return bl(np.sin(d*np.pi/2)**(2*p),1.0)*R
def lerp(a,b,t):return a+(b-a)*t
def ss(a,b,x):x=np.clip((x-a)/(b-a),0,1);return x*x*(3-2*x)
def c(h):return np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255
def luz(h,ramp,k=1.,spec=.5,pw=30,ao=9,extra=None):
    """relevo → cor. ramp: sombra, base, luz"""
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8*k;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8*k;l=1/np.sqrt(gx*gx+gy*gy+1);nx,ny,nz=-gx*l,-gy*l,l
    L=np.array([-.52,-.62,.59]);d=nx*L[0]+ny*L[1]+nz*L[2];a=np.clip(1-np.maximum(0,bl(h,ao)-h)*.10*k,.35,1);t=np.clip(d,0,1)*a
    if extra is not None:t=np.clip(t+extra,0,1)
    t=t[...,None];s,b,w=[c(x) if isinstance(x,str) else x for x in ramp];o=np.where(t<.59,lerp(s,b,ss(.05,.59,t)),lerp(b,w,ss(.59,1,t)))
    H=np.array([-.29,-.35,.89]);H/=np.linalg.norm(H);e=np.clip(nx*H[0]+ny*H[1]+nz*H[2],0,1)**pw*spec*a;return np.clip(o+e[...,None]*np.array([1,.94,.78]),0,1)
OURO=('#4d2c0c','#b98630','#f9e3a0');COIRO=('#0f0704','#3a2115','#8a5a38')
def sobre(b,a,o,m):m=m[...,None];na=m[...,0]+a*(1-m[...,0]);return (o*m+b*(a*(1-m[...,0]))[...,None])/np.maximum(na,1e-4)[...,None],na
def sombra(m,dx,dy,s,op):return bl(np.roll(np.roll(m,dy,0),dx,1),s)*op
def garda(n,o,a=None,q=84):
    im=np.clip(o,0,1)*255
    if a is not None:im=np.dstack([im,np.clip(a,0,1)*255]);Image.fromarray(im.astype(np.uint8),'RGBA').save(n+'.webp',quality=q,alpha_quality=88,method=6)
    else:Image.fromarray(im.astype(np.uint8)).save(n+'.webp',quality=q,method=6)
class Trazo:
    def __init__(s,w,h,ss_=2):s.k=ss_;s.f=cairo.ImageSurface(cairo.FORMAT_A8,w*ss_,h*ss_);s.x=cairo.Context(s.f);s.x.scale(ss_,ss_);s.w,s.h=w,h
    def m(s):
        b=np.frombuffer(bytes(s.f.get_data()),np.uint8).reshape(s.h*s.k,s.f.get_stride())[:,:s.w*s.k].astype(np.float32)/255;return cv2.resize(b,(s.w,s.h),interpolation=cv2.INTER_AREA)
    def cinta(s,P,W):
        """polígono de ancho variable"""
        P=np.array(P,float);t=np.gradient(P,axis=0);t/=np.hypot(*t.T)[:,None]+1e-9;n=np.c_[-t[:,1],t[:,0]];W=np.array(W)[:,None];q=np.r_[P+n*W,(P-n*W)[::-1]];s.x.move_to(*q[0]);[s.x.line_to(*p) for p in q[1:]];s.x.close_path();s.x.fill()
    def folla(s,x,y,a,L,w,dentes=3,cu=.5):
        """folla de acanto: lóbulos ao longo dun nervio curvo"""
        n=46;t=np.linspace(0,1,n);an=a+cu*t*t;px=x+np.cumsum(np.cos(an))*L/n;py=y+np.cumsum(np.sin(an))*L/n
        W=w*np.sin(np.pi*np.minimum(1,t*.94+.06))**.8*(.84+.16*np.abs(np.sin(t*np.pi*dentes+.35)))*(1-t*.30);s.cinta(np.c_[px,py],np.maximum(W,.25));return px[-1],py[-1]
def voluta(T,x,y,a,L,w,cu,ho=1,niv=1):
    """talo que remata en espiral con follas alternas"""
    n=150;t=np.linspace(0,1,n);sg=1 if cu>0 else -1;e=np.maximum(0,(t-.36)/.64);an=a+sg*(abs(cu)*t*1.1+8.6*e**1.7);v=1-.80*e**.75;px=x+np.cumsum(np.cos(an)*v)*L/n;py=y+np.cumsum(np.sin(an)*v)*L/n
    T.cinta(np.c_[px,py],w*(1-.45*t));T.x.arc(px[-1],py[-1],w*1.75,0,7);T.x.fill()
    for i,q in enumerate([.12,.26,.40,.52][:3+niv]):
        k=int(q*n);d=-sg if i%2==0 else sg;T.folla(px[k],py[k],an[k]+d*.75,L*(.30-.05*i)*ho,w*2.1,3,-d*1.5)
    return px,py,an
# ---------- 1. coiro e papel ----------
def coiro():
    n=512;r=np.random.default_rng(3);P=r.random((1500,2))*n;im=np.zeros((n,n),np.uint8);A=np.ones((n*3,n*3),np.uint8)
    for x,y in P:
        for i in range(3):
            for j in range(3):A[int(y)+j*n,int(x)+i*n]=0
    d=cv2.distanceTransform(A,cv2.DIST_L2,5)[n:2*n,n:2*n];h=-np.minimum(d,11)*.22;h=bl(np.pad(h,8,'wrap'),1.1)[8:-8,8:-8];h=h*(1+.35*ruido(n,n,60,4))+ruido(n,n,4,5)*.16+ruido(n,n,120,9)*.5
    o=luz(np.pad(h,16,'wrap'),('#0c0604','#2c1910','#6d452b'),1.3,.12,14)[16:-16,16:-16];o*=(1+.10*ruido(n,n,150,8))[...,None];garda('coiro',o,q=70)
def papel():
    n=768;g=ruido(n,n,2.2,1)*.010+ruido(n,n,7,2)*.010+ruido(n,n,40,3)*.014+ruido(n,n,190,4)*.022
    f=np.zeros((n,n),np.float32);r=np.random.default_rng(5)
    for _ in range(420):
        x,y=r.random(2)*n;a=r.random()*6.28;L=r.uniform(8,34);p=[]
        for k in range(7):p.append((x,y));a+=r.normal()*.25;x+=math.cos(a)*L/7;y+=math.sin(a)*L/7
        for dx in(-n,0,n):
            for dy in(-n,0,n):cv2.polylines(f,[np.int32((np.array(p)+[dx,dy])*8)],False,float(r.choice([-1,1])),1,cv2.LINE_AA,3)
    g+=bl(np.pad(f,4,'wrap'),.7)[4:-4,4:-4]*.022;b=c('#ecdcb4');o=b+g[...,None]*np.array([1,1.12,1.5]);garda('papel',o,q=62)
# ---------- 2. esquina, marco, cartelas ----------
def esquina():
    s=300;T=Trazo(s,s)
    voluta(T,20,26,.02,250,5.2,.62);voluta(T,26,20,math.pi/2-.02,250,5.2,-.62)
    voluta(T,40,40,.78-.35,120,3.6,-1.0,.9);voluta(T,40,40,.78+.35,120,3.6,1.0,.9)
    T.folla(24,24,.785,112,16,4,0);m=T.m();m=np.maximum(m,0)
    h=bisel(m,6);h+=ruido(s,s,5,2)*.10;o=luz(h,OURO,1.7,.55,26,6);a=np.zeros((s,s),np.float32);o,a=sobre(np.zeros((s,s,3))+c('#2a1408'),sombra(m,3,4,3,.45),o,m);garda('esquina',o[:270,:270],a[:270,:270])
def marco():
    W,H=560,664;B=66;y,x=np.mgrid[0:H,0:W].astype(np.float32);d=np.minimum(np.minimum(x-22,W-23-x),np.minimum(y-22,H-23-y));m=((d>0)&(d<B-18)).astype(np.float32);u=d/(B-18)
    p=np.interp(u,[0,.10,.20,.30,.46,.62,.70,.80,.90,1],[0,10,11,4,9,10,3,3.5,7,0]).astype(np.float32)
    s1=np.where(np.minimum(x-22,W-23-x)<np.minimum(y-22,H-23-y),y,x)
    per=np.abs(np.mod(s1,13)-6.5);be=((u>.68)&(u<.86));p+=be*np.sqrt(np.maximum(0,1-(per/6)**2-((u-.77)/.10)**2))*7
    fo=np.mod(s1,34)/34;p+=((u>.30)&(u<.66))*np.sin(np.clip((u-.30)/.36,0,1)*np.pi)*(np.abs(np.sin((fo+np.abs(u-.48)*1.6)*np.pi))**.6)*4.5
    h=bl(p*m,.9)
    T=Trazo(W,H)
    def cant(fx,fy):
        T.x.save();T.x.translate(0 if fx>0 else W,0 if fy>0 else H);T.x.scale(fx,fy);voluta(T,20,30,-.10,150,6.0,.85);voluta(T,30,20,math.pi/2+.10,150,6.0,-.85);T.folla(12,12,.785,98,19,4,0);T.x.restore()
    for f in((1,1),(-1,1),(1,-1),(-1,-1)):cant(*f)
    for sy,yy in((1,20),(-1,H-20)):
        for sx in(1,-1):T.x.save();T.x.translate(W/2,yy);T.x.scale(sx,sy);voluta(T,0,16,.10,96,4.8,-.9);T.folla(0,4,.55,56,11,3,-.5);T.x.restore()
        T.x.save();T.x.translate(W/2,yy);T.x.scale(1,sy);T.folla(0,-14,math.pi/2,64,15,4,0);T.x.restore()
    m2=T.m();h2=bisel(m2,8);M=np.maximum(m,m2);h=np.where(m2>.5,10+h2*1.35,h);h=bl(h,.7)+ruido(H,W,5,2)*.10
    o=luz(h,OURO,1.35,.55,26,7,extra=-.10*np.clip(ruido(H,W,26,6),0,2)*.6);g=np.zeros((H,W,3))+c('#1d0d05');o,a=sobre(g,np.clip(sombra(M,4,6,6,.6),0,1),o,M);garda('marco',o,a,86)
def cartela():
    """cartela de coiro recortado con volutas: fondo das características"""
    W,H=360,430;T=Trazo(W,H);X=T.x
    pts=[(180,58),(250,40),(292,66),(330,60),(338,110),(318,150),(334,206),(322,270),(334,318),(306,352),(262,360),(222,392),(180,416)]
    P=pts+[(360-a,b) for a,b in pts[::-1][1:-1]];n=len(P);X.move_to(*[(P[0][i]+P[-1][i])/2 for i in(0,1)])
    for i in range(n):
        a=P[i];b=P[(i+1)%n];X.curve_to(*a,*a,(a[0]+b[0])/2,(a[1]+b[1])/2)
    X.close_path();X.fill();m=T.m();d=dist(m)
    h=np.interp(d,[0,3,9,13,16,20,24,60],[0,6,7,2.5,2.5,5,3.5,4.3]).astype(np.float32);h=bl(h,.9)
    T2=Trazo(W,H)
    for sx in(1,-1):
        T2.x.save();T2.x.translate(180,0);T2.x.scale(sx,1);voluta(T2,96,56,.05,86,4.6,1.05);voluta(T2,146,300,1.75,84,4.4,.95);voluta(T2,20,404,-.42,92,4.4,-.8);T2.folla(148,118,1.9,56,10,3,-.4);T2.x.restore()
    T2.folla(180,424,-math.pi/2,58,13,4,0);m2=T2.m();pa=ruido(H,W,3,3)*.05+ruido(H,W,40,5)*.08
    dentro=luz(h+pa,('#8a6a3c','#efe0b8','#fffaf0'),1.1,.05,8,6);dentro*=lerp(1,.80,ss(70,18,d))[...,None];ouro=luz(h,OURO,1.5,.5,24,5)
    o=np.where((d<17)[...,None],ouro,dentro);o,a=sobre(np.zeros((H,W,3))+c('#2a1408'),sombra(np.maximum(m,m2),3,5,5,.50),o,m);o,a=sobre(o,a,luz(bisel(m2,6)*1.1,OURO,1.6,.5,24,5),m2);garda('cartela',o,a,82)
def medalla(n,ic,cor,s=200):
    """medallón de esmalte con besta en relevo dourado"""
    y,x=np.mgrid[0:s,0:s].astype(np.float32);X=(x-s/2+.5);Y=(y-s/2+.5);an=np.arctan2(Y,X);r=np.hypot(X,Y);R=s*.425*(1+.055*np.cos(an*8)-.02*np.cos(an*16));m=np.clip(R-r+.5,0,1);d=R-r
    h=np.interp(d,[0,3,8,12,15,40],[0,6,7,1.5,.8,1.6]).astype(np.float32);h+=((d>15)&(d<24))*np.maximum(0,np.sin(an*48))*.0
    b=c(cor);es=luz(h+ruido(s,s,14,4)*.10,(b*.30,b,np.clip(b*1.35+.16,0,1)),1.1,.35,18,10);ra=(np.cos(an*32)>.0)*ss(16,40,d)*.10;es*=(1-ra)[...,None];ou=luz(h,OURO,1.6,.55,24,5);o=np.where((d<14)[...,None],ou,es)
    i=icona(ic,s,int(s*.20));sh=sombra(i,3,4,3,.65);o*=(1-sh)[...,None];hi=bisel(i,9)*1.25+ruido(s,s,5,3)*.09;o=lerp(o,luz(hi,('#5a350f','#d6a23e','#fff3c4'),1.55,.6,22,5),i[...,None]);o,a=sobre(np.zeros((s,s,3))+c('#1d0d05'),sombra(m,2,4,4,.55),o,m);garda('m-'+n,o,a,84)
# ---------- 3. lacre, moedas, tubo de vida ----------
def lacre():
    s=300;y,x=np.mgrid[0:s,0:s].astype(np.float32);X=x-s/2;Y=y-s/2;an=np.arctan2(Y,X);r=np.hypot(X,Y);R=122+7*np.sin(an*3+1)+5*np.sin(an*5+2.2)+4*np.sin(an*9+.4)+2.5*np.sin(an*14)
    m=np.clip(R-r+.5,0,1);d=R-r;h=np.interp(d,[0,8,20,30,34,60],[0,12,15,12,6.5,7]).astype(np.float32);h+=ruido(s,s,34,2)*.7+ruido(s,s,9,3)*.18;q=int(s*.27);i=icona('dice-twenty-faces-twenty',s,q);h=bl(h,1.3)+bisel(i,5)*1.25
    o=luz(h,('#2a0504','#8e1a16','#f0785e'),1.15,.75,34,12);o,a=sobre(np.zeros((s,s,3))+c('#120503'),sombra(m,4,8,8,.6),o,m);garda('lacre',o,a,86)
def moeda(n,ic,ramp,seed):
    s=190;y,x=np.mgrid[0:s,0:s].astype(np.float32);X=x-s/2+.5;Y=y-s/2+.5;an=np.arctan2(Y,X);r=np.hypot(X,Y);q=np.random.default_rng(seed).random(6)*6.28;R=82+1.8*np.sin(an*2+q[0])+1.4*np.sin(an*3+q[1])+1.0*np.sin(an*7+q[2])+.7*np.sin(an*13+q[3])
    m=np.clip(R-r+.5,0,1);d=R-r;h=np.interp(d,[0,3,8,11,13,60],[0,5,5.5,3,2.5,3.2]).astype(np.float32);h+=((d>12)&(d<20))*np.sqrt(np.maximum(0,1-(np.mod(an*82/8.6,1)-.5)**2*5-((d-16)/4)**2))*3.2
    i=icona(ic,s,int(s*.27));h+=bisel(i,7)*1.1;h=bl(h,.8)+ruido(s,s,26,seed)*.30+ruido(s,s,3,seed+1)*.03;o=luz(h,ramp,1.5,.6,24,6);o,a=sobre(np.zeros((s,s,3))+c('#1d0d05'),sombra(m,3,5,4,.5),o,m);garda('x-'+n,o,a,82)
def tubo():
    W,H=420,72;y,x=np.mgrid[0:H,0:W].astype(np.float32);Y=(y-H/2+.5);u=np.minimum(x,W-1-x);R=np.interp(u,[0,4,14,22,30,38,46,54,60,W],[8,16,22,31,31,25,29,29,21,21]);m=np.clip(R-np.abs(Y)+.5,0,1);co=(u<61);ci=np.sqrt(np.maximum(0,1-(Y/np.maximum(R,1))**2))*R
    h=bl(ci*.85,1);o=luz(h,OURO,1.2,.6,26,6);vid=np.zeros((H,W,3))+1.;av=np.zeros((H,W),np.float32);t=np.abs(Y)/21
    av=np.where(co,m,np.where(t<=1,ss(.78,1,t)*.75+ss(.10,0,np.abs(Y/21+.52))*.55,0)).astype(np.float32);cv=np.where((np.abs(Y/21+.52)<.12)[...,None],1.,np.zeros((H,W,3))+c('#5a3a1a'));o=np.where(co[...,None],o,cv);garda('tubo',o,av,86)
# ---------- 4. marcos finos (border-image) ----------
def placa():
    """placa de latón con esquinas entalladas para as teselas"""
    W,H=300,220;y,x=np.mgrid[0:H,0:W].astype(np.float32);dx=np.minimum(x,W-1-x)-5;dy=np.minimum(y,H-1-y)-5;d=np.minimum(dx,dy);k=np.hypot(dx+2,dy+2)-22;d=np.minimum(d,k);m=np.clip(d+.5,0,1)
    h=np.interp(d,[0,3,7,10,12,15,18,60],[0,5,5,1.5,1.5,3.4,1.5,1.5]).astype(np.float32);h=bl(h,.7);ou=luz(h,OURO,1.6,.5,24,5);pa=luz(h+ruido(H,W,3,3)*.05,('#9a7a48','#f0e2bc','#fffaf0'),1.1,.05,8,6)*lerp(1,.88,ss(46,16,d))[...,None]
    o=np.where((d<10.5)[...,None],ou,pa);T=Trazo(W,H)
    for fx in(1,-1):
        for fy in(1,-1):T.x.save();T.x.translate(0 if fx>0 else W,0 if fy>0 else H);T.x.scale(fx,fy);T.x.arc(11,11,6.5,0,7);T.x.fill();T.folla(13,13,.785,38,7.5,3,0);T.x.restore()
    m2=T.m();o,a=sobre(np.zeros((H,W,3))+c('#2a1408'),sombra(np.maximum(m,m2),2,3,3,.45),o,m);o,a=sobre(o,a,luz(bisel(m2,5)*1.2,OURO,1.6,.55,24,4),m2);garda('placa',o,a,84)
def cadro():
    """marco impreso en tinta para os bloques: filete duplo e nós entrelazados"""
    W=H=360;T=Trazo(W,H,3);X=T.x;X.set_line_width(2.2);X.rectangle(17,17,W-34,H-34);X.stroke();X.set_line_width(.9);X.rectangle(23,23,W-46,H-46);X.stroke()
    X.set_operator(cairo.OPERATOR_CLEAR)
    for cx in(0,W):
        for cy in(0,H):X.rectangle(cx-52,cy-52,104,104);X.fill()
    X.set_operator(cairo.OPERATOR_OVER)
    for fx in(1,-1):
        for fy in(1,-1):
            X.save();X.translate(0 if fx>0 else W,0 if fy>0 else H);X.scale(fx,fy)
            for w,op in((6.2,cairo.OPERATOR_OVER),(3.0,cairo.OPERATOR_CLEAR)):
                X.set_line_width(w);X.set_operator(op);X.set_line_cap(cairo.LINE_CAP_BUTT)
                X.move_to(54,20);X.curve_to(30,20,8,16,12,34);X.curve_to(16,50,44,40,40,16);X.curve_to(38,4,20,6,20,30);X.line_to(20,54);X.stroke()
            X.set_operator(cairo.OPERATOR_OVER);T.folla(27,27,.785,24,5,3,0);X.restore()
    m=T.m();m*=np.clip(.92+.10*ruido(H,W,5,3),.55,1);garda('cadro',np.zeros((H,W,3))+c('#6b2a1e'),m*.80,80)
def beira():
    """bordo de papel feito a man, queimado"""
    s=600;b=60;y,x=np.mgrid[0:s,0:s].astype(np.float32);d=np.minimum(np.minimum(x,s-1-x),np.minimum(y,s-1-y));e=9+ruido(s,s,26,2)*2.6+ruido(s,s,7,3)*1.3+ruido(s,s,3,4)*.5;q=d-e;m=np.clip(q*.8,0,1);o=np.zeros((s,s,3))+c('#ecdcb4');o+=(ruido(s,s,5,6)*.012)[...,None]
    k=np.exp(-np.maximum(q,0)/(5+2*np.clip(ruido(s,s,40,8),-1,2)));o=lerp(o,c('#7a4a22'),(k*.80)[...,None]);k2=np.exp(-np.maximum(q,0)/26);o=lerp(o,c('#b98a4e'),(k2*.42)[...,None]);o,a=sobre(np.zeros((s,s,3)),sombra(m,0,3,3,.55),o,m);garda('beira',o,a,72)
def filete():
    W,H=560,40;T=Trazo(W,H,3);t=np.linspace(0,1,120);T.cinta(np.c_[t*W*.98+2,20+3.5*np.sin(t*13)*(1-t)],1.7*(1-t)**.7+.35)
    for i,q in enumerate(np.linspace(.03,.62,11)):s=1 if i%2 else -1;T.folla(q*W,20+3.5*math.sin(q*13)*(1-q),s*.72,34*(1-q*.75),5.2*(1-q*.6),3,-s*.8)
    garda('filete',np.zeros((H,W,3)),T.m(),70)
def boton(n,ramp):
    W,H=240,96;y,x=np.mgrid[0:H,0:W].astype(np.float32);u=np.minimum(x,W-1-x);v=np.minimum(y,H-1-y);e=5+np.interp(np.abs(y-H/2),[0,9,20,34,48],[0,5,9,3,9]);d=np.minimum(u-e+3,v-6-1.6*np.cos(np.clip(u,0,46)/46*np.pi)*0);k=np.hypot(np.maximum(u-4,0),np.maximum(v-4,0))-16;d=np.minimum(d,k);m=np.clip(d+.5,0,1)
    h=np.interp(d,[0,4,7,9,40],[0,6,6,4.6,6.5]).astype(np.float32);h=bl(h,.9)+ruido(H,W,30,4)*.12+ruido(H,W,2.5,5)*.06;o=luz(h,ramp,1.35,.35,20,8);o,a=sobre(np.zeros((H,W,3))+c('#1d0d05'),sombra(m,1,4,3,.5),o,m);garda(n,o,a,82)
def cinta():
    """marcapáxinas de tea para a lapela activa"""
    W,H=320,130;y,x=np.mgrid[0:H,0:W].astype(np.float32);cu=ss(26,0,np.minimum(x,W-1-x));fin=H-6-20*(1-np.abs(np.mod(x/W*5,1)-.5)*2)*1.0;m=((y<fin)).astype(np.float32);m=bl(m,.7);h=6*np.sin(x/W*np.pi)+1.6*np.sin(x/17+np.sin(y/30))*ss(0,H,y)+np.mod(x+y,4)*.10
    o=luz(h.astype(np.float32),('#3a0b0a','#7e1c18','#c0483a'),.9,.10,10,8);bo=(np.abs(np.minimum(x,W-1-x)-10)<2.2)|(np.abs(fin-y-9)<2.2);o=np.where(bo[...,None],luz((np.mod(x+y,6)*.7).astype(np.float32),OURO,1,.3,20),o);o,a=sobre(np.zeros((H,W,3)),sombra(m,0,4,4,.45),o,m);garda('cinta',o,a,80)
def panorama():
    W,H=1500,330;y,x=np.mgrid[0:H,0:W].astype(np.float32);tin=np.zeros((H,W),np.float32);cor=np.zeros((H,W,3),np.float32)+c('#6b4a2c');al=np.zeros((H,W),np.float32)
    def liña(ph,w):return ss(w+.16,w-.06,np.abs(ph-np.floor(ph)-.5)*2)
    # ceo a buril
    n=ruido(H,W,60,11);nub=ss(.25,1.1,ruido(H,W,46,12)+.2);sk=liña(y/7+n*.5,.30)*ss(230,20,y)*.32*(1-nub*.95);al=sk
    def monte(base,amp,seed,ton,dens,picos):
        nonlocal al
        r=np.random.default_rng(seed);xs=np.sort(r.random(picos)*1.1-.05)*W;pk=np.zeros(W,np.float32)-999;pid=np.zeros(W)
        for k,p in enumerate(xs):
            h=amp*r.uniform(.45,1);w=h*r.uniform(1.3,1.9);v=h*(1-np.abs(np.arange(W)-p)/w);m=v>pk;pk[m]=v[m];pid[m]=p
        q=np.random.default_rng(seed+1)
        def r1(sg):
            v=bl(q.standard_normal((1,W+200)).astype(np.float32),sg)[0][100:-100];return v/v.std()
        rg=np.abs(r1(16))*amp*.085+np.abs(r1(6))*amp*.036+r1(2)*amp*.013;top=base-pk-rg;d=y-top[None];ins=d>0
        ix=np.clip(x+ruido(H,W,10,seed+7)*9,0,W-1).astype(int);cr=pid[ix]+ruido(H,W,9,seed+3)*9+d*.16*np.sin(d/11+seed);rug=ss(.35,1.0,ruido(H,W,7,seed+5)+.6*np.sin((x-cr)*.16+d*.05));som=np.clip(ss(-3,5,x-cr)*.92+rug*.42*ss(4,40,d),0,1)
        lum=1-som*.75;ph=(x*.30+y*.95+ruido(H,W,30,seed+4)*3)/dens;l1=liña(ph,.10+.62*som);l2=liña((x*1.0-y*.35)/(dens*1.2),.40)*som*.55
        ink=np.maximum(l1*(.20+.75*som),l2)*ton;ink=np.maximum(ink,ss(2.4,.4,np.abs(d))*ton);fade=ss(150,15,d);al=np.where(ins,ink*(.35+.65*fade),al)
    monte(215,150,5,.42,5.2,9);monte(250,140,9,.62,4.8,8)
    def silu(n,cx,by,s,t):
        nonlocal al
        i=icona(n,s);x0,y0=int(cx-s/2),int(by-s);sub=al[y0:y0+s,x0:x0+s];yy,xx=np.mgrid[0:s,0:s];h=liña((xx*.9+yy)/3.4,.62)*.55+.42;sub[:]=np.where(i>.5,h*t,sub*(1-bl(i,2)*.8))
    silu('elven-castle',1130,240,118,.95);monte(292,92,21,.80,4.4,10)
    # bosque
    r=np.random.default_rng(4);T=Trazo(W,H,2)
    for k in range(170):
        px=r.random()*W;b=300+r.random()*22+10*math.sin(px/90);hh=r.uniform(16,42)
        for j in range(5):q=j/5;T.x.move_to(px,b-hh*(1-q*.62));T.x.line_to(px-hh*(.10+.17*q),b-hh*(.72-q*.60));T.x.line_to(px+hh*(.10+.17*q),b-hh*(.72-q*.60));T.x.close_path();T.x.fill()
    f=T.m();al=np.where(f>.5,.55+.40*liña((x+y*.5)/3.2,.5),al)
    i=icona('wyvern',84);i=i[:,::-1];sub=al[24:108,790:874];sub[:]=np.maximum(sub*(1-bl(i,2)),i*.80)
    for bx,byy,bs in((430,78,9),(468,64,7),(505,86,6),(980,60,7)):
        for sx in(1,-1):cv2.ellipse(al,(bx+sx*bs,byy),(bs,int(bs*.6)),0,200 if sx<0 else 190,350 if sx<0 else 340,.7,1,cv2.LINE_AA)
    al*=ss(0,60,y)*ss(H-1,H-40,y)*ss(0,90,x)*ss(W-1,W-90,x);col=lerp(c('#8a5f38'),c('#4a2f1c'),np.clip(al,0,1)[...,None]);garda('panorama',col,al*.80,64)
if __name__=='__main__':
    import sys
    panorama()
    if len(sys.argv)>1:sys.exit()
    coiro();papel();esquina();marco();cartela()
    for n,i,k in[('for','minotaur','#8c1f1a'),('des','fox','#2f6a3a'),('con','bear-head','#8a4a18'),('int','owl','#1f4f7a'),('sab','snake-spiral','#5a2f74'),('car','lion','#a3701a')]:medalla(n,i,k)
    lacre();CU=('#3a1608','#a65a30','#f7c39a');AG=('#33363c','#a2a6ac','#ffffff');EL=('#3d3a14','#a89c50','#fbf4c0');AU=('#4d2c0c','#c8942f','#fff0a8');PL=('#2c3340','#9aa8ba','#ffffff')
    for n,i,r,s in[('pc','acorn',CU,1),('pp','stag-head',AG,2),('pe','raven',EL,3),('po','crown',AU,4),('pl','dragon-head',PL,5)]:moeda(n,i,r,s)
    tubo();placa();cadro();beira();filete();boton('bot-ouro',('#4d2c0c','#c79a48','#fbeab4'));boton('bot-lacre',('#2a0504','#7e1a16','#d8604c'));boton('bot-oso',('#6d5330','#e6d3a4','#fffaf0'));cinta()
