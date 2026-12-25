/* 영어 보강: 비슷한 말/반대말, 낱말 형태, 접속사·전치사·감정 표현 (모두 새로 씀) */
const SA={};`big=large=tiny|small=little=huge|happy=glad=unhappy|sad=unhappy=cheerful|run=race=|jump=hop=|look=see=|good=nice=bad|new==old|funny=silly=serious|hot==cold|up==down|house=home=
early==late|quiet=silent=noisy|loud=noisy=quiet|strong=powerful=weak|weak=feeble=strong|clean=tidy=dirty|dirty=messy=clean|brave=bold=fearful|kind=nice=mean|tired=sleepy=lively|angry=mad=calm|easy=simple=difficult|hard=difficult=easy|build=make=destroy|carry=hold=|catch=grab=drop|find==lose|forget==remember|hide==show|throw=toss=|begin=start=end|finish=end=start|always==never|under=below=above|smile=grin=frown|together==apart|village=town=
ancient=old=modern|argue=quarrel=agree|arrive=come=leave|borrow==lend|careful=cautious=careless|choose=pick=|collect=gather=scatter|comfortable=cozy=uncomfortable|complete=finish=|crowd=mob=|curious=interested=|danger=risk=safety|decide=choose=|different=unlike=same|discover=find=|empty=bare=full|enormous=huge=tiny|enough=plenty=|escape=flee=|explain=describe=|famous=well-known=unknown|foolish=silly=wise|freeze==melt|gather=collect=scatter|gentle=mild=rough|giant=huge=tiny|healthy=fit=sick|honest=truthful=dishonest|important=major=minor|journey=trip=|mistake=error=|modern=new=ancient|mystery=puzzle=|notice=see=ignore|opposite=reverse=|peaceful=calm=noisy|perfect=flawless=|polite=courteous=rude|protect=guard=harm|proud==ashamed|remember=recall=forget|repair=fix=break|rescue=save=|safe=secure=dangerous|similar=alike=different|useful=helpful=useless|suddenly=quickly=gradually
achieve=reach=fail|admire=respect=dislike|advice=tip=|agree=accept=disagree|allow=let=forbid|annual=yearly=|appear=show up=disappear|approach=come near=|avoid=stay away from=|benefit=advantage=harm|cause=reason=effect|confident=sure=doubtful|connect=join=separate|create=make=destroy|damage=harm=|defend=protect=attack|describe=explain=|determined=firm=|disappear=vanish=appear|effort=try=|encourage=cheer on=discourage|equal=same=different|examine=inspect=|familiar=known=strange|fortunate=lucky=unlucky|generous=giving=selfish|ignore=overlook=notice|improve=get better=worsen|increase=grow=decrease|injure=hurt=heal|inspect=examine=|method=way=|natural=pure=artificial|obey=follow=disobey|occur=happen=|ordinary=common=unusual|patient=calm=impatient|popular=well-liked=|prevent=stop=allow|purpose=goal=|reduce=lessen=increase|refuse=turn down=accept|respect=honor=|result=outcome=cause|reward=prize=punishment|separate=divide=join|solution=answer=problem|struggle=fight=|suggest=propose=
abundant=plentiful=scarce|accurate=correct=wrong|adapt=adjust=|anxious=worried=calm|artificial=man-made=natural|assist=help=|attempt=try=|beneficial=helpful=harmful|cautious=careful=reckless|combine=mix=separate|complicated=complex=simple|conflict=fight=peace|consequence=result=|convince=persuade=|courage=bravery=fear|decrease=lessen=increase|demonstrate=show=|distinct=different=similar|elaborate=detailed=plain|eliminate=remove=add|emerge=come out=|emphasize=stress=|essential=necessary=unnecessary|expand=grow=shrink|flexible=bendy=stiff|frequent=common=rare|gradual=slow=sudden|hesitate=pause=|immense=huge=tiny|independent=self-reliant=dependent|inhabit=live in=|investigate=look into=|maintain=keep=|necessary=needed=needless|obstacle=barrier=|obvious=clear=hidden|original=first=copied|permanent=lasting=temporary|persuade=convince=|recover=get well=|reliable=dependable=|require=need=|severe=harsh=mild|significant=important=minor|survive=live on=die|unique=special=common
abandon=leave behind=keep|accomplish=achieve=fail|accumulate=pile up=|acknowledge=admit=deny|alternative=option=|ambitious=daring=|anticipate=expect=|apparent=clear=unclear|appropriate=suitable=unsuitable|authentic=real=fake|barrier=wall=|collaborate=work together=|compassion=kindness=cruelty|comprehensive=complete=partial|considerable=large=slight|consistent=steady=changing|contradict=go against=support|crucial=vital=unimportant|decline=drop=rise|deliberate=planned=accidental|deteriorate=get worse=improve|diminish=lessen=grow|diverse=varied=alike|endure=bear=|enhance=improve=weaken|evaluate=judge=|exaggerate=overstate=understate|exceed=go beyond=|fragile=delicate=sturdy|fundamental=basic=|genuine=real=fake|inevitable=certain=avoidable|innovative=creative=traditional|isolated=alone=connected|moderate=medium=extreme|neutral=fair=biased|obsolete=outdated=modern|persist=continue=quit|plausible=believable=unlikely|precise=exact=vague|prominent=noticeable=|prosper=succeed=fail|reluctant=unwilling=eager|resilient=tough=|restore=repair=ruin|reveal=show=hide|skeptical=doubtful=trusting|subtle=slight=obvious|thrive=flourish=wither|transform=change=|vague=unclear=clear|vulnerable=weak=protected`.split('\n').forEach((g,i)=>g.split('|').forEach(x=>{const[w,s,a]=x.split('=');SA[w]={l:i+1,s,a}}));
/* 형태 바꾸기: 기본형|문장({정답})|오답|오답|오답|도움말 */
const WF={};`run|The dog is {running} in the park.|run|runs|runned|is 뒤에는 -ing 꼴이 와요.
play|We {played} soccer yesterday.|play|plays|playing|yesterday는 지난 일이에요.
cat|I see three {cats} on the wall.|cat|cates|catses|둘 이상이면 -s를 붙여요.
eat|She {eats} an apple every day.|eat|eating|eated|She 다음에는 -s가 붙어요.
big|An elephant is {bigger} than a dog.|big|biggest|more big|than이 있으면 비교하는 말이에요.
jump|The frog {jumped} into the pond.|jumping|jump|jumpen|지난 일을 말할 때 -ed를 붙여요.
box|There are five {boxes} in the room.|box|boxs|boxies|x로 끝나는 말에는 -es를 붙여요.
sleep|The baby is {sleeping} now.|sleep|sleeps|slept|now, is와 어울리는 꼴을 찾아요.
go|We {went} to the zoo last week.|go|goed|goes|go의 지난 꼴은 특별해요.
tall|My dad is the {tallest} in my family.|tall|taller|most tall|the가 있으면 ‘가장’이라는 뜻이에요.
#
carry|He {carried} the box upstairs last night.|carry|carryed|carries|y를 i로 바꾸고 -ed를 붙여요.
swim|They are {swimming} in the lake.|swim|swiming|swam|swim은 m을 한 번 더 써요.
baby|The {babies} are crying.|baby|babys|babyes|y를 i로 바꾸고 -es를 붙여요.
write|Mina {wrote} a letter last night.|write|writed|written|write의 지난 꼴은 특별해요.
happy|Leo smiled {happily}.|happy|happiness|happier|‘행복하게’라는 뜻이 되려면 -ly 꼴이 필요해요.
wash|I {wash} my hands before lunch every day.|washes|washing|washed|I 다음에는 기본형을 써요.
easy|This puzzle is {easier} than that one.|easy|easiest|more easy|than과 함께 쓰는 꼴이에요.
see|We {saw} a rainbow this morning.|see|seed|seen|see의 지난 꼴은 특별해요.
leaf|The {leaves} turn red in fall.|leaf|leafs|leafes|f가 ve로 바뀌어요.
wait|We are {waiting} for the bus.|wait|waits|waited|are 뒤에는 -ing 꼴이 와요.
#
decide|She has {decided} to join the band.|decide|deciding|decides|has 뒤에는 -ed 꼴이 와요.
choose|He {chose} the red bike yesterday.|choose|choosed|chosen|choose의 지난 꼴은 특별해요.
care|Be {careful} with the knife.|care|carefully|caring|‘조심스러운’이라는 뜻의 말이 필요해요.
quick|The rabbit ran {quickly}.|quick|quicker|quickness|어떻게 달렸는지 말해 줘요.
freeze|The lake was {frozen} all winter.|freeze|freezed|freezing|‘얼어 있는’ 상태를 나타내요.
visit|My uncle is {visiting} us this weekend.|visit|visits|visited|is 뒤의 꼴을 생각해요.
discover|Who {discovered} this island long ago?|discover|discovering|discovers|long ago는 지난 일이에요.
help|Thank you for your {kindness}.|kind|kindly|kinder|your 뒤에는 이름을 나타내는 말이 와요.
use|This map is very {useful}.|use|using|user|very 뒤에는 꾸며 주는 말이 와요.
break|The window was {broken} by the ball.|break|breaked|breaking|‘깨진’ 상태를 나타내요.
#
collect|He enjoys {collecting} stamps.|collect|collects|collected|enjoy 뒤에는 -ing 꼴이 와요.
create|The {creator} of the game is only twelve.|create|creating|creative|‘만든 사람’을 뜻하는 말이에요.
danger|Swimming here is {dangerous}.|danger|dangerously|endanger|is 뒤에서 어떤지 말해 줘요.
invent|The {invention} of the wheel changed the world.|invent|invented|inventing|‘발명’이라는 이름말이 필요해요.
grow|My plant has {grown} two inches.|grow|grew|growing|has 뒤에는 특별한 꼴이 와요.
patient|She waited {patiently}.|patient|patience|patients|어떻게 기다렸는지 말해 줘요.
act|The {actor} forgot his lines.|act|action|active|연기하는 사람이에요.
improve|His writing has {improved} a lot.|improve|improving|improves|has 뒤의 꼴을 생각해요.
agree|We finally reached an {agreement}.|agree|agreeing|agreeable|an 뒤에는 이름말이 와요.
prevent|Seat belts help {prevent} injuries.|prevents|prevented|prevention|help 뒤에는 기본형이 와요.
#
adapt|The {adaptation} took thousands of years.|adapt|adapted|adaptable|The 뒤에는 이름말이 와요.
survive|Only three trees have {survived} the fire.|survive|surviving|survival|have 뒤의 꼴이에요.
communicate|Good {communication} solves many problems.|communicate|communicated|communicating|‘의사소통’이라는 이름말이에요.
rely|We need a {reliable} source.|rely|relying|reliably|source를 꾸며 주는 말이에요.
persuade|Her speech was very {persuasive}.|persuade|persuasion|persuaded|very 뒤에는 꾸며 주는 말이 와요.
hesitate|He answered without {hesitation}.|hesitate|hesitated|hesitant|without 뒤에는 이름말이 와요.
gradual|The sky {gradually} turned dark.|gradual|grade|more gradual|어떻게 변했는지 말해 줘요.
obvious|The answer was {obviously} wrong.|obvious|more obvious|obviousness|wrong을 꾸며 주는 말이에요.
expand|The city is {expanding} quickly.|expand|expanded|expansion|is 뒤의 꼴을 생각해요.
require|Is a password {required}?|require|requiring|requirement|‘필요로 되는’이라는 뜻이에요.
#
evaluate|The {evaluation} was fair.|evaluate|evaluated|evaluating|The 뒤에는 이름말이 와요.
transform|The {transformation} was amazing.|transform|transformed|transforming|‘변화’라는 이름말이에요.
restore|The old bridge has been {restored}.|restore|restoring|restoration|has been 뒤의 꼴이에요.
consist|She has been {consistently} kind.|consistent|consistency|consist|kind를 꾸며 주는 말이에요.
collaborate|The book was a {collaborative} effort.|collaborate|collaboration|collaboratively|effort를 꾸며 주는 말이에요.
reluctant|He {reluctantly} agreed to help.|reluctant|reluctance|more reluctant|agreed를 꾸며 줘요.
analyze|A careful {analysis} showed the cause.|analyze|analyzed|analytical|careful이 꾸며 주는 이름말이에요.
exaggerate|That story is an {exaggeration}.|exaggerate|exaggerated|exaggerating|an 뒤에는 이름말이 와요.
precise|Measure it {precisely}.|precise|precision|more precise|어떻게 재는지 말해 줘요.
endure|Marathon runners need {endurance}.|endure|endured|enduring|need 뒤에는 이름말이 와요.`.split('\n#\n').forEach((g,i)=>WF[i+1]=g.split('\n').map(x=>x.split('|')));
/* 표현 노트: 문장|오답|오답|오답|우리말 뜻 */
const NT={conj:['접속사','문장과 문장을 이어 주는 말'],prep:['전치사','어디에, 언제를 알려 주는 말'],feel:['감정 표현','기분을 나타내는 말']};
const NQ={conj:`I like apples {and} bananas.|but|or|because|나는 사과와 바나나를 좋아해요.
The soup is hot, {but} it is good.|or|because|so|수프는 뜨겁지만 맛있어요.
Do you want milk {or} juice?|and|so|because|우유를 원하나요, 아니면 주스를 원하나요?
I stayed home {because} I was sick.|but|or|although|아파서 집에 있었어요.
It was raining, {so} we took an umbrella.|because|or|but|비가 와서 우산을 가져갔어요.
Call me {when} you get home.|but|or|so|집에 도착하면 전화해 줘요.
{If} it snows, we will build a snowman.|But|Or|So|눈이 오면 눈사람을 만들 거예요.
Wash your hands {before} you eat.|after|so|but|먹기 전에 손을 씻어요.
We played outside {after} we finished our homework.|before|but|or|숙제를 끝낸 뒤 밖에서 놀았어요.
{Although} he was tired, he kept walking.|Because|So|If|피곤했지만 계속 걸었어요.
Wait here {until} I come back.|because|so|and|내가 돌아올 때까지 여기서 기다려요.
She hummed a song {while} she was cooking.|until|or|so|요리하면서 노래를 흥얼거렸어요.
You will miss the train {unless} you hurry.|because|and|so|서두르지 않으면 기차를 놓칠 거예요.
He has lived here {since} he was born.|until|unless|or|그는 태어난 때부터 여기 살았어요.`,
prep:`The cat is {under} the table.|on|in|at|고양이가 탁자 아래에 있어요. (바닥에 있어요)
The milk is {in} the cup.|on|under|at|우유가 컵 안에 있어요.
My birthday is {in} May.|on|at|to|내 생일은 5월이에요.
We have art class {on} Monday.|in|at|to|월요일에 미술 수업이 있어요.
The movie starts {at} seven o'clock.|on|in|from|영화는 일곱 시에 시작해요.
The picture is {on} the wall.|in|under|to|그림이 벽에 걸려 있어요.
Sit {between} Mom and Dad.|under|at|from|엄마와 아빠 사이에 앉아요.
The dog is hiding {behind} the door.|at|of|from|개가 문 뒤에 숨어 있어요.
This letter is {from} my grandma.|to|at|under|할머니에게서 온 편지예요.
We walked {across} the bridge.|between|at|of|우리는 다리를 건너 걸어갔어요.
The bird flew {over} the house.|of|at|between|새가 집 위로 날아갔어요.
I am good {at} drawing.|in|on|to|나는 그림을 잘 그려요. (be good at)
She is afraid {of} spiders.|at|on|to|그녀는 거미를 무서워해요. (be afraid of)
We are looking {for} our dog.|at|of|to|우리는 개를 찾고 있어요. (look for)
He is interested {in} space.|on|at|to|그는 우주에 관심이 있어요. (be interested in)
Please take care {of} the plants.|for|at|on|식물을 돌봐 주세요. (take care of)`,
feel:`I won the race! I am so {proud}.|bored|scared|sleepy|달리기에서 이겼어요! 정말 자랑스러워요.
There is nothing to do. I am {bored}.|proud|surprised|thankful|할 일이 없어요. 지루해요.
My friend moved away. I feel {lonely}.|excited|proud|amused|친구가 이사를 갔어요. 외로워요.
We go to the beach tomorrow! I am {excited}.|bored|lonely|ashamed|내일 바다에 가요! 신나요.
I have a big test today. I feel {nervous}.|bored|amused|thankful|오늘 큰 시험이 있어요. 긴장돼요.
I heard a loud noise at night. I was {scared}.|proud|thankful|bored|밤에 큰 소리를 들었어요. 무서웠어요.
You helped me a lot. I am {thankful}.|jealous|bored|scared|나를 많이 도와줬어요. 고마워요.
I didn't expect a party! I was {surprised}.|sleepy|bored|lonely|파티가 있을 줄 몰랐어요! 놀랐어요.
I told a lie, and now I feel {guilty}.|proud|amused|excited|거짓말을 해서 마음에 걸려요.
My brother got a new bike. I am a little {jealous}.|thankful|scared|sleepy|형이 새 자전거를 받았어요. 조금 부러워요.
I lost my mom's ring. I am really {worried}.|amused|bored|proud|엄마 반지를 잃어버렸어요. 정말 걱정돼요.
The directions made no sense. I was {confused}.|thankful|jealous|proud|설명이 말이 안 됐어요. 헷갈렸어요.
The game was canceled. We were {disappointed}.|amused|proud|relaxed|경기가 취소됐어요. 실망했어요.
A warm bath makes me feel {relaxed}.|nervous|guilty|jealous|따뜻한 목욕을 하면 편안해져요.
I dropped my tray in front of everyone. I was {embarrassed}.|relaxed|thankful|bored|모두 앞에서 식판을 떨어뜨렸어요. 창피했어요.
I tried ten times, but the door would not open. I got {frustrated}.|relaxed|amused|proud|열 번이나 해 봤지만 문이 열리지 않았어요. 답답했어요.`};
