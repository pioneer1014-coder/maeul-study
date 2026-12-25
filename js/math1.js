/* 2022 개정 교육과정 1~3학년: 단원마다 문제 생성기 여러 개, L=1 기본 2 응용 3 도전 */
const MATH={};
const FRUIT=['strawberry','banana','w-apple','w-egg','w-fish','w-duck','w-flower','w-ball'];
const NM={strawberry:'딸기','banana':'바나나','w-apple':'사과','w-egg':'달걀','w-fish':'물고기','w-duck':'오리','w-flower':'꽃','w-ball':'공'};
const CT={strawberry:'개',banana:'개','w-apple':'개','w-egg':'개','w-fish':'마리','w-duck':'마리','w-flower':'송이','w-ball':'개'};
const ORD=['첫째','둘째','셋째','넷째','다섯째','여섯째','일곱째','여덟째','아홉째'];
const say2=n=>{const a=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉'],t=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔'];return t[Math.floor(n/10)]+a[n%10]};
const read4=n=>{const d='영일이삼사오육칠팔구',u=['','십','백','천'];let s='';String(n).split('').forEach((c,i,a)=>{const k=a.length-1-i;if(+c)s+=(+c===1&&k?'':d[+c])+u[k]});return s};
const add=(a,b,o)=>N(E(`${a} + ${b} = ${BX}`),a+b,{s:`${a} 더하기 ${b}는?`,...o}), sub=(a,b,o)=>N(E(`${a} − ${b} = ${BX}`),a-b,{s:`${a} 빼기 ${b}는?`,...o});
const sq3=(L,mk)=>{const s=[1,1,2][L-1]*P([1,L>1?10:1]);return mk(s)};
const seqQ=(a,s,n=5,k)=>{k=k??R(1,n-1);return N('빈 곳에 알맞은 수를 써 보세요.'+E(rng(0,n-1).map(i=>i===k?BX:a+s*i).join(' , ')),a+s*k,{h:`${Math.abs(s)}씩 ${s>0?'커져요':'작아져요'}.`})};
const cmpM=(ns,w)=>M(`가장 ${w} 수를 골라 보세요.`,w==='큰'?Math.max(...ns):Math.min(...ns),ns);
const uniq=(n,f)=>{const s=new Set;while(s.size<n)s.add(f());return[...s]};

MATH['1-1']=[
 {t:'9까지의 수',g:[
  L=>{const k=P(FRUIT),n=R(L+1,L===1?5:9);return N(`${jo(NM[k],'은')} 모두 몇 ${CT[k]}일까요?`,n,{v:pics(k,n),h:'손가락으로 하나씩 짚으며 세어 봐요.'})},
  L=>{const n=R(1,8),u=R(0,1);return u?N(`${n}보다 1만큼 더 큰 수는?`,n+1,{h:`${n} 바로 다음 수예요.`}):N(`${n+1}보다 1만큼 더 작은 수는?`,n,{h:`${n+1} 바로 앞의 수예요.`})},
  L=>cmpM(uniq(L>1?4:3,()=>R(1,9)),P(['큰','작은'])),
  L=>{const n=R(4,6),k=R(1,n-1),a=uniq(n,()=>P(ZO));return M(`왼쪽에서 ${ORD[k]}에 있는 친구는 누구일까요?`,`<img src="img/z-${a[k]}.webp" alt="">`,shuf(a.filter((_,i)=>i!==k)).map(x=>`<img src="img/z-${x}.webp" alt="">`),{v:`<div class="pics big">${a.map(x=>`<img src="img/z-${x}.webp" alt="">`).join('')}</div>`,h:'왼쪽부터 첫째, 둘째, 셋째… 하고 세어요.'})},
  L=>seqQ(R(1,5),1,5)]},
 {t:'여러 가지 모양',g:[
  L=>{const S={box:['w-box','gift'],cyl:['w-drum','juice'],ball:['w-ball']},k=P(Object.keys(S));return M('이 물건과 같은 모양을 찾아보세요.',shape(k),['box','cyl','ball'].filter(x=>x!==k).map(x=>shape(x)),{v:pics(P(S[k]),1),h:'평평한 곳이 있는지, 둥근 곳이 있는지 살펴봐요.'})},
  L=>{const k=P([['box','뾰족한 부분이 있고 잘 쌓을 수 있어요.'],['cyl','눕히면 잘 굴러가고, 세우면 쌓을 수 있어요.'],['ball','어느 쪽으로도 잘 굴러가고 쌓을 수 없어요.']]);return M(`어떤 모양일까요?<br><b>“${k[1]}”</b>`,shape(k[0]),['box','cyl','ball'].filter(x=>x!==k[0]).map(x=>shape(x)))},
  L=>{const c=[R(1,3+L),R(1,3),R(1,3)],k=R(0,2),a=['box','cyl','ball'];return N(`${shape(a[k])} 모양은 몇 개일까요?`,c[k],{v:`<div class="shp">${shuf(a.flatMap((x,i)=>Array(c[i]).fill(shape(x)))).join('')}</div>`,s:'이 모양은 몇 개일까요?',h:'같은 모양에 하나씩 손가락을 짚어요.'})}]},
 {t:'덧셈과 뺄셈',g:[
  L=>{const a=R(1,4+(L>1)),b=R(1,Math.min(9-a,3+L)),k=P(FRUIT);return N(`모두 몇 ${CT[k]}일까요?`+E(`${a} + ${b} = ${BX}`),a+b,{v:`<div class="two">${pics(k,a)}<b>+</b>${pics(k,b)}</div>`,h:`${a}부터 ${b}만큼 이어서 세어요.`})},
  L=>{const a=R(3,6+L),b=R(1,a-1),k=P(FRUIT);return N(`남은 것은 몇 ${CT[k]}일까요?`+E(`${a} − ${b} = ${BX}`),a-b,{v:pics(k,a,b),h:'× 표시가 없는 것만 세어요.'})},
  L=>{const n=R(3,9),a=R(1,n-1);return N(`${jo(n,'을')} 두 수로 가르기 해요. 빈 곳의 수는?`,n-a,{v:`<div class="split"><b>${n}</b><span><i>${a}</i><i class="q">?</i></span></div>`,h:`${jo(a,'과')} 어떤 수를 모으면 ${jo(n,'이')} 될까요?`})},
  L=>{const a=R(1,5),b=R(1,4);return L<2?add(a,b):P([()=>N(E(`${a} + ${BX} = ${a+b}`),b),()=>N(E(`${a+b} − ${BX} = ${a}`),b)])()},
  L=>{const n=R(1,9);return P([()=>add(n,0),()=>sub(n,0),()=>sub(n,n)])()}]},
 {t:'비교하기',g:[
  L=>{const v=uniq(3,()=>R(3,14)),w=P([['긴',Math.max],['짧은',Math.min]]);return M(`가장 ${w[0]} 것은 어느 것일까요?`,'가나다'[v.indexOf(w[1](...v))],['가','나','다'],{keep:['가','나','다'],v:sv(360,130,v.map((x,i)=>T(20,26+i*40,'가나다'[i],20)+`<rect x="44" y="${12+i*40}" width="${x*21}" height="28" rx="12" fill="url(#g${i})"/>`).join('')),h:'왼쪽 끝이 맞춰져 있으니 오른쪽 끝을 봐요.'})},
  L=>{const v=uniq(3,()=>R(2,9)),w=P([['많이',Math.max],['적게',Math.min]]);return M(`물이 가장 ${w[0]} 담긴 컵은?`,'가나다'[v.indexOf(w[1](...v))],['가','나','다'],{keep:['가','나','다'],v:water(v)})},
  L=>{const a=shuf([['w-bus','버스',9],['w-ball','공',3],['w-pencil','연필',1],['w-desk','책상',6],['w-train','기차',10]]).slice(0,3),w=P([['무거운',1],['가벼운',-1]]),b=a.slice().sort((x,y)=>(y[2]-x[2])*w[1])[0];return M(`실제로 가장 ${w[0]} 것은 무엇일까요?`,`<img src="img/${b[0]}.webp" alt="${b[1]}">`,a.filter(x=>x!==b).map(x=>`<img src="img/${x[0]}.webp" alt="${x[1]}">`))},
  L=>{const v=uniq(3,()=>R(2,6)),w=P([['넓은',Math.max],['좁은',Math.min]]);return M(`가장 ${w[0]} 것은 어느 것일까요?`,'가나다'[v.indexOf(w[1](...v))],['가','나','다'],{keep:['가','나','다'],v:sv(390,140,v.map((x,i)=>`<rect x="${10+i*130}" y="${116-x*17}" width="${x*18}" height="${x*17}" rx="6" fill="url(#g${i})" stroke="#7a5b43" stroke-width="2"/>`+T(30+i*130,130,'가나다'[i],17)).join(''))})}]},
 {t:'50까지의 수',g:[
  L=>{const n=R(11,L>1?20:19);return N('구슬은 모두 몇 개일까요?',n,{v:tenframe(n),h:'한 판은 10개예요. 10 다음부터 이어서 세어요.'})},
  L=>{const t=R(1,4),o=R(0,9);return N(`10개씩 묶음 ${t}개와 낱개 ${o}개는 얼마일까요?`,t*10+o,{v:blocks10(t*10+o)})},
  L=>seqQ(R(8,42),L>2?-1:1),
  L=>cmpM(uniq(L>1?4:3,()=>R(10,50)),P(['큰','작은'])),
  L=>{const n=R(11,49);return M(`${jo(n,'을')} 바르게 읽은 것은?`,say2(n),[say2(n+1>49?n-2:n+1),say2(n%10?Math.floor(n/10)*10||10:n+3),say2(n>20?n-10:n+10)])},
  L=>{const a=R(3,9),b=R(11-a>1?11-a:2,9);return N(`${jo(a,'과')} ${jo(b,'을')} 모으면 얼마일까요?`,a+b,{v:sv(420,60,rng(0,a-1).map(i=>`<circle cx="${20+i*20}" cy="30" r="9" fill="url(#g0)"/>`).join('')+rng(0,b-1).map(i=>`<circle cx="${230+i*20}" cy="30" r="9" fill="url(#g3)"/>`).join('')),h:'먼저 10을 만들면 쉬워요.'})}]}];

