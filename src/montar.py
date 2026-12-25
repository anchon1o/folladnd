"""Monta index.html: mete a arte, a pel e o taller de retratos entre marcas. Uso: python3 src/montar.py"""
import re,base64,json,pathlib,sys
R=pathlib.Path(__file__).resolve().parent;IDX=R.parent/'index.html';h=IDX.read_text()
b=lambda p,t:f"data:{t};base64,"+base64.b64encode(p.read_bytes()).decode()
def bloque(nome,cont,antes):
    """substitúe o bloque marcado ou insíreo antes de «antes» (última aparición)"""
    global h
    a,z=f'<!--{nome}-->',f'<!--/{nome}-->'
    if a in h:i,j=h.index(a),h.index(z)+len(z);h=h[:i]+a+cont+z+h[j:]
    else:i=h.rindex(antes);h=h[:i]+a+cont+z+'\n'+h[i:]
arte=''.join(f"--a-{p.stem}:url({b(p,'image/webp')});" for p in sorted((R/'arte').glob('*.webp')))
ic=json.loads((R/'arte/siluetas.json').read_text())
g=''.join(f"--g-{k}:url(\"data:image/svg+xml,"+f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'>{v}</svg>".replace('"',"'").replace('#','%23').replace('<','%3C').replace('>','%3E')+'");' for k,v in ic.items())
# marcas: estrela de catro puntas feita a pluma
F="M12 1.5C13.2 7.4 16.4 10.7 22.5 12 16.6 13.2 13.3 16.5 12 22.5 10.8 16.6 7.5 13.3 1.5 12 7.4 10.8 10.7 7.5 12 1.5Z"
def st(fill,stroke,w=1.4,ex=''):return "url(\"data:image/svg+xml,"+f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>{ex}<path d='{F}' fill='{fill}' stroke='{stroke}' stroke-width='{w}' stroke-linejoin='round'/><path d='M12 3.5C11.3 8.6 9 11 4.5 12 9 11.6 11.6 9.6 12 3.5Z' fill='white' opacity='{.0 if fill=='none' else .4}'/></svg>".replace('#','%23').replace('<','%3C').replace('>','%3E')+"\")"
marcas=f"--s-baleiro:{st('none','#6d4a2b')};--s-tinta:{st('#2b1a0e','#2b1a0e')};--s-ouro:{st('#d9a63a','#6b4310')};--s-verde:{st('#4f8a68','#1f4a35')};--s-rubi:{st('#a3211b','#4d0b09')};"
import math,random
def uri(w,h,c):return "url(\"data:image/svg+xml,"+f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {w} {h}' width='{w}' height='{h}' preserveAspectRatio='none'>{c}</svg>".replace('#','%23').replace('<','%3C').replace('>','%3E')+'")'
def pl(P,f,ex=''):return "<path d='M"+'L'.join(f'{x:.1f} {y:.1f}' for x,y in P)+f"Z' fill='{f}' {ex}/>"
def formas():
    """Cómic: viñetas entintadas a pulso. Moderno: facetas de cristal."""
    rnd=random.Random(5);t='#111'
    def vin(fill,grosso=4.5,oco=False,trama=None):
        j=lambda x,y,k=1.6:(x+rnd.uniform(-k,k),y+rnd.uniform(-k,k))
        E=[j(5,7),j(36,3),j(84,6),j(113,3),j(110,34),j(113,82),j(109,108),j(82,112),j(34,108),j(4,111),j(7,80),j(3,35)]
        I=[(x+(grosso if x<60 else -grosso)*rnd.uniform(.6,1.15)*(1 if x<20 or x>100 else 0),y+(grosso if y<60 else -grosso)*rnd.uniform(.6,1.15)*(1 if y<20 or y>100 else 0)) for x,y in E]
        s=pl([(x+6,y+7) for x,y in E],t) if not oco else ''
        if oco:return "<path fill-rule='evenodd' fill='#111' d='M"+'L'.join(f'{x:.1f} {y:.1f}' for x,y in E)+'ZM'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in I)+"Z'/>"
        s+=pl(E,t)+pl(I,fill)
        if trama:s+=''.join(f"<circle cx='{x}' cy='{y}' r='{r:.1f}' fill='{trama}'/>" for x,y,r in[(103,103,1.9),(97,103,1.5),(103,97,1.5),(91,103,1.1),(97,97,1.1),(103,91,1.1),(85,103,.7),(91,97,.7),(97,91,.7),(103,85,.7)])
        return s
    def estoupido(f1,f2,n=13):
        P=lambda R,r,dx=0,dy=0:[(50+dx+math.cos(i*math.pi/n-1.5)*(R*(.9+.1*math.sin(i*2.3)) if i%2==0 else r),50+dy+math.sin(i*math.pi/n-1.5)*(R*(.9+.1*math.sin(i*2.3)) if i%2==0 else r)) for i in range(2*n)]
        return pl(P(45,33,3,4),t)+pl(P(46,33),t)+pl(P(39,30),f1)+pl(P(31,25),f2)
    def cris(luz,base,som,fio=None,oco=False):
        E=[(4,4),(94,4),(116,26),(116,116),(26,116),(4,94)];I=[(7,7),(92.8,7),(113,27.2),(113,113),(27.2,113),(7,92.8)]
        if oco:return "<path fill-rule='evenodd' fill='"+som+"' d='M"+'L'.join(f'{x} {y}' for x,y in E)+'ZM'+'L'.join(f'{x} {y}' for x,y in I)+"Z'/>"+pl([(94,4),(116,4),(116,26)],'#e0533a')+pl([(4,94),(4,116),(26,116)],'#1a1a1a')
        return pl(E,som)+pl(I,base)+pl([(92.8,7),(113,27.2),(97,23)],fio or luz)+pl([(7,92.8),(27.2,113),(23,97)],som)
    def xema(f):
        a=[(50+44*math.cos(i*math.pi/3-math.pi/2),50+44*math.sin(i*math.pi/3-math.pi/2)) for i in range(6)];b=[(50+29*math.cos(i*math.pi/3-math.pi/2),50+29*math.sin(i*math.pi/3-math.pi/2)) for i in range(6)]
        return ''.join(pl([a[i],a[(i+1)%6],b[(i+1)%6],b[i]],f[i]) for i in range(6))+pl(b,f[6])
    es=lambda f,s,w=2:f"<path d='{F}' fill='{f}' stroke='{s}' stroke-width='{w}' stroke-linejoin='round'/>"
    ro=lambda f,s:f"<path d='M12 2L21.5 9 18 21.5 6 21.5 2.5 9Z' fill='{f}' stroke='{s}' stroke-width='1.8' stroke-linejoin='round'/>"
    v=lambda d:''.join(f'--f-{k}:{x};' for k,x in d.items());U=lambda c:uri(120,120,c)
    return 'body[data-theme="comic"]{'+v({'panel':U(vin('#fffdf3',trama='#f7b801')),'placa':U(vin('#fff3bf',4)),'bot':U(vin('#ffffff',4.5)),'verm':U(vin('#d62828',4.5)),'marco':U(vin('',6,True)),'med':uri(100,100,estoupido('#f7b801','#d62828')),'gl':'#fff','o':uri(24,24,es('#fff','#111')),'1':uri(24,24,es('#111','#111')),'2':uri(24,24,es('#f7b801','#111'))})+'}body[data-theme="moderno"]{'+v({'panel':U(cris('#fff','#fafaf8','#d9d9d3','#e0533a')),'placa':U(cris('#fff','#ffffff','#d9d9d3','#1a1a1a')),'bot':U(cris('#fff','#ffffff','#c4c4bd')),'verm':U(cris('#ff9a80','#e0533a','#b53a24')),'marco':U(cris('','','#1a1a1a',None,True)),'med':uri(100,100,xema(['#f58a6e','#d94c33','#a83420','#8f2a18','#c24229','#ff9f86','#e0533a'])),'gl':'#fff','o':uri(24,24,ro('#fff','#a9a9a2')),'1':uri(24,24,ro('#1a1a1a','#1a1a1a')),'2':uri(24,24,ro('#e0533a','#a83420'))})+'}'
