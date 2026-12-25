/* 수학 도우미: 난수, 문제 형식, 그림 */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), P=a=>a[R(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a*b/gcd(a,b);
const fx=(x,d=4)=>String(+x.toFixed(d)), cm=n=>String(n).replace(/\B(?=(\d{3})+(?!\d)(?!.*\.))/g,',');
const rng=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
/* 조사: 숫자·한글 끝소리에 맞춤 */
function jo(x,p){x=String(x);const c=x.replace(/[^0-9가-힣a-zA-Z]/g,'').slice(-1);let b=false,l=false;
  if(/[0-9]/.test(c)){b='013678'.includes(c);l='178'.includes(c)}else if(/[가-힣]/.test(c)){const k=(c.charCodeAt(0)-0xAC00)%28;b=k>0;l=k===8}
  const m={'은':['은','는'],'이':['이','가'],'을':['을','를'],'과':['과','와'],'으로':['으로','로'],'이에요':['이에요','예요']}[p];
  if(p==='으로')return x+(b&&!l?'으로':'로');return x+(b?m[0]:m[1])}
const fr=(n,d,w)=>`<span class="fr">${w?`<b>${w}</b>`:''}<i><u>${n}</u><s>${d}</s></i></span>`;
const mix=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;if(d===1)return String(n);const w=Math.floor(n/d);return fr(n%d,d,w||'')};
const plain=(n,d)=>d===1?String(n):fr(n,d);
/* 문제 형식 */
const N=(q,a,o={})=>({k:'num',q,a:String(a),...o});
const M=(q,a,w,o={})=>{a=String(a);const ws=[...new Set(w.map(String))].filter(x=>x!==a).slice(0,o.n||3);return{k:'mc',q,a,o:o.keep?rng(0,0)&&[...new Set([...w.map(String),a])].sort((x,y)=>o.keep.indexOf(x)-o.keep.indexOf(y)):shuf([a,...ws]),...o,n:0,keep:0}};
const FL=(q,f,o={})=>({k:'in',q,f:f.map(x=>({l:x[0]||'',a:String(x[1]),u:x[2]||''})),...o});
const FR=(q,n,d,o={})=>{const g=gcd(n,d);n/=g;d/=g;if(d===1)return N(q,n,o);const w=o.im?0:Math.floor(n/d);const r=n-w*d;return{k:'fr',q,w,n:r,d,...o,note:o.im?'기약분수로':w?'기약분수인 대분수로':'기약분수로'}};
const near=(a,s=1)=>shuf([a+s,a-s,a+2*s,a-2*s,a+10*s,a-10*s].filter(x=>x>0&&x!==a));
const CMP=(l,r,v,o={})=>M(`${o.pre||'○ 안에 알맞은 것은?'}<div class="eq">${l} <em>○</em> ${r}</div>`,v>0?'&gt;':v<0?'&lt;':'=',['&gt;','=','&lt;'],{keep:['&gt;','=','&lt;'],...o});
const E=s=>`<div class="eq">${s}</div>`, BX='<em>□</em>';
/* 그림 */
const C=['#ff7a6b','#ffb72e','#4fc26a','#4aa3ff','#9a7bff','#ff8fc2','#26bfb5'];
const sv=(w,h,b,c='')=>`<svg class="fig ${c}" viewBox="0 0 ${w} ${h}" style="aspect-ratio:${w}/${h};--w:${w/10}rem">${b}</svg>`;
const T=(x,y,t,s=20,c='#5b4636',a='middle')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="${a}" dominant-baseline="central">${t}</text>`;
const L_=(x1,y1,x2,y2,c='#5b4636',w=3,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${d?`stroke-dasharray="${d}"`:''}/>`;
const PG=(p,f='#ffe3a8',s='#e08b1f',w=4)=>`<polygon points="${p.map(a=>a.map(v=>+v.toFixed(1)).join()).join(' ')}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"/>`;
const pics=(n,k,cross=0)=>`<div class="pics">${rng(1,k).map(i=>`<img src="img/${n}.webp" class="${i>k-cross?'x':''}" alt="">`).join('')}</div>`;
function blocks10(n){const h=Math.floor(n/100),t=Math.floor(n/10)%10,o=n%10;let x=6,b='';
  const cube=(x,y,s,c)=>`<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="2.5" fill="${c}" stroke="#fff" stroke-width="1"/>`;
  for(let i=0;i<h;i++){for(let r=0;r<10;r++)for(let c=0;c<10;c++)b+=cube(x+c*8,20+r*8,8,'#ffb72e');x+=90}
  for(let i=0;i<t;i++){for(let r=0;r<10;r++)b+=cube(x,10+r*10,10,'#4aa3ff');x+=17}
  x+=8;for(let i=0;i<o;i++)b+=cube(x+Math.floor(i/5)*20,14+(i%5)*20,16,'#ff7a6b');if(o)x+=o>5?42:22;
  return sv(Math.max(x+4,60),116,b)}
function tenframe(n){let b='';const f=Math.ceil(n/10)||1;for(let k=0;k<f;k++)for(let i=0;i<10;i++){const x=10+k*230+(i%5)*42,y=10+Math.floor(i/5)*42,on=k*10+i<n;b+=`<rect x="${x}" y="${y}" width="40" height="40" rx="8" fill="#fff" stroke="#e2c9a0" stroke-width="2"/>`+(on?`<circle cx="${x+20}" cy="${y+20}" r="15" fill="url(#g${k%4})"/>`:'')}return sv(f*230,104,b)}
function clock(h,m){let b=`<circle cx="100" cy="100" r="94" fill="url(#gw)" stroke="#4aa3ff" stroke-width="10"/>`;
  for(let i=1;i<=60;i++){const a=i*6*Math.PI/180,r=i%5?83:79;b+=L_(100+86*Math.sin(a),100-86*Math.cos(a),100+r*Math.sin(a),100-r*Math.cos(a),'#a5876a',i%5?1:3);if(i%5===0)b+=T(100+66*Math.sin(a),100-66*Math.cos(a),i/5,19)}
  const H=(h%12+m/60)*30*Math.PI/180,Mn=m*6*Math.PI/180;
  return sv(200,200,b+L_(100,100,100+38*Math.sin(H),100-38*Math.cos(H),'#5b4636',9)+L_(100,100,100+60*Math.sin(Mn),100-60*Math.cos(Mn),'#ff5f57',5)+'<circle cx="100" cy="100" r="7" fill="#5b4636"/>')}
function ruler(a,b,max=10){const s=42;let o=`<rect x="4" y="52" width="${max*s+32}" height="52" rx="8" fill="#ffe39a" stroke="#e0a52a" stroke-width="3"/>`;
  for(let i=0;i<=max*10;i++){const x=20+i*s/10;o+=L_(x,54,x,i%10?(i%5?62:68):76,'#8a6420',i%10?1:2)}for(let i=0;i<=max;i++)o+=T(20+i*s,90,i,16);
  return sv(max*s+40,112,o+`<rect x="${20+a*s}" y="22" width="${(b-a)*s}" height="22" rx="10" fill="url(#g3)"/>`)}
function numline(a,b,st,mark,lab=()=>1){const n=Math.round((b-a)/st),w=520/n;let o=L_(20,40,560,40,'#5b4636',4);for(let i=0;i<=n;i++){const x=30+i*w,v=fx(a+i*st);o+=L_(x,30,x,50);o+=v===String(mark)?`<rect x="${x-20}" y="58" width="40" height="32" rx="8" fill="#fff3c4" stroke="#ffb72e" stroke-width="3"/>`+T(x,75,'?',20,'#e08b1f'):lab(i)?T(x,74,v,17):''}return sv(580,96,o)}
function fbar(n,d,c=0){const w=360/d;let o='';for(let i=0;i<d;i++)o+=`<rect x="${10+i*w}" y="10" width="${w}" height="54" fill="${i<n?C[c]:'#fff'}" stroke="#7a5b43" stroke-width="3"/>`;return sv(380,74,o)}
function fpie(n,d,c=3){let o='';for(let i=0;i<d;i++){const a=i/d*2*Math.PI,b=(i+1)/d*2*Math.PI,x=v=>80+70*Math.sin(v),y=v=>80-70*Math.cos(v);o+=d===1?`<circle cx="80" cy="80" r="70" fill="${n?C[c]:'#fff'}" stroke="#7a5b43" stroke-width="3"/>`:`<path d="M80 80L${x(a)} ${y(a)}A70 70 0 ${b-a>Math.PI?1:0} 1 ${x(b)} ${y(b)}Z" fill="${i<n?C[c]:'#fff'}" stroke="#7a5b43" stroke-width="3"/>`}return sv(160,160,o)}
const reg=(n,cx,cy,r,a0=0)=>rng(0,n-1).map(i=>{const a=a0+i*2*Math.PI/n;return[cx+r*Math.sin(a),cy-r*Math.cos(a)]});
const poly=(n,c=0)=>sv(130,130,PG(reg(n,65,68,56,n===4?Math.PI/4:0),`url(#g${c%5})`,'#7a5b43',3),'sm');
function shape(k,c=0){const f=`url(#g${c%5})`,s='#7a5b43';return sv(130,130,{tri:PG([[65,14],[118,112],[12,112]],f,s,3),rect:PG([[10,30],[120,30],[120,100],[10,100]],f,s,3),sq:PG([[20,20],[110,20],[110,110],[20,110]],f,s,3),circle:`<circle cx="65" cy="65" r="54" fill="${f}" stroke="${s}" stroke-width="3"/>`,
  box:`<path d="M14 44L44 18H118L88 44Z" fill="#ffd98c" stroke="${s}" stroke-width="3"/><path d="M88 44L118 18V84L88 114Z" fill="#e89a34" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="44" width="74" height="70" fill="#ffb84a" stroke="${s}" stroke-width="3"/>`,
  cyl:`<path d="M22 30V100A43 15 0 0 0 108 100V30" fill="url(#gh)" stroke="${s}" stroke-width="3"/><ellipse cx="65" cy="30" rx="43" ry="15" fill="#bfe3ff" stroke="${s}" stroke-width="3"/>`,
  ball:`<circle cx="65" cy="65" r="52" fill="url(#gb)" stroke="${s}" stroke-width="3"/>`,
  cone:`<path d="M65 10L112 100A47 15 0 0 1 18 100Z" fill="url(#gh)" stroke="${s}" stroke-width="3" stroke-linejoin="round"/><path d="M18 100A47 15 0 0 1 112 100" fill="none" stroke="${s}" stroke-width="2" stroke-dasharray="5"/>`,
  para:PG([[34,28],[122,28],[96,104],[8,104]],f,s,3),trap:PG([[40,28],[92,28],[122,104],[8,104]],f,s,3),rhom:PG([[65,8],[116,65],[65,122],[14,65]],f,s,3)}[k],'sm')}
function angle(d,lab=''){const a=d*Math.PI/180,x=v=>110+88*Math.cos(v),y=v=>118-88*Math.sin(v);let o=L_(110,118,206,118,'#5b4636',5)+L_(110,118,x(a),y(a),'#5b4636',5);
  o+=d===90?`<path d="M130 118V98H110" fill="none" stroke="#ff7a6b" stroke-width="4"/>`:`<path d="M140 118A30 30 0 0 0 ${110+30*Math.cos(a)} ${118-30*Math.sin(a)}" fill="none" stroke="#ff7a6b" stroke-width="4"/>`;return sv(220,136,o+(lab?T(110+52*Math.cos(a/2),118-52*Math.sin(a/2),lab,18,'#d8452f'):''))}
function bars(ls,vs,max,st,u=''){let o='';const H=150,w=60;for(let v=0;v<=max;v+=st){const y=170-v/max*H;o+=L_(44,y,50+ls.length*w,y,'#e5d3b8',1.5)+T(36,y,v,13,'#8b715a','end')}ls.forEach((l,i)=>{const h=vs[i]/max*H;o+=`<rect x="${58+i*w}" y="${170-h}" width="34" height="${h}" rx="5" fill="url(#g${i%5})"/>`+T(75+i*w,184,l,15)});return sv(56+ls.length*w,200,o+T(36,8,u,12,'#8b715a','end'))}
function line(ls,vs,min,max,st,u=''){let o='';const Y=v=>170-(v-min)/(max-min)*145,w=62;for(let v=min;v<=max;v+=st)o+=L_(44,Y(v),50+ls.length*w,Y(v),'#e5d3b8',1.5)+T(36,Y(v),v,13,'#8b715a','end');vs.forEach((v,i)=>{if(i)o+=L_(75+(i-1)*w,Y(vs[i-1]),75+i*w,Y(v),'#4aa3ff',4)});vs.forEach((v,i)=>o+=`<circle cx="${75+i*w}" cy="${Y(v)}" r="6" fill="#ff7a6b"/>`+T(75+i*w,186,ls[i],15));return sv(56+ls.length*w,200,o+T(36,8,u,12,'#8b715a','end'))}
function pie(ls,ps){let o='',a=0;ps.forEach((p,i)=>{const b=a+p/100*2*Math.PI,x=(v,r)=>100+r*Math.sin(v),y=(v,r)=>100-r*Math.cos(v);o+=`<path d="M100 100L${x(a,92)} ${y(a,92)}A92 92 0 ${p>50?1:0} 1 ${x(b,92)} ${y(b,92)}Z" fill="${C[i]}" stroke="#fff" stroke-width="3"/>`+T(x((a+b)/2,60),y((a+b)/2,60)-8,ls[i],14,'#fff')+T(x((a+b)/2,60),y((a+b)/2,60)+9,ps[i]===null?'?':p+'%',14,'#fff');a=b});return sv(200,200,o)}
function band(ls,ps,hide=-1){let o='',x=10;ps.forEach((p,i)=>{const w=p*4.6;o+=`<rect x="${x}" y="10" width="${w}" height="56" fill="${C[i]}" stroke="#fff" stroke-width="2"/>`+T(x+w/2,28,ls[i],14,'#fff')+T(x+w/2,48,i===hide?'?':p+'%',14,'#fff');x+=w});return sv(480,76,o)}
function pict(ls,vs,big,sm){let o='';ls.forEach((l,i)=>{const y=24+i*42;o+=T(34,y,l,16);let x=78;for(let k=0;k<Math.floor(vs[i]/big);k++){o+=`<circle cx="${x+4}" cy="${y}" r="15" fill="url(#g1)"/>`;x+=36}for(let k=0;k<(vs[i]%big)/sm;k++){o+=`<circle cx="${x-4}" cy="${y}" r="8" fill="url(#g0)"/>`;x+=20}o+=L_(6,y+21,420,y+21,'#ecdcc3',1.5)});const y=24+ls.length*42;o+=`<circle cx="230" cy="${y}" r="13" fill="url(#g1)"/>`+T(250,y,`${big}`,15,'#5b4636','start')+`<circle cx="330" cy="${y}" r="8" fill="url(#g0)"/>`+T(346,y,`${sm}`,15,'#5b4636','start');return sv(430,y+22,o)}
function cuboid(a,b,c,u='cm'){const W=150,H=90;return sv(260,190,`<path d="M20 70L70 25H220L170 70Z" fill="#ffe2a6" stroke="#7a5b43" stroke-width="3"/><path d="M170 70L220 25V${25+H}L170 ${70+H}Z" fill="#eda03a" stroke="#7a5b43" stroke-width="3" stroke-linejoin="round"/><rect x="20" y="70" width="${W}" height="${H}" fill="#ffc25c" stroke="#7a5b43" stroke-width="3"/>`+T(95,177,a+u,17)+T(212,146,b+u,17,'#5b4636','start').replace('x="212"','x="200"')+T(224,68,c+u,17,'#5b4636','start'))}
function prism(n,pyr){const t=reg(n,90,pyr?20:44,58,Math.PI/n).map(p=>[p[0],(pyr?0:44)+(p[1]-(pyr?20:44))*.38]),b=reg(n,90,0,58,Math.PI/n).map(p=>[p[0],140+p[1]*.38]);let o=PG(b,'#ffe2a6','#7a5b43',3);if(pyr)b.forEach(p=>o+=L_(90,14,p[0],p[1],'#7a5b43',3));else{b.forEach((p,i)=>o+=L_(p[0],p[1],t[i][0],t[i][1],'#7a5b43',3));o+=PG(t,'#ffc25c','#7a5b43',3)}return sv(180,176,o)}
function cubes(g){let o='';const s=26,rows=g.length,cols=g[0].length;const X=(r,c)=>rows*s*.87+20+(c-r)*s*.87,Y=(r,c,h)=>40+Math.max(...g.flat())*s+(c+r)*s*.5-h*s;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)for(let h=0;h<g[r][c];h++){const x=X(r,c),y=Y(r,c,h),k=s*.87,m=s*.5;o+=`<path d="M${x} ${y-s}l${k} ${m}l${-k} ${m}l${-k} ${-m}z" fill="#ffe2a6" stroke="#7a5b43" stroke-width="1.6" stroke-linejoin="round"/><path d="M${x-k} ${y-m}l${k} ${m}v${s}l${-k} ${-m}z" fill="#ffb84a" stroke="#7a5b43" stroke-width="1.6" stroke-linejoin="round"/><path d="M${x+k} ${y-m}l${-k} ${m}v${s}l${k} ${-m}z" fill="#e2913a" stroke="#7a5b43" stroke-width="1.6" stroke-linejoin="round"/>`}
  return sv((rows+cols)*s*.87+40,60+Math.max(...g.flat())*s+(rows+cols)*s*.5,o)}