MATH['1-2']=[
 {t:'100까지의 수',g:[
  L=>{const n=R(51,99);return N('수 모형이 나타내는 수는?',n,{v:blocks10(n),h:'파란 막대는 10, 빨간 조각은 1이에요.'})},
  L=>{const n=R(51,98);return P([()=>N(`${n}보다 1만큼 더 큰 수는?`,n+1),()=>N(`${n}보다 10만큼 더 작은 수는?`,n-10),()=>N(`${jo(n,'과')} ${n+2} 사이에 있는 수는?`,n+1)])()},
  L=>{const n=R(51,99);return M(`${jo(n,'을')} 바르게 읽은 것은?`,say2(n),[say2(n>89?n-10:n+10),say2(n%10>8?n-1:n+1),say2(n-20)])},
  L=>{const a=R(50,99);let b=R(50,99);return CMP(a,b,a-b)},
  L=>{const a=uniq(4,()=>R(1,30)*2),o=R(1,30)*2-1;return R(0,1)?M('홀수를 찾아보세요.',o,a,{h:'둘씩 짝을 지으면 하나가 남는 수예요.'}):M('짝수를 찾아보세요.',a[0],uniq(3,()=>R(1,40)*2-1),{h:'둘씩 짝을 지으면 남는 것이 없어요.'})}]},
 {t:'덧셈과 뺄셈 (1)',g:[
  L=>{const a=R(1,4),b=R(1,3),c=R(1,9-a-b);return N(E(`${a} + ${b} + ${c} = ${BX}`),a+b+c)},
  L=>{const c=R(1,3),b=R(1,3),a=R(b+c,9);return N(E(`${a} − ${b} − ${c} = ${BX}`),a-b-c,{h:'앞에서부터 차례로 빼요.'})},
  L=>{const a=R(1,9);return P([()=>N(E(`${a} + ${BX} = 10`),10-a,{v:tenframe(a)}),()=>N(E(`10 − ${a} = ${BX}`),10-a)])()},
  L=>{const a=R(1,9),c=R(1,9);return N(E(`${a} + ${10-a} + ${c} = ${BX}`),10+c,{h:`${jo(a,'과')} ${jo(10-a,'을')} 먼저 더하면 10이에요.`})},
  L=>{const a=R(1,9),b=10-a,k=P(FRUIT);return N(`${jo(NM[k],'이')} 10${CT[k]} 있었는데 ${b}${jo(CT[k],'이')} 없어졌어요. 몇 ${CT[k]} 남았을까요?`,a)}]},
 {t:'모양과 시각',g:[
  L=>{const k=P([['rect','네모 모양'],['tri','세모 모양'],['circle','동그라미 모양']]);return M(`${jo(k[1],'을')} 찾아보세요.`,shape(k[0],R(0,4)),['rect','tri','circle'].filter(x=>x!==k[0]).map((x,i)=>shape(x,i+1)))},
  L=>{const h=R(1,12);return M('몇 시일까요?',h+'시',[(h%12+1)+'시',(h+5)%12+1+'시','12시','6시'],{v:clock(h,0),h:'짧은바늘이 가리키는 수를 읽어요.'})},
  L=>{const h=R(1,12);return M('시계가 나타내는 시각은?',h+'시 30분',[(h%12+1)+'시 30분',h+'시',(h+4)%12+1+'시 30분'],{v:clock(h,30),h:'짧은바늘이 두 수 사이에 있으면 앞의 수를 읽어요.'})},
  L=>{const h=R(1,11),q=R(0,1)?30:0;return M(`${h}시${q?' 30분을':'를'} 나타내는 시계는?`,clock(h,q),[clock(h%12+1,q),clock(h,30-q),clock((h+5)%12+1,q)])}]},
 {t:'덧셈과 뺄셈 (2)',g:[
  L=>{const a=R(4,9),b=R(11-a,9);return add(a,b,{h:`${b}에서 ${jo(10-a,'을')} 빌려 ${jo(a,'을')} 10으로 만들어요.`,v:L<2?`<div class="two">${tenframe(a)}<b>+</b>${tenframe(b)}</div>`:''})},
  L=>{const b=R(3,9),a=R(11,Math.min(18,9+b));return sub(a,b,{h:`먼저 ${a}에서 ${jo(a-10,'을')} 빼면 10이에요.`})},
  L=>{const a=R(4,9),b=R(11-a,9);return R(0,1)?N(E(`${a} + ${BX} = ${a+b}`),b):N(E(`${a+b} − ${BX} = ${a}`),b)},
  L=>{const a=R(5,9),b=R(11-a,9),c=R(5,9),d=R(11-c,9);return CMP(`${a} + ${b}`,`${c} + ${d}`,a+b-c-d)},
  L=>{const a=R(6,9),b=R(11-a,9);return N(`강아지는 별을 ${a}개, 토끼는 ${b}개 모았어요. 모두 몇 개일까요?`,a+b)}]},
 {t:'규칙 찾기',g:[
  L=>{const k=shuf(['strawberry','banana','w-apple','w-flower']),p=P(L>1?[[0,0,1],[0,1,1],[0,1,2]]:[[0,1],[0,1,2]]),s=rng(0,6).map(i=>k[p[i%p.length]]),n=k[p[7%p.length]],im=x=>`<img src="img/${x}.webp" alt="">`;return M('규칙에 따라 ? 에 올 것은?',im(n),k.filter(x=>x!==n).map(im),{v:`<div class="pics">${s.map(im).join('')}<b class="q">?</b></div>`,h:'반복되는 부분을 찾아 묶어 보세요.'})},
  L=>seqQ(R(2,20),P([2,3,5,10])),
  L=>seqQ(R(60,90),-P([2,3,5]),5),
  L=>{const r=R(1,8),c=R(1,8),n=r*10+c+1;return N('수 배열표의 ? 에 알맞은 수는?',n,{v:`<div class="ng">${[-1,0,1].flatMap(i=>[-1,0,1].map(j=>`<i>${i||j?n+i*10+j:'?'}</i>`)).join('')}</div>`,h:'오른쪽으로 1씩, 아래로 10씩 커져요.'})}]},
 {t:'덧셈과 뺄셈 (3)',g:[
  L=>{const a=R(2,8)*10+R(1,5),b=R(1,9-a%10);return add(a,b,{v:L<2?`<div class="two">${blocks10(a)}<b>+</b>${blocks10(b)}</div>`:''})},
  L=>{const a=R(2,5)*10+R(1,5),b=R(1,4)*10+R(0,9-a%10);return add(a,b,{h:'낱개끼리, 10개씩 묶음끼리 더해요.'})},
  L=>{const b=R(1,4)*10+R(0,4),a=b+R(1,4)*10+R(0,9-b%10);return sub(a,b)},
  L=>{const a=R(3,6)*10+R(1,5),b=R(1,3)*10+R(1,4);return N(`딸기를 어제 ${a}개, 오늘 ${b}개 땄어요. 모두 몇 개일까요?`,a+b)},
  L=>{const b=R(1,3)*10+R(1,4),a=b+R(2,5)*10+R(1,5);return N(`색종이 ${a}장 중에서 ${b}장을 썼어요. 남은 색종이는 몇 장일까요?`,a-b)}]}];