f=''.join(f"@font-face{{font-family:'{n}';font-weight:{w};font-style:{s};font-display:swap;src:url({b(R/'fontes'/a,'font/woff2')}) format('woff2')}}" for n,w,s,a in[('Garamond L',400,'normal','eb-garamond-400.woff2'),('Garamond L',400,'italic','eb-garamond-400i.woff2'),('Garamond L','600 700','normal','eb-garamond-700.woff2'),('Cinzel L','400 700','normal','cinzel-700.woff2'),('Fell SC','400 700','normal','im-fell-sc.woff2')])
css=(R/'pel.css').read_text();css=re.sub(r'(^|[},{\s])P (?=[.{hti:#\[])',lambda m:m[1]+'@@ ',css).replace('@@ {','@@{').replace('@@','body:is([data-theme="pergameo"],[data-theme="noite"],[data-theme="cartografo"])')
css+=''.join(f'body[data-theme="{t}"]{{'+''.join(f"--a-{p.stem}:url({b(p,'image/webp')});" for p in sorted((R/'arte'/d).glob('*.webp')))+'}' for t,d in(('noite','noite'),('cartografo','carto')))
css+=f'body[data-theme="noite"]{{--s-baleiro:{st("none","#c9b8d8")};--s-tinta:{st("#c9b8d8","#f3e6cd")}}}'+formas()
bloque('PEL',f'<style>{f}:root{{{arte}{g}{marcas}}}\n{css}</style>','</head>')
bloque('MOTOR','<script id="rtMotor" type="text/plain">'+'\n'.join((R/'figura'/(n+'.js')).read_text() for n in['nucleo','pintor','cabeza','pelo','extras','corpo','fondo'])+'</script>','<script>')
bloque('TALLER','<script>\n'+(R/'figura/editor.js').read_text()+(R/'iconas.js').read_text().replace('/*SILUETAS*/',json.dumps({k:ic[k] for k in['dice-twenty-faces-twenty','visored-helm','crossed-swords','spell-book','knapsack','quill-ink','crown']}))+'</script>','</body>')
bloque('NUBE','<script>\n'+(R/'nube.js').read_text().replace('/*CONDUCIR*/',(R/'conducir.js').read_text())+'</script>','</body>')
IDX.write_text(h);print('index.html',len(h)//1024,'KB')
