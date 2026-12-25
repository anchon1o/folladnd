"""Variantes de cor da arte en relevo para os temas Noite e Cartógrafo. Uso: python3 src/arte/temas.py"""
import numpy as np,cv2,pathlib
from PIL import Image
D=pathlib.Path(__file__).resolve().parent
c=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255
def rampa(L,cs):
    x=np.linspace(0,1,len(cs));cs=np.array([c(k) for k in cs]);return np.dstack([np.interp(L,x,cs[:,i]) for i in range(3)])
def le(n):
    a=np.asarray(Image.open(D/(n+'.webp')).convert('RGBA')).astype(np.float32)/255;return a[...,:3],a[...,3]
def papelM(o,suave):
    """1 = papel ou óso; 0 = ouro e tinta"""
    mx=o.max(2);S=(mx-o.min(2))/np.maximum(mx,1e-3);m=np.clip((.52-S)/.14,0,1)*np.clip((mx-.5)/.18,0,1)
    if suave:m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((suave,suave)));m=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3))),(0,0),1.1)
    return m[...,None]
T={'noite':dict(papel=['#0c0a1c','#1b1636','#2a2350','#3b3268'],ouro=1,coiro=['#04040c','#131228','#2c2850'],oso=['#120d26','#352b62','#5b4d92','#8c7cc4'],q=.62),
   'carto':dict(papel=['#5a7480','#a9bcbc','#d3dcd4','#eef1e6'],ouro=0,coiro=['#04121c','#0e2e42','#2c6076'],oso=['#4a6470','#a6bcbd','#dbe5de','#f8faf2'],q=1)}
bronce=['#0e1c22','#3b4a42','#8b6a3c','#d49a62','#ffe6c4']
for t,k in T.items():
    for n,s in[('papel',0),('beira',0),('cartela',5),('placa',5),('bot-oso',0),('coiro',0),('bot-ouro',0),('marco',0),('esquina',0)]:
        if k['ouro'] and n in('bot-ouro','marco','esquina'):continue
        o,a=le(n);L=o@np.array([.3,.59,.11],np.float32)
        if n=='coiro':r=rampa(np.clip(L*3.2,0,1),k['coiro'])
        elif n in('papel','beira'):
            r=rampa(np.clip((L-.35)/.6,0,1)if t=='noite' else np.clip((L-.3)/.62,0,1),k['papel'])
        elif n=='bot-oso':r=rampa(np.clip((L-.15)/(1.15 if t=='noite' else .8),0,1),k['oso'])
        elif n in('bot-ouro','marco','esquina'):r=rampa(np.clip(L*1.08,0,1),bronce)
        else:
            m=papelM(o,s);p=rampa(np.clip((L-.35)/.6,0,1),k['papel']);g=o if k['ouro'] else rampa(np.clip(L*1.08,0,1),bronce);r=p*m+g*(1-m)
        im=Image.fromarray((np.clip(np.dstack([r,a]) if n not in('papel','coiro') else r,0,1)*255).astype(np.uint8))
        if n in('coiro','papel'):im=im.resize((384,384),Image.LANCZOS)
        (D/t).mkdir(exist_ok=True);im.save(D/t/(n+'.webp'),quality=78,alpha_quality=80,method=6)