MATH['2-1']=[
 {t:'세 자리 수',g:[
  L=>{const n=R(1,4)*100+R(0,9)*10+R(1,9);return N('수 모형이 나타내는 수는?',n,{v:blocks10(n),h:'노란 판은 100, 파란 막대는 10, 빨간 조각은 1이에요.'})},
  L=>{const n=R(1,9)*100+R(1,9)*10+R(1,9),k=R(0,2),d=+String(n)[k];return N(`${n}에서 숫자 ${jo(d,'이')} 있는 ${['백','십','일'][k]}의 자리 숫자가 나타내는 값은?`,d*[100,10,1][k])},
  L=>seqQ(R(2,5)*100+R(1,9)*10+R(0,9),P([1,10,100])),
  L=>{const a=R(100,999),b=R(0,1)?R(100,999):Math.min(999,a+P([-1,1,10,-10]));return CMP(a,Math.max(100,b),a-Math.max(100,b))},
  L=>{const c=uniq(3,()=>R(1,9)).sort((a,b)=>b-a);return R(0,1)?N(`수 카드 ${shuf(c).join(', ')} 를 한 번씩 모두 써서 만들 수 있는 가장 큰 세 자리 수는?`,+c.join('')):N(`수 카드 ${shuf(c).join(', ')} 를 한 번씩 모두 써서 만들 수 있는 가장 작은 세 자리 수는?`,+c.slice().reverse().join(''))},
  L=>{const a=R(2,9),b=R(1,9),c=R(1,9);return N(`100이 ${a}개, 10이 ${b}개, 1이 ${c}개인 수는?`,a*100+b*10+c)}]},
 {t:'여러 가지 도형',g:[
  L=>{const k=P([['tri','삼각형'],['rect','사각형'],['circle','원']]);return M(`${jo(k[1],'을')} 찾아보세요.`,shape(k[0],1),['tri','rect','circle','cyl'].filter(x=>x!==k[0]).map((x,i)=>shape(x,i+2)))},
  L=>{const n=R(3,6),w=P(['변','꼭짓점']);return N(`이 도형의 ${jo(w,'은')} 몇 개일까요?`,n,{v:poly(n,R(0,4)),h:w==='변'?'곧은 선의 수를 세어요.':'두 변이 만나는 뾰족한 점을 세어요.'})},
  L=>{const a=R(3,4),b=R(3,6);return N(`${['','','','삼각형','사각형'][a]}의 꼭짓점 수와 ${['','','','삼각형','사각형','오각형','육각형'][b]}의 변의 수를 더하면?`,a+b)},
  L=>{const g=[[R(1,2),R(1,2),1],[R(0,1),1,0]];return N('쌓기나무는 모두 몇 개일까요? (숨은 것은 없어요)',g.flat().reduce((a,b)=>a+b),{v:cubes(g)+`<div class="cap">위에서 본 모양의 칸마다 쌓인 수: ${plan(g,1)}</div>`})},
  L=>M('원에 대한 설명으로 <b>틀린</b> 것은?','꼭짓점이 1개 있다.',['뾰족한 부분이 없다.','곧은 선이 없다.','크기는 달라도 모양은 같다.'])]},
 {t:'덧셈과 뺄셈',g:[
  L=>{const a=R(1,7)*10+R(3,9),b=R(10-a%10,9);return add(a,b,{h:'일의 자리에서 10을 받아올림해요.'})},
  L=>{const a=R(1,5)*10+R(3,9),b=R(1,L>1?6:3)*10+R(10-a%10,9);return add(a,b)},
  L=>{const a=R(4,9)*10+R(0,7),b=R(1,Math.floor(a/10)-2)*10+R(a%10+1,9);return sub(a,b,{h:'일의 자리끼리 뺄 수 없으면 십의 자리에서 10을 받아내려요.'})},
  L=>{const a=R(20,50),b=R(15,40),c=R(5,a+b-10);return N(E(`${a} + ${b} − ${c} = ${BX}`),a+b-c,{h:'앞에서부터 차례로 계산해요.'})},
  L=>{const a=R(15,49),b=R(15,49);return R(0,1)?N(E(`${a} + ${BX} = ${a+b}`),b,{h:`${a+b} − ${a}로 구해요.`}):N(E(`${BX} − ${a} = ${b}`),a+b,{h:`${b} + ${a}로 구해요.`})},
  L=>{const b=R(15,45),a=b+R(8,40);return N(`버스에 ${a}명이 타고 있었어요. ${b}명이 내렸다면 남은 사람은 몇 명일까요?`,a-b)}]},
 {t:'길이 재기',g:[
  L=>{const a=L>1?R(1,3):0,b=a+R(3,6);return N('막대의 길이는 몇 cm일까요?',b-a,{u:'cm',v:ruler(a,b),h:a?'0에서 시작하지 않았어요. 1cm가 몇 칸인지 세어요.':'오른쪽 끝의 눈금을 읽어요.'})},
  L=>{const u=P([['클립',3],['지우개',4],['연필',12]]),n=R(2,5);return N(`길이가 ${u[1]}cm인 ${jo(u[0],'으로')} ${n}번 재었어요. 물건의 길이는 몇 cm일까요?`,u[1]*n,{u:'cm'})},
  L=>M(`색 테이프의 길이를 어림하면 약 몇 cm일까요?`,'약 5cm',['약 7cm','약 3cm','약 10cm'],{v:ruler(0,P([4.8,5.1,5.2,4.9])),h:'가장 가까운 눈금을 읽어요.'}),
  L=>{const a=R(4,9),b=R(10,15);return M(`같은 책상을 잴 때, ${a}cm 막대와 ${b}cm 막대 중 잰 횟수가 더 많은 것은?`,`${a}cm 막대`,[`${b}cm 막대`,'둘이 같다'])}]},
 {t:'분류하기',g:[
  L=>{const ks=shuf(['strawberry','banana','grapes','w-apple']).slice(0,3),c=uniq(3,()=>R(2,5+L)),nm={...NM,grapes:'포도'},i=R(0,2);return N(`${jo(nm[ks[i]],'은')} 몇 개일까요?`,c[i],{v:`<div class="pics sm">${shuf(ks.flatMap((k,j)=>Array(c[j]).fill(k))).map(k=>`<img src="img/${k}.webp" alt="">`).join('')}</div>`})},
  L=>{const ks=['딸기','바나나','포도','사과'],c=uniq(4,()=>R(3,12)),w=P([['많은',Math.max],['적은',Math.min]]);return M(`가장 ${w[0]} 학생이 좋아하는 과일은?`,ks[c.indexOf(w[1](...c))],ks,{keep:ks,v:table([['과일',...ks],['학생 수',...c]])})},
  L=>M('분류 기준으로 알맞은 것은?',P(['색깔이 빨간 것과 아닌 것','다리가 있는 것과 없는 것','바퀴가 있는 것과 없는 것']),['예쁜 것과 안 예쁜 것','좋은 것과 나쁜 것','재미있는 것과 아닌 것'],{h:'누가 나누어도 결과가 같아야 해요.'})]},
 {t:'곱셈',g:[
  L=>{const a=R(2,5),b=R(2,4+(L>1)),k=P(FRUIT);return N(`${a}${CT[k]}씩 ${b}묶음은 모두 몇 ${CT[k]}일까요?`,a*b,{v:`<div class="grp">${rng(1,b).map(()=>pics(k,a)).join('')}</div>`,h:`${rng(1,b).map(()=>a).join(' + ')} 를 계산해요.`})},
  L=>{const a=R(2,9),b=R(2,5);return N(`${a}씩 ${b}묶음은 ${a}의 몇 배일까요?`,b,{u:'배'})},
  L=>{const a=R(2,9),b=R(2,5);return M(`다음을 곱셈식으로 바르게 나타낸 것은?`+E(rng(1,b).map(()=>a).join(' + ')),`${a} × ${b}`,[`${a} × ${b+1}`,`${a} + ${b}`,`${a+1} × ${b}`])},
  L=>{const a=R(3,9),b=R(2,5);return N(`${a}의 ${b}배는 얼마일까요?`,a*b)}]}];

