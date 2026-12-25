/* ---------- dados: poliedros de verdade, proxectados e sombreados ---------- */
(()=>{const g=(1+Math.sqrt(5))/2,sg=[-1,1],V={
 4:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],6:sg.flatMap(a=>sg.flatMap(b=>sg.map(c=>[a,b,c]))),8:[0,1,2].flatMap(i=>sg.map(s=>[0,1,2].map(j=>j==i?s:0))),
 10:[[0,0,1],[0,0,-1],...Array.from({length:10},(_,i)=>[Math.cos(i*Math.PI/5),Math.sin(i*Math.PI/5),i%2?.1056:-.1056])],
 20:sg.flatMap(a=>sg.flatMap(b=>[[0,a,b*g],[a,b*g,0],[b*g,0,a]])),12:[...sg.flatMap(a=>sg.flatMap(b=>sg.map(c=>[a,b,c]))),...sg.flatMap(a=>sg.flatMap(b=>[[0,a/g,b*g],[a/g,b*g,0],[b*g,0,a/g]]))]};
 V[100]=V[10];const X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],D=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],M=(a,b)=>a.map((x,i)=>x-b[i]),N=a=>{const l=Math.hypot(...a);return a.map(x=>x/l)};
 const caras=P=>{const o=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)for(let k=j+1;k<P.length;k++){let n=X(M(P[j],P[i]),M(P[k],P[i]));if(Math.hypot(...n)<1e-6)continue;n=N(n);let d=D(n,P[i]);if(d<0){n=n.map(x=>-x);d=-d}if(P.some(p=>D(n,p)>d+1e-3)||o.some(f=>D(f.n,n)>.9999))continue;
  const q=P.filter(p=>D(n,p)>d-1e-3),c=[0,1,2].map(t=>q.reduce((s,p)=>s+p[t],0)/q.length),u=N(M(q[0],c)),w=X(n,u);q.sort((a,b)=>Math.atan2(D(M(a,c),w),D(M(a,c),u))-Math.atan2(D(M(b,c),w),D(M(b,c),u)));o.push({n,q,c})}return o};
 const L=N([-.45,.7,.75]);
 for(const f in V){const F=caras(V[f]),z=N(f==4?[.06,.34,1]:f==10||f==100?[.0,.30,1]:f==12||f==20?[.10,.16,1]:[.34,.42,1]);
  /* xira para que unha cara mire case de fronte, cun vértice arriba */
  const a=F[f==10||f==100?F.findIndex(x=>x.n[2]>0):0],up=N(M(f==10||f==100?V[10][0]:a.q[0],a.c)),n=a.n,r=N(X(up,n)),u=X(n,r),base=p=>[D(p,r),D(p,u),D(p,n)];
  const tz=z,tx=N(X([0,1,0],tz)),ty=X(tz,tx),R=p=>{const b=base(p);return[tx[0]*b[0]+tx[1]*b[1]+tx[2]*b[2],ty[0]*b[0]+ty[1]*b[1]+ty[2]*b[2],tz[0]*b[0]+tz[1]*b[1]+tz[2]*b[2]]};
  const T=F.map(x=>({n:R(x.n),q:x.q.map(R),c:R(x.c)})).filter(x=>x.n[2]>.01);let xs=T.flatMap(x=>x.q.map(p=>p[0])),ys=T.flatMap(x=>x.q.map(p=>p[1]));const a0=Math.min(...xs),a1=Math.max(...xs),b0=Math.min(...ys),b1=Math.max(...ys),k=36/Math.max(a1-a0,b1-b0),sx=x=>(20+(x-(a0+a1)/2)*k).toFixed(1),sy=y=>(20-(y-(b0+b1)/2)*k).toFixed(1);
  const fr=T.reduce((m,x)=>x.n[2]>m.n[2]?x:m),tam={4:11,6:15,8:12,10:10,12:12,20:9.5,100:8.5}[f];
  DIESH[f]='<g class="dadoP" stroke-linejoin="round">'+T.map(x=>{const l=Math.max(0,D(x.n,L)),d=x.q.map((p,i)=>(i?'L':'M')+sx(p[0])+' '+sy(p[1])).join('')+'Z',w=l>.62?(l-.62)*.95:0,b=l<.62?(.62-l)*.95:0;return`<path d="${d}" style="fill:var(--dado)" stroke="#2a0b06" stroke-opacity=".55" stroke-width=".7"/><path d="${d}" fill="${w?'#fff3d8':'#1a0508'}" fill-opacity="${(w||b).toFixed(2)}" stroke="none"/>`}).join('')+`<text class="dadoN" x="${sx(fr.c[0])}" y="${(+sy(fr.c[1])+tam*.35).toFixed(1)}" text-anchor="middle" font-size="${tam}" font-family="Cinzel L,Georgia,serif" font-weight="700" fill="#fff0cc" stroke="#2a0b06" stroke-opacity=".6" stroke-width=".5" paint-order="stroke">${f==100?'00':f}</text></g>`}
 document.querySelectorAll('#diceGrid .die').forEach(b=>b.querySelector('svg').innerHTML=DIESH[b.dataset.die]);
})();
/* ---------- siluetas nas lapelas, títulos e teselas (game-icons.net, CC BY 3.0) ---------- */
(()=>{const G=/*SILUETAS*/,N={d20:'dice-twenty-faces-twenty',person:'visored-helm',sword:'crossed-swords',book:'spell-book',bag:'knapsack',quill:'quill-ink',crown:'crown'};
 const sv=(n,s)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 512 512" aria-hidden="true">${G[N[n]]}</svg>`;
 TABS.forEach(([k,,n])=>{document.querySelectorAll(`[data-tab="${k}"] .ic`).forEach(e=>{e.outerHTML=sv(n,22)})});
 const H=[['Vida','heart-organ'],['Puntos de vida','heart-organ'],['Ataques','crossed-swords'],['Maxia','magic-swirl'],['Conxuración','magic-swirl'],['Probas','skills'],['Estados','drama-masks'],['Características','laurels'],['Habilidades','skills'],['Resumo','scroll-unfurled'],['Compañeiros','wolf-head'],['Descanso','campfire'],['Recursos','crystal-ball'],['Espazos','fairy-wand'],['Conxuros','spell-book'],['Bolsa','swap-bag'],['Equipo','light-backpack'],['Carácter','character'],['Aparencia','mirror-mirror'],['Historia','tied-scroll'],['Aliados','round-table'],['Cronista','quill-ink'],['Diario','book-cover'],['Bandexa','rolling-dices']];
 document.querySelectorAll('.panel h2,.tray h2').forEach(h=>{const t=h.textContent.trim(),x=H.find(y=>t.startsWith(y[0]));if(x)h.insertAdjacentHTML('afterbegin',`<i class="gi" style="--i:var(--g-${x[1]})" aria-hidden="true"></i>`)});
 const T=[['Armadura','shield'],['Clase de armadura','shield'],['Iniciativa','sprint'],['Velocidade','walking-boot'],['Competencia','laurels'],['Percepción','third-eye'],['Inspiración','lyre'],['Dados de golpe','heart-shield'],['CD','death-skull'],['Ataque de conxuro','fairy-wand'],['Característica','crystal-ball'],['Espazos','spell-book']];
 document.querySelectorAll('.tile').forEach(e=>{const s=e.querySelector('span');if(!s)return;const x=T.find(y=>s.textContent.trim().startsWith(y[0]));if(x)e.insertAdjacentHTML('afterbegin',`<i class="gi" style="--i:var(--g-${x[1]})" aria-hidden="true"></i>`)});
 if(/[?&]retrato\b/.test(location.search))setTimeout(openRetrato,600);
})();