function plan(g,lab){const r=g.length,c=g[0].length;let o='';for(let i=0;i<r;i++)for(let j=0;j<c;j++)if(g[i][j])o+=`<rect x="${8+j*36}" y="${8+i*36}" width="36" height="36" fill="#ffd27a" stroke="#7a5b43" stroke-width="3"/>`+(lab?T(26+j*36,27+i*36,g[i][j],18):'');return sv(c*36+16,r*36+16,o,'sm')}
function dim(k,a,b,c,u='cm'){const f='url(#g1)',s='#7a5b43';const D=(x1,y1,x2,y2)=>L_(x1,y1,x2,y2,'#d8452f',2.5,'6');
  return sv(280,190,{rect:PG([[40,30],[230,30],[230,140],[40,140]],f,s)+T(135,160,a+u,18)+T(238,86,b+u,18,'#5b4636','start').replace('x="238"','x="236"'),
  para:PG([[80,30],[250,30],[200,140],[30,140]],f,s)+D(110,32,110,138)+T(115,160,a+u,18)+T(118,88,b+u,17,'#d8452f','start'),
  tri:PG([[110,25],[240,140],[30,140]],f,s)+D(110,28,110,138)+T(135,160,a+u,18)+T(118,98,b+u,17,'#d8452f','start'),
  trap:PG([[90,35],[180,35],[240,140],[30,140]],f,s)+D(110,37,110,138)+T(135,18,a+u,18)+T(135,162,b+u,18)+T(118,92,c+u,17,'#d8452f','start'),
  rhom:PG([[140,15],[240,90],[140,165],[40,90]],f,s)+D(42,90,238,90)+D(140,17,140,163)+T(196,78,a+u,15,'#d8452f')+T(146,44,b+u,15,'#d8452f','start'),
  circ:`<circle cx="140" cy="92" r="80" fill="${f}" stroke="${s}" stroke-width="4"/>`+(b?D(60,92,220,92)+T(140,78,a+u,18,'#d8452f'):D(140,92,220,92)+`<circle cx="140" cy="92" r="4" fill="#5b4636"/>`+T(180,78,a+u,18,'#d8452f'))}[k])}
const water=(vs)=>sv(vs.length*100,130,vs.map((v,i)=>`<path d="M${20+i*100} 10V104Q${20+i*100} 112 ${28+i*100} 112H${76+i*100}Q${84+i*100} 112 ${84+i*100} 104V10" fill="#fff" stroke="#7a9ab5" stroke-width="4"/><rect x="${23+i*100}" y="${108-v*10}" width="58" height="${v*10}" rx="5" fill="url(#g3)"/>`+T(52+i*100,122,'가나다라'[i],15)).join(''));
const table=(rows)=>`<table class="tb">${rows.map((r,i)=>`<tr>${r.map((c,j)=>i&&j?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