MATH['2-2']=[
 {t:'네 자리 수',g:[
  L=>{const a=R(1,9),b=R(0,9),c=R(0,9),d=R(1,9);return N(`1000이 ${a}개, 100이 ${b}개, 10이 ${c}개, 1이 ${d}개인 수는?`,a*1000+b*100+c*10+d)},
  L=>{const n=R(1111,9999),s=String(n),k=R(0,3);return s[k]==='0'?N(`1000이 5개인 수는?`,5000):N(`${n}에서 ${['천','백','십','일'][k]}의 자리 숫자가 나타내는 값은?`,+s[k]*[1000,100,10,1][k])},
  L=>seqQ(R(2,4)*1000+R(1,9)*100+R(1,9)*10+R(0,9),P([1000,100,10])),
  L=>{const a=R(1000,9999),b=Math.max(1000,Math.min(9999,a+P([-1000,-100,-10,-1,1,10,100,1000])));return CMP(a,b,a-b,{h:'높은 자리부터 차례로 비교해요.'})},
  L=>{const n=R(1,9)*1000+P([0,R(1,9)])*100+R(1,9)*10+P([0,R(1,9)]);return N(`다음을 수로 쓰면 얼마일까요?<br><b>${read4(n)}</b>`,n,{h:'읽지 않은 자리에는 0을 써요.'})},
  L=>{const a=R(2,9),b=R(1,9);return N(`천 원짜리 ${a}장과 백 원짜리 동전 ${b}개는 모두 얼마일까요?`,a*1000+b*100,{u:'원'})}]},
 {t:'곱셈구구',g:[
  L=>{const a=R(2,L>1?9:5),b=R(1,9);return N(E(`${a} × ${b} = ${BX}`),a*b,{s:`${a} 곱하기 ${b}는?`,h:`${a}×${b-1}보다 ${jo(a,'이')} 더 커요.`})},
  L=>{const a=R(6,9),b=R(3,9);return N(E(`${a} × ${b} = ${BX}`),a*b,{s:`${a} 곱하기 ${b}는?`})},
  L=>{const a=R(2,9),b=R(2,9);return N(E(`${a} × ${BX} = ${a*b}`),b,{h:`${a}단을 외워 봐요.`})},
  L=>P([()=>N(E(`${R(2,9)} × 0 = ${BX}`),0,{h:'어떤 수에 0을 곱하면 항상 0이에요.'}),()=>{const b=R(2,9);return N(E(`1 × ${b} = ${BX}`),b)}])(),
  L=>{const a=R(3,9),b=R(3,9);return N(`한 상자에 주스가 ${a}병씩 들어 있어요. ${b}상자에는 모두 몇 병일까요?`,a*b)},
  L=>{const a=R(3,8),b=R(3,8),c=R(2,9);return N(`${a}개씩 ${b}줄로 놓인 사탕 중 ${c}개를 먹었어요. 남은 사탕은 몇 개일까요?`,a*b-c)}]},
 {t:'길이 재기',g:[
  L=>{const m=R(1,9),c=R(5,95);return N(`${m}m ${c}cm는 몇 cm일까요?`,m*100+c,{u:'cm',h:'1m는 100cm예요.'})},
  L=>{const m=R(1,9),c=R(5,95);return FL(`${m*100+c}cm를 몇 m 몇 cm로 나타내세요.`,[['',m,'m'],['',c,'cm']])},
  L=>{const a=R(1,4),b=R(10,45),c=R(1,4),d=R(10,50);return FL(`${a}m ${b}cm + ${c}m ${d}cm`,[['',a+c,'m'],['',b+d,'cm']],{h:'m는 m끼리, cm는 cm끼리 더해요.'})},
  L=>{const c=R(1,4),d=R(10,45),a=c+R(1,4),b=d+R(5,45);return FL(`${a}m ${b}cm − ${c}m ${d}cm`,[['',a-c,'m'],['',b-d,'cm']])},
  L=>{const x=P([['교실 문의 높이','약 2m',['약 20cm','약 20m','약 200m']],['연필의 길이','약 15cm',['약 15m','약 1cm','약 150cm']],['버스의 길이','약 10m',['약 10cm','약 1m','약 100m']],['내 한 뼘의 길이','약 13cm',['약 1m','약 1cm','약 13m']]]);return M(`${jo(x[0],'으로')} 알맞은 것은?`,x[1],x[2])}]},
 {t:'시각과 시간',g:[
  L=>{const h=R(1,12),m=R(1,11)*5+(L>1?R(0,4):0);return FL('시계가 나타내는 시각을 써 보세요.',[['',h,'시'],['',m,'분']],{v:clock(h,m),h:'긴바늘이 숫자 1을 가리키면 5분이에요.'})},
  L=>{const h=R(1,12),b=P([5,10,15]);return FL(`${h}시 ${60-b}분은 몇 시 몇 분 전일까요?`,[['',h%12+1,'시'],['',b,'분 전']],{v:clock(h,60-b)})},
  L=>{const m=R(65,175);return FL(`${m}분은 몇 시간 몇 분일까요?`,[['',Math.floor(m/60),'시간'],['',m%60,'분']],{h:'60분이 1시간이에요.'})},
  L=>{const h=R(1,10),a=R(0,4)*5,d=R(3,8)*5;return N(`${h}시${a?' '+a+'분':''}에 시작해서 ${h}시 ${a+d}분에 끝났어요. 몇 분 걸렸을까요?`.replace('  ',' '),d,{u:'분'})},
  L=>P([()=>{const w=R(2,4),d=R(1,6);return N(`${w}주일 ${d}일은 며칠일까요?`,w*7+d,{u:'일'})},()=>{const d=R(1,2),h=R(1,9);return N(`${d}일 ${h}시간은 몇 시간일까요?`,d*24+h,{u:'시간'})},()=>{const y=R(1,3),m=R(1,11);return N(`${y}년 ${m}개월은 몇 개월일까요?`,y*12+m,{u:'개월'})},()=>{const d=R(2,14);return N(`이번 달 ${d}일은 화요일이에요. 다음 주 화요일은 며칠일까요?`,d+7,{u:'일'})}])()]},
 {t:'표와 그래프',g:[
  L=>{const ks=['봄','여름','가을','겨울'],c=uniq(4,()=>R(2,9)),i=R(0,3);return N(`${jo(ks[i],'을')} 좋아하는 학생은 몇 명일까요?`,c[i],{v:bars(ks,c,10,2,'(명)')+`<div class="cap">눈금 한 칸은 2명</div>`,h:'막대 끝이 눈금 사이에 있으면 가운데 수예요.'})},
  L=>{const ks=['개','고양이','토끼'],c=[R(3,8),R(3,8),R(2,7)],t=c.reduce((a,b)=>a+b),i=R(0,2);return N('빈칸에 알맞은 수는?',c[i],{v:table([['동물',...ks,'합계'],['학생 수',...c.map((x,j)=>j===i?'?':x),t]]),h:'합계에서 나머지를 빼요.'})},
  L=>{const ks=['축구','수영','태권도','줄넘기'],c=uniq(4,()=>R(2,10)),s=c.slice().sort((a,b)=>b-a);return N('가장 많은 운동과 가장 적은 운동의 학생 수 차는?',s[0]-s[3],{v:table([['운동',...ks],['학생 수',...c]])})},
  L=>{const ks=['국어','수학','체육'],c=[R(3,9),R(3,9),R(3,9)];return N('조사한 학생은 모두 몇 명일까요?',c[0]+c[1]+c[2],{v:table([['과목',...ks],['학생 수',...c]])})}]},
 {t:'규칙 찾기',g:[
  L=>{const r=R(2,8),c=R(2,8);return N('곱셈표에서 ? 에 알맞은 수는?',r*c,{v:table([['×',c-1,c,c+1],...[r-1,r,r+1].map(i=>[i,...[c-1,c,c+1].map(j=>i===r&&j===c?'?':i*j)])])})},
  L=>{const r=R(2,8),c=R(2,8);return N('덧셈표에서 ? 에 알맞은 수는?',r+c,{v:table([['+',c-1,c,c+1],...[r-1,r,r+1].map(i=>[i,...[c-1,c,c+1].map(j=>i===r&&j===c?'?':i+j)])])})},
  L=>{const d=R(2,8);return N(`달력에서 ${d}일 바로 아래 칸의 날짜는 며칠일까요?`,d+7,{u:'일',h:'아래로 한 칸 가면 7일 뒤예요.'})},
  L=>{const a=R(1,3),s=R(1,3);return N(`쌓기나무를 첫째 ${a}개, 둘째 ${a+s}개, 셋째 ${a+2*s}개로 쌓았어요. 다섯째에는 몇 개일까요?`,a+4*s,{h:`${s}개씩 늘어나요.`})}]}];

MATH['3-1']=[
 {t:'덧셈과 뺄셈',g:[
  L=>{const a=R(125,L>1?689:450),b=R(115,L>1?589:380);return add(a,b,{h:'일, 십, 백의 자리 순서로 더해요. 받아올림을 잊지 마세요.'})},
  L=>{const b=R(115,480),a=b+R(105,480);return sub(a,b,{h:'뺄 수 없으면 윗자리에서 10을 받아내려요.'})},
  L=>{const a=R(200,500),b=R(100,400);return R(0,1)?N(E(`${BX} + ${a} = ${a+b}`),b):N(E(`${a+b} − ${BX} = ${a}`),b)},
  L=>{const a=R(230,480),b=R(120,390);return N(`도서관에 동화책이 ${a}권, 만화책이 ${b}권 있어요. 모두 몇 권일까요?`,a+b)},
  L=>{const a=R(250,480),b=R(120,230),c=R(50,110);return N(`구슬 ${a}개에서 ${b}개를 주고 ${c}개를 받았어요. 지금은 몇 개일까요?`,a-b+c)}]},
 {t:'평면도형',g:[
  L=>M('각을 찾아보세요.',sv(130,130,L_(30,110,30,20)+L_(30,110,115,110),'sm'),[sv(130,130,'<path d="M20 110Q60 0 110 100" fill="none" stroke="#5b4636" stroke-width="4"/>','sm'),sv(130,130,L_(15,65,115,65),'sm'),sv(130,130,L_(20,30,110,30)+L_(20,95,110,95),'sm')],{h:'한 점에서 그은 두 반직선으로 이루어진 도형이에요.'}),
  L=>M('직각을 찾아보세요.',angle(90,'').replace(/<path.*$/,'</svg>'),[angle(R(5,6)*10),angle(R(12,14)*10),angle(R(2,3)*10)].map(x=>x.replace(/<path.*$/,'</svg>'))),
  L=>M(P(['네 각이 모두 직각이고 네 변의 길이가 모두 같은 사각형은?']),'정사각형',['직각삼각형','직사각형','원']),
  L=>{const a=R(4,15),b=R(3,12);return L<2?N(`한 변이 ${a}cm인 정사각형의 네 변의 길이를 모두 더하면?`,a*4,{u:'cm'}):N(`가로 ${a+b}cm, 세로 ${b}cm인 직사각형의 네 변의 길이의 합은?`,2*(a+2*b),{u:'cm',v:dim('rect',a+b,b)})},
  L=>M('한 각이 직각인 삼각형의 이름은?','직각삼각형',['정사각형','직사각형','사각형']),
  L=>M('두 점을 곧게 이은 선의 이름은?','선분',['반직선','직선','각'],{v:sv(260,60,L_(40,30,220,30)+'<circle cx="40" cy="30" r="7" fill="#ff7a6b"/><circle cx="220" cy="30" r="7" fill="#ff7a6b"/>'),h:'양쪽 끝이 있어요.'})]},
 {t:'나눗셈',g:[
  L=>{const b=R(2,9),q=R(2,9);return N(E(`${b*q} ÷ ${b} = ${BX}`),q,{h:`${b}단 곱셈구구에서 ${jo(b*q,'을')} 찾아요.`,s:`${b*q} 나누기 ${b}는?`})},
  L=>{const b=R(2,5),q=R(2,5),k=P(['strawberry','w-apple']);return N(`${jo(NM[k],'을')} ${b}명에게 똑같이 나누면 한 명이 몇 개씩 가질까요?`,q,{v:pics(k,b*q)})},
  L=>{const b=R(3,9),q=R(3,9);return M(`다음을 나눗셈식으로 바르게 나타낸 것은?`+E(`${b} × ${q} = ${b*q}`),`${b*q} ÷ ${b} = ${q}`,[`${b*q} ÷ ${b} = ${q+1}`,`${b} ÷ ${q} = ${b*q}`,`${b*q} − ${b} = ${q}`])},
  L=>{const b=R(3,9),q=R(3,9);return R(0,1)?N(E(`${b*q} ÷ ${BX} = ${q}`),b):N(E(`${BX} ÷ ${b} = ${q}`),b*q)},
  L=>{const b=R(4,9),q=R(3,9);return N(`연필 ${b*q}자루를 한 통에 ${b}자루씩 담으려면 통은 몇 개 필요할까요?`,q)}]},
 {t:'곱셈',g:[
  L=>{const a=R(1,4),b=R(2,Math.floor(9/a)||2);return N(E(`${a*10} × ${b} = ${BX}`),a*10*b)},
  L=>{const a=R(12,L>1?98:49),b=R(2,L>1?9:5);return N(E(`${a} × ${b} = ${BX}`),a*b,{h:`${Math.floor(a/10)*10}×${jo(b,'과')} ${a%10}×${jo(b,'을')} 더해요.`})},
  L=>{const a=R(12,38),b=R(3,8);return N(`하루에 줄넘기를 ${a}번씩 ${b}일 했어요. 모두 몇 번일까요?`,a*b)},
  L=>{const a=R(15,60),b=R(3,8),c=R(15,60),d=R(3,8);return CMP(`${a} × ${b}`,`${c} × ${d}`,a*b-c*d)}]},
 {t:'길이와 시간',g:[
  L=>{const c=R(1,12),m=R(1,9);return N(`${c}cm ${m}mm는 몇 mm일까요?`,c*10+m,{u:'mm',h:'1cm는 10mm예요.'})},
  L=>{const k=R(1,9),m=R(1,9)*100+P([0,50]);return R(0,1)?N(`${k}km ${m}m는 몇 m일까요?`,k*1000+m,{u:'m',h:'1km는 1000m예요.'}):FL(`${cm(k*1000+m)}m는 몇 km 몇 m일까요?`,[['',k,'km'],['',m,'m']])},
  L=>{const s=R(70,200);return FL(`${s}초는 몇 분 몇 초일까요?`,[['',Math.floor(s/60),'분'],['',s%60,'초']],{h:'60초가 1분이에요.'})},
  L=>{const a=R(1,5),b=R(20,55),c=R(1,4),d=R(20,55),t=b+d;return FL(`${a}시 ${b}분에서 ${c}시간 ${d}분 뒤의 시각은?`,[['',a+c+Math.floor(t/60),'시'],['',t%60,'분']],{h:'분끼리 더해 60이 넘으면 1시간으로 받아올려요.'})},
  L=>{const h=R(4,9),m=R(5,30),a=R(1,3),b=m+R(5,25);return FL(`${h}시 ${m}분 − ${a}시간 ${b}분`,[['',h-a-1,'시'],['',m+60-b,'분']],{h:'1시간을 60분으로 받아내려요.'})}]},
 {t:'분수와 소수',g:[
  L=>{const d=R(3,8),n=R(1,d-1);return M('색칠한 부분을 분수로 나타내면?',fr(n,d),[fr(d-n===n?n+1:d-n,d),fr(n,d+1),fr(d,n===1?d+2:n)],{v:R(0,1)?fbar(n,d):fpie(n,d),h:'전체를 똑같이 나눈 수가 분모, 색칠한 수가 분자예요.'})},
  L=>{const d=R(5,12),a=R(1,d-1),b=R(1,d-1);return CMP(fr(a,d),fr(b,d),a-b,{h:'분모가 같으면 분자가 큰 쪽이 커요.'})},
  L=>{const a=R(2,9),b=R(2,9);return CMP(fr(1,a),fr(1,b),b-a,{h:'단위분수는 분모가 작을수록 커요.'})},
  L=>{const n=R(1,9),w=L>1?R(1,8):0;return N(w?`${jo(w,'과')} 0.${n}만큼인 수를 소수로 쓰면?`:`0.1이 ${n}개인 수는?`,`${w}.${n}`,{v:w?'':fbar(n,10,3)})},
  L=>{const a=R(1,60)/10,b=R(1,60)/10;return CMP(fx(a),fx(b),a-b)},
  L=>{const c=R(1,12),m=R(1,9);return N(`${c}cm ${m}mm는 몇 cm일까요? 소수로 쓰세요.`,`${c}.${m}`,{u:'cm'})}]}];

MATH['3-2']=[
 {t:'곱셈',g:[
  L=>{const a=R(112,L>1?489:233),b=R(2,L>1?7:4);return N(E(`${a} × ${b} = ${BX}`),a*b)},
  L=>{const a=R(1,9)*10,b=R(1,9)*10;return N(E(`${a} × ${b} = ${BX}`),a*b,{h:'0을 뺀 수끼리 곱하고 0을 2개 붙여요.'})},
  L=>{const a=R(2,9),b=R(12,89);return N(E(`${a} × ${b} = ${BX}`),a*b)},
  L=>{const a=R(12,L>1?78:39),b=R(12,L>1?68:29);return N(E(`${a} × ${b} = ${BX}`),a*b,{h:`${a}×${jo(b%10,'과')} ${a}×${jo(Math.floor(b/10)*10,'을')} 더해요.`})},
  L=>{const a=R(15,48),b=R(12,32);return N(`한 상자에 귤이 ${a}개씩 들어 있어요. ${b}상자에는 모두 몇 개일까요?`,a*b)}]},
 {t:'나눗셈',g:[
  L=>{const b=R(2,8),q=R(11,Math.floor(98/b));return N(E(`${b*q} ÷ ${b} = ${BX}`),q,{h:'십의 자리부터 나누어요.'})},
  L=>{const b=R(3,9),q=R(3,L>1?Math.floor(90/b):9),r=R(1,b-1);return FL(E(`${b*q+r} ÷ ${b}`),[['몫',q],['나머지',r]],{h:`나머지는 ${b}보다 작아야 해요.`})},
  L=>{const b=R(3,8),q=R(101,Math.floor(900/b)),r=L>1?R(1,b-1):0;return r?FL(E(`${b*q+r} ÷ ${b}`),[['몫',q],['나머지',r]]):N(E(`${b*q} ÷ ${b} = ${BX}`),q)},
  L=>{const b=R(3,8),q=R(6,15),r=R(1,b-1);return N(`어떤 수를 ${jo(b,'으로')} 나누었더니 몫이 ${q}, 나머지가 ${r}입니다. 어떤 수는?`,b*q+r,{h:`${b}×${jo(q,'을')} 구한 다음 나머지를 더해요.`})},
  L=>{const b=R(4,8),q=R(6,14),r=R(1,b-1);return N(`${b*q+r}명이 한 차에 ${b}명씩 타려고 해요. 차는 적어도 몇 대 필요할까요?`,q+1,{h:'남은 사람도 차에 타야 해요.'})}]},
 {t:'원',g:[
  L=>{const r=R(3,15);return R(0,1)?N('원의 지름은 몇 cm일까요?',r*2,{u:'cm',v:dim('circ',r,0),h:'지름은 반지름의 2배예요.'}):N('원의 반지름은 몇 cm일까요?',r,{u:'cm',v:dim('circ',r*2,1),h:'반지름은 지름의 반이에요.'})},
  L=>M('원에 대한 설명으로 <b>틀린</b> 것은?',P(['한 원에서 반지름은 길이가 모두 다르다.','원의 중심은 여러 개이다.']),['지름은 원의 중심을 지난다.','한 원에서 지름의 길이는 모두 같다.','반지름은 셀 수 없이 많이 그을 수 있다.']),
  L=>{const r=R(3,8),n=R(3,5);return N(`반지름이 ${r}cm인 원 ${n}개를 맞닿게 한 줄로 놓았어요. 전체 길이는 몇 cm일까요?`,2*r*n,{u:'cm',v:sv(n*60+10,64,rng(0,n-1).map(i=>`<circle cx="${35+i*60}" cy="32" r="29" fill="url(#g1)" stroke="#7a5b43" stroke-width="3"/>`).join(''))})},
  L=>{const a=R(6,20)*2;return N(`한 변이 ${a}cm인 정사각형 안에 가장 큰 원을 그렸어요. 원의 반지름은?`,a/2,{u:'cm'})}]},
 {t:'분수',g:[
  L=>{const d=R(2,6),k=R(2,5),n=R(1,d-1);return N(`${d*k}의 ${fr(n,d)}만큼은 얼마일까요?`,k*n,{h:`${jo(d*k,'을')} ${jo(d,'으로')} 똑같이 나눈 것 중의 ${n}묶음이에요.`,v:d*k<=20?pics('strawberry',d*k):''})},
  L=>{const d=R(3,9),w=R(1,4),n=R(1,d-1);return R(0,1)?FL(`다음 가분수를 대분수로 나타내면? (분모는 ${d})`+E(fr(w*d+n,d)),[['자연수',w],['분자',n]]):N(`다음 대분수를 가분수로 나타내면 분자는 얼마일까요? (분모는 ${d})`+E(fr(n,d,w)),w*d+n,{h:`${w}는 ${fr(w*d,d)}와 같아요.`})},
  L=>{const d=R(3,9),n=R(1,d-1);return M('진분수를 찾아보세요.',fr(n,d),[fr(d+n,d),fr(d,d),fr(n,d,2)],{h:'분자가 분모보다 작은 분수예요.'})},
  L=>{const d=R(4,9),a=R(d+1,3*d),b=R(d+1,3*d);return CMP(b%d?fr(b%d,d,Math.floor(b/d)):fr(b,d),fr(a,d),b-a)}]},
 {t:'들이와 무게',g:[
  L=>{const l=R(1,9),m=R(1,9)*100+P([0,50]);return R(0,1)?N(`${l}L ${m}mL는 몇 mL일까요?`,l*1000+m,{u:'mL',h:'1L는 1000mL예요.'}):N(`${l}kg ${m}g은 몇 g일까요?`,l*1000+m,{u:'g',h:'1kg은 1000g이에요.'})},
  L=>{const a=R(1,4),b=R(2,8)*100,c=R(1,4),d=R(2,8)*100,s=b+d;return FL(`${a}L ${b}mL + ${c}L ${d}mL`,[['',a+c+Math.floor(s/1000),'L'],['',s%1000,'mL']],{h:'1000mL는 1L로 받아올려요.'})},
  L=>{const c=R(1,3),d=R(3,9)*100,a=c+R(2,4),b=R(1,2)*100;return FL(`${a}kg ${b}g − ${c}kg ${d}g`,[['',a-c-1,'kg'],['',b+1000-d,'g']],{h:'1kg을 1000g으로 받아내려요.'})},
  L=>{const x=P([['요구르트 병의 들이','약 80mL',['약 80L','약 8L','약 800L']],['욕조의 들이','약 200L',['약 200mL','약 2L','약 20mL']],['강아지의 무게','약 5kg',['약 5g','약 5t','약 50g']],['트럭의 무게','약 3t',['약 3kg','약 30g','약 300g']]]);return M(`${jo(x[0],'으로')} 알맞은 것은?`,x[1],x[2])}]},
 {t:'그림그래프',g:[
  L=>{const ks=['가','나','다'].map(x=>x+'농장'),c=rng(0,2).map(()=>R(1,5)*10+R(1,6)),i=R(0,2);return N(`${ks[i]}의 사과 생산량은 몇 상자일까요?`,c[i],{v:pict(['가','나','다'],c,10,1),h:'큰 그림은 10, 작은 그림은 1이에요.'})},
  L=>{const c=uniq(3,()=>R(1,5)*100+R(1,5)*10),s=c.slice().sort((a,b)=>b-a);return N('가장 많은 곳과 가장 적은 곳의 차는 얼마일까요?',s[0]-s[2],{v:pict(['가','나','다'],c,100,10)})},
  L=>{const c=rng(0,2).map(()=>R(1,4)*10+R(1,5));return N('세 곳을 모두 더하면 얼마일까요?',c[0]+c[1]+c[2],{v:pict(['가','나','다'],c,10,1)})}]}];
