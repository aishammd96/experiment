/* AI Readiness for Company Guidance drawings, made only of code. Navy ink on paper: tapered lines, speckled clothes, small doodles,
   and one coral accent. Each drawing is [viewBox, svg markup]; the page reads them from window.DA_DRAWINGS. */
(function(){
const INK="var(--navy-900)",PAPER="var(--surface-page)",HOT="var(--coral-500)",BUTTER="var(--butter-100)";
let seed=11,uid=0;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,f=n=>+n.toFixed(1);
/* a smooth curve through points */
const curve=(p,close)=>{const g=i=>close?p[(i+p.length)%p.length]:p[Math.max(0,Math.min(p.length-1,i))];let d=`M${f(p[0][0])} ${f(p[0][1])}`;
  for(let i=0;i<p.length-(close?0:1);i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}return d+(close?"Z":"")};
/* a pen stroke that swells in the middle and thins at both ends */
const pen=(p,w=6,c=INK,lo=.25)=>{const s=[],n=9;for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],q=p[i+1],e=p[Math.min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,h=j=>.5*(2*b[j]+(q[j]-a[j])*t+(2*a[j]-5*b[j]+4*q[j]-e[j])*t*t+(3*b[j]-a[j]-3*q[j]+e[j])*t*t*t);s.push([h(0),h(1)])}}s.push(p[p.length-1]);
  const L=[],R=[];s.forEach((q,i)=>{const a=s[Math.max(0,i-1)],b=s[Math.min(s.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,r=w/2*(lo+(1-lo)*Math.pow(Math.sin(Math.PI*i/(s.length-1)),.6));L.push([q[0]-(b[1]-a[1])/l*r,q[1]+(b[0]-a[0])/l*r]);R.unshift([q[0]+(b[1]-a[1])/l*r,q[1]-(b[0]-a[0])/l*r])});
  return `<path fill="${c}" d="M${L.concat(R).map(q=>f(q[0])+" "+f(q[1])).join("L")}Z"/>`};
const pens=(list,w,c,lo)=>list.map(p=>pen(p,w,c,lo)).join("");
const shape=(d,fill=PAPER,w=6,c=INK)=>`<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const line=(d,w=6,c=INK)=>shape(d,"none",w,c);
const dot=(x,y,r,c=INK)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const at=(x,y,s,m,r=0,flip)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${flip?-s:s} ${s})">${m}</g>`;
/* dark cloth with paper speckles */
const cloth=(d,[x0,y0,x1,y1],n=170)=>{const id="da-c"+(++uid),k=["","",""];for(let i=0;i<n;i++){const x=x0+rnd()*(x1-x0),y=y0+rnd()*(y1-y0),q=rnd();k[q<.55?0:q<.88?1:2]+=`M${f(x)} ${f(y)}l${f(rnd()*3)} ${f(rnd()*4)}`}
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${shape(d,INK,5)}<g clip-path="url(#${id})" fill="none" stroke="${PAPER}" stroke-linecap="round"><path stroke-width="2.4" d="${k[0]}"/><path stroke-width="4" d="${k[1]}"/><path stroke-width="6.5" d="${k[2]}"/></g>`};

/* ── a head, three-quarter view, facing right. Chin near 0,155 ── */
const FACE="M-104 -40C-106 10 -104 60 -92 90C-66 122 -22 150 20 156C72 152 112 112 124 62C127 30 126 0 122 -46L60 -110L-60 -110Z";
const MOODS={
  think:{brow:[[[-72,-18],[-40,-29],[-2,-25]],[[50,-33],[82,-42],[116,-39]]],lid:1,look:7,up:-7,mouth:[[20,100],[40,92],[60,94]]},
  worry:{brow:[[[-70,-14],[-38,-28],[-6,-40]],[[58,-46],[84,-38],[114,-24]]],lid:0,look:0,up:-2,mouth:[[14,98],[26,92],[38,99],[50,92],[62,97]]},
  smile:{brow:[[[-72,-34],[-40,-47],[-6,-42]],[[52,-46],[83,-53],[114,-40]]],lid:0,look:2,up:0,mouth:[[12,88],[32,101],[58,91]]},
  sure:{brow:[[[-72,-34],[-40,-44],[-6,-37]],[[52,-43],[83,-53],[114,-42]]],lid:0,look:4,up:0,mouth:[[16,96],[36,99],[62,88]]},
};
/* everyone's eyes: a clean curved lid and a catch of light. lid:1 lowers the lid, for people who are worn out or puzzled */
const eyeAt=(m,x,y)=>{const X=x+m.look,Y=y+(m.lid?11+m.up*.4:9);
  return`<ellipse cx="${X}" cy="${Y}" rx="12.5" ry="${m.lid?16:18}" fill="${INK}"/>`+(m.lid?`<path d="M${x-26} ${y+2}Q${x-2} ${y-13} ${x+28} ${y-1}V${y-24}H${x-26}Z" fill="${PAPER}"/>`:"")+
    `<circle cx="${X+4}" cy="${m.lid?y+7:y+2}" r="${m.lid?3.8:4.2}" fill="${PAPER}"/>`+pen(m.lid?[[x-27,y+4],[x-13,y-4],[x+3,y-7],[x+18,y-5],[x+30,y+1]]:[[x-25,y+2],[x-14,y-10],[x+3,y-15],[x+19,y-10],[x+29,y+1]],7.5,INK,.35)};
const face=(mood)=>{const m=MOODS[mood],eye=(x,y)=>eyeAt(m,x,y);
  return eye(-34,4)+eye(84,-6)+pens(m.brow,7,INK,.3)+pen([[40,6],[48,28],[60,46],[56,56],[46,60]],6,INK,.3)+pen(m.mouth,5.5,INK,.35)};
const ear=shape("M-98 14C-122 -8 -156 6 -154 42C-152 76 -118 96 -92 86",PAPER,6)+pen([[-110,34],[-126,28],[-137,44],[-126,56],[-122,70]],5);
const jaw=pen([[-93,88],[-66,118],[-22,145],[20,155],[70,142],[108,102],[124,60],[124,10],[122,-44]],9,INK,.35);
/* Aisha's own face is a little shorter than the others: the same chin, and MINE sets the whole head a little lower and less tall */
const MYFACE="M-104 -40C-106 10 -104 60 -92 90C-66 122 -22 151 20 157C72 153 112 112 124 62C127 30 126 0 122 -46L60 -110L-60 -110Z",myJaw=pen([[-93,88],[-66,118],[-22,146],[20,156],[70,143],[108,102],[124,60],[124,10],[122,-44]],9,INK,.35),MINE=m=>`<g transform="translate(0 12) scale(1.01 .93)">${m}</g>`;
const locks=(l,w=4)=>pens(l,w,INK,.05);
const curls=(c,r)=>c.map(([x,y,k=1])=>dot(x,y,f(r*k))).join("")+c.map(([x,y,k=1],i)=>{const a=(i*2.1)%6.28,q=r*k*.52,g=t=>[x+q*Math.cos(a+t),y+q*Math.sin(a+t)];return pen([g(0),g(.9),g(1.8),g(2.7)],r*.24,PAPER,.05)}).join("");
const HAIR={
  /* a topknot: the hair is swept up from a centre part and wound into a loose bun on the crown */
  bun:{back:shape("M-36 -184C-74 -192 -88 -226 -70 -250C-62 -276 -30 -290 -4 -284C24 -298 66 -284 74 -254C92 -230 80 -194 46 -184Z")+
      /* two twists of hair, one wound over the other */
      pens([[[-70,-250],[-44,-262],[-8,-254],[24,-232],[44,-202]],[[74,-254],[54,-262],[30,-256],[8,-243]]],6)+
      locks([[[-74,-228],[-46,-240],[-14,-232],[8,-214]],[[-62,-206],[-38,-216],[-16,-208]],[[-46,-272],[-10,-270],[18,-256]],[[72,-232],[56,-238],[40,-234]],[[66,-210],[58,-216],[50,-216]],[[14,-284],[36,-284],[56,-274]]],4.4)+
      shape("M-38 -198C-16 -209 24 -209 46 -198L50 -178H-42Z",INK,3),
    front:shape("M-104 32C-146 -30 -140 -120 -82 -164C-30 -200 56 -196 98 -150C132 -112 134 -70 123 -34C116 -62 100 -84 74 -98C46 -112 22 -124 8 -142C-8 -118 -34 -100 -58 -84C-80 -66 -86 -34 -92 -4C-94 10 -98 22 -104 32Z")+
      locks([[[-26,-180],[-84,-146],[-118,-84],[-121,-24]],[[-20,-176],[-70,-138],[-100,-82],[-107,-14]],[[-12,-174],[-44,-138],[-80,-98]],[[-3,-174],[-14,-152],[-34,-128]],[[14,-174],[24,-152],[46,-130]],[[24,-178],[56,-146],[92,-112]],[[32,-181],[84,-148],[114,-92]]])+
      pens([[[124,-40],[135,-6],[129,30]]],5)},
  bob:{back:shape("M-60 -170C-150 -150 -160 -40 -172 40C-180 90 -214 120 -214 150C-196 176 -170 172 -164 164C-150 184 -120 182 -112 172C-96 186 -70 180 -56 160L104 150C120 160 140 158 150 146C172 150 196 134 200 108C196 70 168 30 156 -30C150 -110 120 -170 40 -186Z")+locks([[[-160,30],[-176,90],[-194,144]],[[-146,60],[-160,110],[-160,160]],[[-128,86],[-136,130],[-116,170]],[[-104,106],[-104,140],[-80,170]],[[150,10],[172,70],[170,126]],[[140,50],[158,96],[148,138]]]),
    front:shape("M-104 36C-150 0 -156 -100 -92 -152C-40 -196 50 -196 98 -152C134 -116 138 -70 128 -30C80 -40 -10 -84 -52 -140C-60 -90 -80 -40 -98 -8C-98 10 -100 24 -104 36Z")+locks([[[-116,-6],[-118,-70],[-84,-128]],[[-134,-30],[-126,-100],[-76,-154]],[[-40,-132],[20,-84],[96,-48]],[[-20,-150],[44,-108],[112,-56]],[[10,-168],[76,-130],[120,-70]],[[-60,-156],[-40,-172],[-10,-178]]])},
  curly:{back:curls([[-126,-20],[-140,-66],[-124,-112],[-92,-150],[-46,-176],[4,-186],[54,-178],[98,-150],[126,-108],[134,-62],[122,-26,.6],[-118,18,.7]],38),
    front:curls([[-104,-66],[-84,-108],[-46,-132],[-2,-140],[44,-134],[84,-112],[108,-78,.9],[-108,-22,.8],[-64,-84,.7],[-20,-104,.8],[26,-104,.8],[68,-86,.7]],33)},
  crop:{back:"",front:shape("M-106 30C-118 0 -134 -60 -118 -108C-98 -168 -30 -196 34 -188C92 -190 140 -150 134 -92C132 -70 128 -50 122 -34C118 -56 110 -72 92 -86C60 -78 20 -84 -14 -100C-40 -88 -66 -84 -80 -68C-84 -36 -92 0 -106 30Z",INK,5)+pens([[[-96,-40],[-92,-90],[-56,-134]],[[-70,-96],[-34,-134],[24,-154]],[[-28,-118],[24,-138],[84,-132]],[[30,-104],[74,-112],[108,-96]],[[-108,-84],[-88,-134],[-40,-166]],[[40,-172],[86,-162],[112,-132]]],5,PAPER,.05)},
  long:{back:shape("M-60 -170C-160 -150 -176 -40 -172 50C-168 120 -196 180 -206 250C-150 268 -96 262 -60 240L70 240C120 258 168 248 186 226C168 170 150 110 146 40C152 -60 130 -160 40 -186Z",INK,5)+pens([[[-150,40],[-150,130],[-176,226]],[[-128,90],[-126,170],[-146,244]],[[-106,120],[-100,180],[-112,248]],[[136,90],[140,150],[160,216]],[[118,120],[120,170],[134,228]]],5,PAPER,.05),
    front:shape("M-106 40C-150 0 -156 -100 -92 -152C-40 -196 50 -196 98 -152C134 -116 138 -60 126 -14C116 -58 84 -98 18 -148C0 -96 -50 -50 -88 -30C-96 -4 -98 20 -106 40Z",INK,5)+pens([[[-116,-8],[-116,-74],[-66,-130]],[[-94,-46],[-56,-84],[-10,-142]],[[-128,-40],[-112,-110],[-50,-160]],[[32,-150],[84,-116],[116,-62]],[[30,-172],[90,-138],[122,-84]]],5,PAPER,.05)},
};
const glasses=line("M-68 12C-70 -14 -4 -20 2 6C6 40 -58 46 -68 12ZM54 0C58 -24 112 -26 114 -4C116 32 62 38 54 0ZM2 2Q28 -10 54 -2M-68 6L-104 12",5.5);
const beard=shape("M-96 74C-84 116 -30 162 22 164C78 160 116 116 126 58C112 70 92 78 76 80C56 68 24 68 6 82C-24 92 -62 92 -96 74Z",INK,4)+`<path d="M14 96Q40 110 64 94Q42 86 14 96Z" fill="${PAPER}"/>`+pens([[[-60,104],[-36,126],[-10,140]],[[-20,112],[4,130],[30,138]],[[60,130],[84,112],[102,90]]],4,PAPER,.05);
/* in a round-neck sweater the neck ends in a curve that sits inside the collar */
const CREW=shape("M-54 100C-50 146 -54 180 -76 207C-44 254 40 256 68 209C52 186 46 168 48 140Z",PAPER,6)+`<path d="M-52 112C-20 146 10 160 48 150V166C10 172 -28 154 -52 128Z" fill="${INK}"/>`;
const head=({hair,mood,specs,bearded,wear})=>{const own=hair==="waves",set=own?MINE:m=>m;return set(HAIR[hair].back)+(wear==="sweater"?CREW:shape("M-58 100C-54 150 -58 190 -74 220L66 224C52 200 48 176 50 140Z",PAPER,6)+`<path d="${own?"M-52 110C-20 138 10 151 50 144V180C10 180 -30 160 -54 134Z":"M-52 112C-20 146 10 160 50 150V178C10 178 -30 158 -54 132Z"}" fill="${INK}"/>`)+set(`<path d="${own?MYFACE:FACE}" fill="${PAPER}"/>`+ear+(own?myJaw:jaw)+face(mood)+(bearded?beard:"")+(specs?glasses:"")+HAIR[hair].front)};

/* ── clothes ── */
const TORSO="M-78 206C-120 226 -178 232 -208 262C-244 300 -250 400 -258 560H250C244 400 240 300 206 262C178 234 112 226 70 208C40 250 -40 250 -78 206Z",BOX=[-260,200,255,560];
const sleeve=(c)=>pens([[[-168,344],[-160,430],[-170,560]],[[164,344],[158,430],[166,560]]],6,c,.05);
const BODY={
  jacket:()=>shape("M-80 200L-6 420L72 204Z",PAPER,5)+pen([[-52,262],[-6,276],[46,262]],5)+cloth("M-80 200C-120 222 -178 230 -208 262C-244 300 -250 400 -258 560H250C244 400 240 300 206 262C178 234 112 226 70 204C60 280 34 350 0 430C-34 350 -66 280 -80 200Z",BOX,230)+sleeve(PAPER)+pens([[[-96,232],[-112,300],[-78,304],[-20,410]],[[86,232],[102,298],[70,304],[24,404]]],5,PAPER,.1),
  sweater:()=>cloth(TORSO,BOX,230)+sleeve(PAPER)+pen([[-92,220],[-46,264],[0,274],[44,264],[84,222]],5,PAPER,.3),
  shirt:()=>shape(TORSO)+sleeve(INK)+shape("M-78 200L-14 262L-62 310L-108 224Z")+shape("M70 204L-14 262L36 312L96 226Z")+line("M-14 264V560",4)+dot(0,340,5)+dot(0,420,5)+dot(0,500,5)+line("M84 350H148V404L116 420L84 404Z",4),
};
const badge=line("M-64 236C-50 320 -30 360 -8 392M58 238C46 320 20 362 -8 392",7,PAPER)+shape("M-50 392H34V500H-50Z",PAPER,5)+shape("M-22 380H6V398H-22Z",HOT,4)+dot(-8,430,15)+`<path d="M-32 470C-28 446 12 446 16 470Z" fill="${INK}"/>`+line("M-34 484H18",4);
const person=o=>BODY[o.wear]()+(o.badge?badge:"")+head(o);

/* a hand holding an edge: thumb side toward the viewer */
const fist=(sleeve,edge,w=5)=>shape("M-19 66C-22 46 -40 28 -39 2C-38 -24 -18 -37 6 -36C30 -35 43 -18 41 4C41 24 27 40 21 66Z",PAPER,6)+pens([[[-10,-18],[12,-20],[34,-14]],[[-10,0],[12,-1],[38,4]],[[-8,18],[12,18],[32,22]]],4.5)+
  shape("M-29 52Q0 60 30 52Q35 66 31 82Q0 90 -30 82Q-35 66 -29 52Z",sleeve,w,edge)+pens([-14,1,16].map(x=>[[x,62],[x*1.05,70],[x*1.02,79]]),4,edge,.4);
const grip=fist(HOT,INK,6);
/* the same hand without a cuff */
const palm=shape("M-34 60C-44 24 -40 -8 -20 -26C-4 -40 22 -36 34 -20C46 -6 44 14 34 26C36 44 30 62 22 74Z",PAPER,6)+pens([[[-14,-14],[6,-12],[30,-8]],[[-14,6],[8,8],[34,10]],[[-10,26],[8,28],[30,28]]],4.5);
/* ── objects ── */
const sheet=(w,h,n,{fill=PAPER,hot=true}={})=>{let s=shape(`M${-w/2} ${-h/2+2}L${w/2-22} ${-h/2}L${w/2} ${-h/2+22}L${w/2-1} ${h/2}L${-w/2+1} ${h/2-1}Z`,fill,5)+line(`M${w/2-22} ${-h/2}L${w/2-21} ${-h/2+23}L${w/2} ${-h/2+22}`,4);
  for(let i=0;i<n;i++){const y=-h/2+26+i*((h-44)/Math.max(1,n-1)),e=[.36,.3,.38,.1,.34,.24][i%6]*w;s+=i||!hot?pen([[-w*.36,y],[-w*.05,y+1.5],[e,y-.5]],4.5,INK,.4):pen([[-w*.36,y],[-w*.1,y+1],[w*.14,y]],9,HOT,.5)}return s};
const bubble=(w,h,m,fill=PAPER,tail=-1)=>shape(`M${-w/2+16} ${-h/2}C${-w/6} ${-h/2-4} ${w/6} ${-h/2-3} ${w/2-16} ${-h/2}Q${w/2+2} ${-h/2} ${w/2} ${-h/2+18}V${h/2-18}Q${w/2} ${h/2} ${w/2-16} ${h/2}H${tail<0?-w/2+40:w/2-18}L${tail<0?-w/2+15:w/2-15} ${h/2+25}L${tail<0?-w/2+18:w/2-40} ${h/2}H${-w/2+16}Q${-w/2-1} ${h/2} ${-w/2} ${h/2-18}V${-h/2+18}Q${-w/2} ${-h/2} ${-w/2+16} ${-h/2}Z`,fill,5)+m;
const ask=(c=HOT)=>pen([[-15,-16],[-10,-31],[6,-35],[18,-24],[12,-8],[0,2],[-1,16]],8.5,c,.6)+dot(-1,30,5.4,c);
const talk=(w)=>pens([[[-w/2,-9],[0,-11],[w/2,-9]],[[-w/2,9],[-w/8,8],[w/5,9]]],5.5,INK,.4);
/* ── doodles ── */
const plus=pens([[[-13,1],[0,-1],[13,0]],[[1,-14],[-1,0],[0,14]]],4.5),loop=pen([[-30,8],[-14,14],[2,6],[4,-10],[-8,-12],[-10,2],[6,12],[28,0]],4),wave=pen([[-24,2],[-12,-5],[0,3],[12,-4],[24,2]],4),spark=`<path fill="${INK}" d="M0 -16C2 -5 5 -2 16 0C5 2 2 5 0 16C-2 5 -5 2 -16 0C-5 -2 -2 -5 0 -16Z"/>`;
const rays=(r,n,a0=0,a1=6.28,w=4,c=INK)=>Array.from({length:n},(_,i)=>{const a=a0+(a1-a0)*i/(a1-a0>6?n:n-1),k=[Math.cos(a),Math.sin(a)];return pen([[k[0]*r,k[1]*r],[k[0]*(r+11),k[1]*(r+11)],[k[0]*(r+22),k[1]*(r+22)]],w,c)}).join("");

const NEW={hair:"bun",wear:"sweater",badge:true},MATE={hair:"curly",wear:"shirt",specs:true},STEW={hair:"long",wear:"jacket"},LEAD={hair:"crop",wear:"jacket",bearded:true};
const laptop=shape("M-150 0L-132 -176Q-130 -190 -116 -190H116Q130 -190 132 -176L150 0Z",PAPER,6)+line("M-112 -172H112",3)+pen([[0,-112],[14,-124],[26,-106],[4,-84],[-22,-104],[-12,-122],[0,-112]],7,HOT,.6)+shape("M-190 0H190L176 20H-176Z",PAPER,6);

const words=(x,y,rows,anchor="start")=>`<text font-family="var(--font-body)" font-size="26" fill="${INK}" text-anchor="${anchor}">${rows.map(([b,n],i)=>`<tspan x="${x}" y="${y+i*36}"><tspan font-weight="700">${b}</tspan>${n}</tspan>`).join("")}</text>`;

window.DA_DRAWINGS={
  newHire:["0 0 600 560",at(290,226,.74,person({...NEW,badge:false,mood:"think"}))+at(290,520,.94,laptop)+line("M30 541C200 536 400 545 580 540",6)+pens([[[80,552],[130,550],[180,553]],[[400,551],[450,553],[520,550]]],3)+at(476,86,1.45,bubble(74,66,at(0,2,.72,ask())))+at(84,110,1.1,plus)+at(100,214,1,loop)+at(490,232,1,plus)+at(462,318,1,wave)+at(76,322,1,wave)],
  stepOne:["0 0 640 400",at(176,196,.6,person({...NEW,mood:"worry"}))+at(470,196,.6,person({...MATE,mood:"smile"}),0,true)+at(300,64,1.15,bubble(74,66,at(0,2,.72,ask())))+at(42,120,1,plus)+at(604,90,1,spark)+at(600,226,.9,wave)+at(330,190,.9,loop)],
  stepTwo:["0 0 640 400",at(318,212,.58,person({...NEW,mood:"think"}))+at(104,164,1,sheet(140,184,6),-7)+at(536,164,1,sheet(140,184,6,{fill:BUTTER}),7)+at(104,304,1.3,pen([[-14,0],[-4,11],[18,-14]],8,INK,.5))+at(536,304,1.3,pen([[-14,0],[-4,11],[18,-14]],8,INK,.5))+at(410,60,1.15,ask())+at(222,50,1,plus)],
  stepThree:["0 0 640 400",(()=>{const d="M34 30C80 26 130 32 176 28C182 130 172 250 178 338C180 372 140 382 124 360C116 348 128 336 138 344M34 30C40 140 30 240 36 340C38 366 60 374 124 373";return line(d,5)+pen([[56,62],[80,64],[112,61]],10,HOT,.5)+Array.from({length:11},(_,i)=>pen([[56,88+i*23],[90,90+i*23],[[156,140,150,118][i%4],88+i*23]],4.5,INK,.4)).join("")})()+at(310,214,.52,person({...NEW,mood:"sure"}))+at(518,214,.52,person({...MATE,mood:"smile"}),0,true)+at(432,52,1.05,bubble(110,62,talk(66)))+at(212,60,1,plus)+at(600,70,.9,spark)],
  guideWriter:["0 0 640 400",shape("M262 40L604 36L608 300L258 304Z",PAPER,7)+line("M276 54L590 50L594 286L272 290Z",3)+at(420,160,.92,sheet(110,150,5),-4)+at(534,176,.92,sheet(110,150,5,{fill:BUTTER}),5)+dot(418,84,8,HOT)+dot(540,102,8,HOT)+line("M300 304L286 400M572 302L586 400",7)+at(186,196,.6,person({...STEW,mood:"smile"}))+shape("M228 408C238 350 284 300 330 262L366 292C334 330 314 366 308 408Z",INK,5)+pens([[[252,396],[268,352],[300,314]],[[322,276],[338,286],[352,300]]],3.4,PAPER,.1)+at(362,262,.74,palm,40)+at(40,110,1,spark)+at(66,64,.7,spark)],
  provenPathOwner:["0 0 640 400",at(236,196,.6,person({...LEAD,mood:"sure"}))+shape("M352 410V372C404 392 440 376 452 348L486 366C482 392 472 404 462 410Z",INK,5)+at(378,316,.95,shape("M-76 -88L62 -94L72 84L-66 92Z",BUTTER,6)+line("M-48 -89L-38 90",5)+pens([[[-22,-56],[10,-59],[42,-58]],[[-20,-36],[0,-38],[22,-37]]],6,INK,.5)+dot(14,20,27,HOT)+pen([[1,20],[11,31],[29,6]],8,PAPER,.6)+at(-70,44,.72,palm,-4)+at(80,30,.72,palm,4,true))+dot(470,104,9)+pens([[[476,104],[512,90],[526,116],[502,140],[514,172],[552,176]]],5)+at(572,176,.9,spark)+at(74,90,1,plus)+at(60,210,.9,loop)+at(560,270,.9,plus)],
  familiarSourceSeeker:["0 0 640 400",at(172,204,.58,person({hair:"bob",wear:"jacket",mood:"worry"}))+at(474,204,.58,person({...LEAD,wear:"shirt",mood:"smile"}),0,true)+at(262,54,1.05,bubble(74,66,at(0,2,.72,ask())))+at(398,58,1.05,bubble(104,62,talk(62),PAPER,1))+at(40,90,1,plus)+at(606,110,1,spark)+at(322,214,.9,wave)],
  results:["0 0 600 600",at(300,300,.72,person({...NEW,mood:"smile"}))+pens([[[176,92],[290,54],[404,86]],[[500,190],[540,270],[528,360]],[[100,190],[60,270],[70,360]]],5)+
    at(112,120,1,dot(0,0,50)+line("M0 -28L24 -19V0C24 16 12 25 0 30C-12 25 -24 16 -24 0V-19Z",5,PAPER)+pen([[-11,0],[-3,9],[13,-10]],6.5,HOT,.6))+
    at(488,120,1,shape("M-46 -16C-30 -44 6 -40 12 -14C16 6 0 20 -20 20C-44 20 -54 0 -46 -16Z",PAPER,7)+shape("M-8 -8C8 -34 46 -28 50 0C52 22 34 34 16 32C-8 30 -18 10 -8 -8Z","none",7)+rays(58,5,-2.6,-.6))+
    at(82,436,1,shape("M-34 -8A32 32 0 1 1 30 -8A32 32 0 1 1 -34 -8Z",PAPER,7)+pen([[-18,-14],[-10,-26],[4,-28]],5)+pen([[20,18],[34,32],[48,48]],13,HOT,.7))+
    at(520,432,1.05,bubble(96,72,`<path fill="${HOT}" transform="scale(1.3)" d="M0 -16C2 -5 5 -2 16 0C5 2 2 5 0 16C-2 5 -5 2 -16 0C-5 -2 -2 -5 0 -16Z"/>`))+at(206,40,.9,spark)+at(556,40,.8,plus)+at(36,40,.8,plus)],
  fixLabel:["0 0 640 300",at(320,150,1,shape("M-190 -124L158 -128L188 -98L186 122L-188 126Z",PAPER,6)+line("M158 -128L159 -97L188 -98",5)+shape("M-160 -98C-60 -102 60 -101 146 -98V-12C40 -9 -80 -8 -160 -11Z",BUTTER,5)+pens([[[-158,24],[-20,27],[150,23]],[[-158,56],[-40,54],[92,57]],[[-158,88],[-10,91],[126,87]]],6,INK,.4)+words(-142,-64,[["For: ","project teams"],["Next: ","request access"]]))+at(70,80,1,spark)+at(574,220,1,plus)+at(566,70,.9,loop)],
  fixWins:["0 0 640 300",at(216,170,1,sheet(170,200,6,{hot:false}),-8)+at(356,146,1,shape("M-150 -112L122 -116L150 -88L147 104L-148 108Z",PAPER,7)+line("M122 -116L123 -87L150 -88",5)+words(-124,-62,[["Follow this one",""]])+pens([[[-124,-26],[-10,-23],[108,-27]],[[-124,8],[-30,6],[70,9]],[[-124,42],[-40,44],[36,41]]],6,INK,.4))+at(476,226,1,shape("M-18 20L-34 66L-10 56L2 72L10 24Z",HOT,5)+shape("M14 22L38 62L14 58L0 70L-6 24Z",HOT,5)+shape(curve(Array.from({length:20},(_,i)=>{const a=i*Math.PI/10,q=i%2?32:41;return[q*Math.cos(a),q*Math.sin(a)]}),true),HOT,5)+pen([[-14,1],[-3,13],[18,-13]],9,PAPER,.6))+at(560,70,1,spark)+at(64,64,1,plus)],
  fixLink:["0 0 640 300",[[132,"Team site"],[508,"Company site"]].map(([x,w],i)=>at(x,150,1,shape("M-106 -84C-40 -88 50 -87 104 -84L106 82C40 86 -50 85 -104 82Z",i?BUTTER:PAPER,6)+line("M-104 -52H105",5)+dot(-86,-68,5,HOT)+dot(-68,-68,5)+dot(-50,-68,5)+words(0,2,[[w,""]],"middle")+pens([[[-56,34],[0,36],[56,33]]],6,INK,.4))).join("")+pen([[258,122],[300,96],[348,98],[380,122]],8,HOT,.5)+pen([[356,120],[382,124],[384,98]],8,HOT,.5)+pen([[382,178],[340,204],[292,202],[260,178]],8,HOT,.5)+pen([[284,180],[258,176],[256,202]],8,HOT,.5)+at(320,150,.9,spark)+at(320,40,.9,plus)],
};

/* ── About page, "How I Work": Aisha (long curls, coral turtleneck). Parts with a hw- class move; see about.html ── */
/* Aisha's own two expressions: bright, and quietly sure of herself */
MOODS.bright={lid:0,brow:[[[-76,-40],[-46,-55],[-12,-50]],[[54,-51],[86,-55],[114,-37]]],look:3,up:0,mouth:[[2,88],[14,100],[34,105],[56,99],[70,84]]};
MOODS.bold={lid:0,brow:[[[-76,-38],[-46,-52],[-12,-46]],[[54,-54],[86,-60],[114,-42]]],look:4,up:0,mouth:[[6,94],[22,102],[44,100],[66,84]]};
/* a smooth closed outline through points */
const n1=v=>+v.toFixed(1),round=(a,b)=>{const p=a.concat(b.reverse()),m=(i,j)=>n1((p[i][0]+p[j][0])/2)+" "+n1((p[i][1]+p[j][1])/2),L=p.length;return"M"+m(L-1,0)+p.map((q,i)=>`Q${n1(q[0])} ${n1(q[1])} ${m(i,(i+1)%L)}`).join("")+"Z"};
/* a path that swings from side to side as it falls. a swing, l length of one wave, h phase */
const sway=(path,a,l,h=0)=>{const s=[];for(let i=0;i<path.length-1;i++){const p=path[Math.max(0,i-1)],b=path[i],q=path[i+1],e=path[Math.min(path.length-1,i+2)];for(let k=0;k<14;k++){const t=k/14,c=j=>.5*(2*b[j]+(q[j]-p[j])*t+(2*p[j]-5*b[j]+4*q[j]-e[j])*t*t+(3*b[j]-p[j]-3*q[j]+e[j])*t*t*t);s.push([c(0),c(1)])}}s.push(path[path.length-1]);
  let run=0;const N=s.length-1;return s.map((p,i)=>{if(i)run+=Math.hypot(p[0]-s[i-1][0],p[1]-s[i-1][1]);const q=s[Math.min(N,i+1)],o=s[Math.max(0,i-1)],d=Math.hypot(q[0]-o[0],q[1]-o[1])||1,g=a*Math.min(1,i/N*2.4)*(1+.12*i/N)*Math.sin(run/(l*(1-.06*i/N))*6.283+h);return[p[0]-(q[1]-o[1])/d*g,p[1]+(q[0]-o[0])/d*g]})};
/* a tapered stroke along points. grow: where it is widest, from 0 (the root) to 1 (the tip) */
const lick=(m,w,c,grow=.5,from=0,to=1)=>{const p=m.slice(Math.round((m.length-1)*from),Math.round((m.length-1)*to)+1),N=p.length-1,e=Math.log(.5)/Math.log(grow),edge=k=>p.map((q,i)=>{const a=p[Math.max(0,i-1)],b=p[Math.min(N,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,r=k*w/2*Math.pow(Math.sin(Math.PI*Math.pow(i/N,e)),.62);return[q[0]-(b[1]-a[1])/d*r,q[1]+(b[0]-a[0])/d*r]});return`<path d="${round(edge(1),edge(-1))}" fill="${c}"/>`};
/* a lock of hair, and the fine lines of light that run along it: [offset, from, to, width] */
const tresses=list=>{const m=list.map(([p,w,a,l,h,shine=[]])=>[sway(p,a,l,h),w,shine]);return m.map(([s,w])=>lick(s,w,INK,.42)).join("")+m.map(([s,,shine])=>shine.map(([o,from,to,w=6])=>lick(s.map(([x,y])=>[x+o,y]),w,PAPER,.5,from,to)).join("")).join("")};
/* loose strands of light that break up the dark: [path, width, swing, wave, phase] */
const strands=l=>l.map(([p,w,a,wave,h])=>lick(sway(p,a,wave,h),w,PAPER,.45)).join("");
/* Aisha's own hair: parted in the middle, close to the head, swept off the forehead, then loose waves that open out to wispy ends */
HAIR.waves={back:shape("M8 -232C-66 -236 -122 -200 -146 -138C-172 -72 -178 10 -184 90C-190 150 -186 206 -160 238C-134 268 -96 262 -58 210L-34 120H44L58 210C94 264 140 270 176 240C206 206 214 150 208 90C202 10 198 -72 174 -138C150 -198 84 -234 8 -232Z",INK,3)+
    tresses([[[[-120,-150],[-160,-70],[-182,20],[-196,110],[-214,196],[-206,262]],52,10,80,.4,[[-2,.3,.58]]],
      [[[-130,-60],[-168,40],[-178,130],[-184,220],[-176,300]],50,11,76,2.4,[[4,.42,.8]]],
      [[[-120,20],[-140,110],[-146,200],[-150,262],[-132,322]],48,11,72,.8,[[2,.5,.88]]],
      [[[-96,60],[-110,140],[-110,210],[-104,268],[-116,306]],40,10,68,3.2,[[2,.52,.86,5.5]]],
      [[[-160,110],[-182,190],[-184,246],[-194,292]],56,11,66,1.6],[[[190,120],[206,190],[204,246],[218,296]],54,11,68,3.6],
      [[[150,-150],[188,-66],[206,24],[222,104],[226,180],[244,246]],52,10,84,2.8,[[0,.24,.5]]],
      [[[160,-50],[194,40],[206,134],[204,216],[214,286]],50,11,74,.2,[[-4,.4,.78]]],
      [[[150,30],[166,116],[172,196],[164,262],[176,316]],48,11,78,2.2,[[-2,.5,.88]]],
      [[[122,60],[134,140],[132,206],[124,262],[106,300]],40,10,70,.6,[[0,.5,.84,5.5]]]])+
    strands([[[[-80,122],[-92,160],[-94,206]],4.5,6,56,1],[[[-206,130],[-212,168],[-208,212]],4.5,6,60,.4],
      [[[108,122],[120,160],[122,206]],4.5,6,56,2.2],[[[232,96],[240,140],[234,186]],4.5,6,60,3.2]]),
  front:shape("M-92 -60C-60 -118 -20 -140 16 -172C50 -138 88 -116 116 -60Z",PAPER,0)+
    /* the two curtains, each its own shape */
    shape("M18 -178C8 -148 -16 -130 -46 -106C-74 -82 -90 -48 -96 -8C-106 22 -102 48 -92 72C-88 96 -98 116 -90 140C-112 150 -140 140 -150 112C-164 40 -168 -60 -140 -140C-112 -206 -50 -236 10 -232C16 -214 20 -196 18 -178Z",INK,3)+
    shape("M14 -180C28 -150 52 -132 78 -108C102 -84 114 -50 122 -14C134 12 126 36 118 58C112 84 124 104 116 132C142 146 168 134 176 104C190 40 194 -60 168 -140C142 -204 78 -236 8 -232C6 -214 8 -196 14 -180Z",INK,3)+
    tresses([[[[-60,-110],[-104,-40],[-122,40],[-118,110],[-128,176]],40,8,86,1.2],[[[88,-112],[134,-40],[150,40],[144,112],[156,182]],40,8,84,2.2]])+
    /* curly bangs: short locks that fall from the parting, curl over the forehead and sweep out to the temples */
    tresses([[[[10,-206],[-40,-152],[-84,-104],[-114,-54],[-128,0]],38,9,66,.3,[[-2,.12,.6,6]]],
      [[[-14,-206],[-70,-162],[-112,-106],[-130,-44],[-126,24]],40,9,70,2.4,[[-2,.14,.72,6]]],
      [[[-40,-212],[-102,-172],[-144,-110],[-158,-44],[-164,20]],42,10,72,.6,[[0,.16,.6,5.5]]],
      [[[18,-206],[60,-154],[102,-106],[134,-56],[146,0]],38,9,68,3.3,[[2,.12,.58,6]]],
      [[[42,-206],[94,-164],[134,-108],[150,-46],[148,22]],40,9,72,.9,[[2,.16,.74,6]]],
      [[[66,-212],[126,-172],[166,-112],[182,-46],[186,14]],42,10,70,3.8,[[0,.18,.58,5.5]]]])+
    /* the crown: strands that leave the parting and roll over the top */
    strands([[[[4,-221],[-46,-215],[-84,-200],[-106,-184]],4.6,5,58,.6],[[[2,-209],[-24,-200],[-46,-184]],3.8,4.5,44,2.6],
      [[[22,-221],[72,-215],[110,-200],[132,-184]],4.6,5,58,3.6],[[[24,-209],[48,-200],[70,-184]],3.8,4.5,44,.2],
      /* beside the face */
      [[[-124,-50],[-134,-8],[-126,36],[-120,84],[-112,128]],5.4,8,64,.5],[[[-146,-30],[-156,24],[-150,78],[-142,124]],4.8,8,60,2.8],[[[-106,34],[-104,76],[-100,116]],3.6,4,46,1.2],
      [[[150,-50],[160,-8],[154,36],[148,84],[140,128]],5.4,8,64,3.4],[[[172,-30],[182,24],[178,78],[168,120]],4.8,8,60,.2],[[[132,34],[132,76],[128,114]],3.6,4,46,4]])};
/* a smooth open line through points */
const thru=p=>p.reduce((d,c,i)=>{if(!i)return`M${f(c[0])} ${f(c[1])}`;const z=p[Math.max(0,i-2)],a=p[i-1],n=p[Math.min(p.length-1,i+1)];return d+`C${f(a[0]+(c[0]-z[0])/6)} ${f(a[1]+(c[1]-z[1])/6)} ${f(c[0]-(n[0]-a[0])/6)} ${f(c[1]-(n[1]-a[1])/6)} ${f(c[0])} ${f(c[1])}`},"");
/* an arm: rounded shoulder, soft elbow, a forearm that swells and then narrows. s, e, w: shoulder, elbow, wrist. t: their widths. bow: 0 keeps both halves straight, so the elbow is the only bend */
const bent=(s,e,w,[a,b,c],bow=1)=>{const L1=Math.hypot(e[0]-s[0],e[1]-s[1]),L2=Math.hypot(w[0]-e[0],w[1]-e[1]),u=[(e[0]-s[0])/L1,(e[1]-s[1])/L1],v=[(w[0]-e[0])/L2,(w[1]-e[1])/L2],k=u[0]*v[1]-u[1]*v[0]>0?-1:1,R=Math.min(L1*.5,L2*.5,b*.62),mid=[];
  /* the middle of the arm, bowed a little outwards, with its width at each point */
  for(let i=0;i<6;i++){const q=i/6,l=(L1-R)*q,h=Math.sin(q*Math.PI)*4*k*bow;mid.push([s[0]+u[0]*l-u[1]*h,s[1]+u[1]*l+u[0]*h,a+(b-a)*q])}
  for(let i=0;i<=6;i++){const q=i/6,m=1-q;mid.push([m*m*(e[0]-u[0]*R)+2*m*q*e[0]+q*q*(e[0]+v[0]*R),m*m*(e[1]-u[1]*R)+2*m*q*e[1]+q*q*(e[1]+v[1]*R),b*(1+.05*Math.sin(q*Math.PI))])}
  for(let i=1;i<=7;i++){const q=i/7,l=R+(L2-R)*q,h=Math.sin(q*Math.PI)*5*k*bow;mid.push([e[0]+v[0]*l-v[1]*h,e[1]+v[1]*l+v[0]*h,b+(c-b)*(bow?q*q*(1.6-.6*q):q)])}
  const side=z=>mid.map(([x,y,h],i)=>{const p=mid[Math.max(0,i-1)],n=mid[Math.min(mid.length-1,i+1)],l=Math.hypot(n[0]-p[0],n[1]-p[1])||1;return[x-(n[1]-p[1])/l*h/2*z,y+(n[0]-p[0])/l*h/2*z,h]}),
    out=side(k),inn=side(-k).filter(([x,y,h])=>mid.every(m=>Math.hypot(m[0]-x,m[1]-y)>=m[2]/2-2.5)),
    cap=[180,150,120].map(d=>{const g=d*Math.PI/180;return[s[0]+u[0]*Math.cos(g)*a*.46-u[1]*k*Math.sin(g)*a/2,s[1]+u[1]*Math.cos(g)*a*.46+u[0]*k*Math.sin(g)*a/2]}),
    cap2=[120,150].map(d=>{const g=d*Math.PI/180;return[s[0]+u[0]*Math.cos(g)*a*.46+u[1]*k*Math.sin(g)*a/2,s[1]+u[1]*Math.cos(g)*a*.46-u[0]*k*Math.sin(g)*a/2]}),
    /* the crease is the point on the inside nearest the elbow */
    fold=inn.reduce((m,p)=>Math.hypot(p[0]-e[0],p[1]-e[1])<Math.hypot(m[0]-e[0],m[1]-e[1])?p:m),soft=inn.filter(p=>Math.hypot(p[0]-fold[0],p[1]-fold[1])>b*.13);
  return{fill:thru([...cap,...out,...soft.slice().reverse(),...cap2])+"Z",outer:thru([...cap,...out]),edge:thru(out.slice(1)),inner:thru(soft.slice(Math.min(3,soft.length-3))),
    box:[Math.min(s[0],e[0],w[0])-a/2,Math.min(s[1],e[1],w[1])-a/2,Math.max(s[0],e[0],w[0])+a/2,Math.max(s[1],e[1],w[1])+a/2]}};
/* the same arm for drawings that move: each edge is two straight lines joined by one curve, worked out from the pose alone, so the elbow never jumps between frames */
const hinge=(s,e,w,[a,b,c],k=7,tuck,from=.45)=>{const unit=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[(q[0]-p[0])/l,(q[1]-p[1])/l]},u=unit(s,e),v=unit(e,w),z=u[0]*v[1]-u[1]*v[0]>0?-1:1,off=(p,d,h)=>[p[0]-d[1]*h,p[1]+d[0]*h],go=(p,d,l)=>[p[0]+d[0]*l,p[1]+d[1]*l],P=p=>f(p[0])+" "+f(p[1]);
  /* one edge. m: 1 outside, -1 inside. soft: how far from the corner the curve starts */
  const edge=(m,soft)=>{const A=off(s,u,a/2*z*m),B=off(w,v,c/2*z*m),d=unit(A,off(e,u,b/2*z*m)),g=unit(off(e,v,b/2*z*m),B),n=((B[0]-A[0])*g[1]-(B[1]-A[1])*g[0])/(d[0]*g[1]-d[1]*g[0]),O=go(A,d,n);return{A,B,d,g,n,p:go(O,d,-soft),q:go(O,g,soft),c1:go(O,d,-soft*.42),c2:go(O,g,soft*.42)}},
    o=edge(1,b*.95),i=edge(-1,b*.26),x=go(s,u,-a*.46),bend=h=>`L${P(h.p)}C${P(h.c1)} ${P(h.c2)} ${P(h.q)}`,top=`Q${P(off(x,u,a*.44*z))} ${P(o.A)}`;
  /* tuck: a tightly folded arm, where the crease is hidden behind the wrist. The upper arm simply runs in behind the hand */
  if(tuck){const O=go(i.A,i.d,i.n);return`<path d="M${P(i.A)}Q${P(off(x,u,-a*.44*z))} ${P(x)}${top}${bend(o)}L${P(o.B)}L${P(i.B)}L${P(O)}Z" fill="${HOT}"/>`+line(`M${P(x)}${top}${bend(o)}L${P(o.B)}`,k)+line(`M${P(go(i.A,i.d,i.n*.05))}L${P(O)}`,k)}
  return`<path d="M${P(i.A)}Q${P(off(x,u,-a*.44*z))} ${P(x)}${top}${bend(o)}L${P(o.B)}L${P(i.B)}L${P(i.q)}C${P(i.c2)} ${P(i.c1)} ${P(i.p)}Z" fill="${HOT}"/>`+line(`M${P(x)}${top}${bend(o)}L${P(o.B)}`,k)+line(`M${P(go(i.A,i.d,i.n*from))}${bend(i)}L${P(i.B)}`,k)};
/* a coral sweater sleeve */
const knit=(s,e,w,t=[80,66,50],k=7,bow=1)=>{const b=bent(s,e,w,t,bow);return`<path d="${b.fill}" fill="${HOT}"/>`+line(b.outer,k)+line(b.inner,k)};
/* a whole arm: the sleeve ends in the hand's cuff, and the hand always lines up with the forearm. h: the hand. z: 1 or -1, which way it faces */
const reach=(s,e,h,z=1,k=1.15,sleeve=knit,hand=grip,t)=>{const d=Math.hypot(e[0]-h[0],e[1]-h[1]),x=(e[0]-h[0])/d,y=(e[1]-h[1])/d;return[sleeve(s,e,[h[0]+x*70*k,h[1]+y*70*k],t),`<g transform="translate(${f(h[0])} ${f(h[1])}) rotate(${f(Math.atan2(-x,y)*180/Math.PI)}) scale(${k*z} ${k})">${hand}</g>`]};
const folded=(s,e,w)=>hinge(s,e,w,[80,66,50],7,true),FIND=reach([146,284],[286,412],[394,172],1,1.15,(s,e,w)=>hinge(s,e,w,[80,66,50],7,false,.05)),SHOW=reach([146,284],[256,396],[250,130],1,1.15,(s,e,w)=>hinge(s,e,w,[80,66,50],7,false,.05)),FIX=reach([146,284],[190,446],[241,285],1,1.15,folded),CALL=reach([146,284],[222,436],[236,226]);
BODY.turtle=()=>shape("M-78 206C-112 222 -150 226 -172 250C-166 330 -142 400 -142 460C-142 500 -148 530 -150 560H146C144 530 138 500 138 460C138 400 160 330 168 248C146 224 108 220 70 208C40 250 -40 250 -78 206Z",HOT,7)+knit([-150,282],[-186,440],[-166,600])+pens([[[-70,470],[-44,478],[-16,474]],[[50,420],[78,430],[108,424]]],5);
const collar=shape("M-62 172C-30 192 30 192 58 168C64 190 72 210 80 226C40 258 -44 262 -86 228C-76 210 -68 190 -62 172Z",HOT)+pens([[[-40,192],[-44,214],[-50,234]],[[-12,198],[-13,222],[-15,246]],[[18,197],[20,220],[24,242]],[[44,188],[50,208],[58,228]]],3.6);
/* arm: the raised arm, tucked under the hair */
const me=(mood,arm="")=>BODY.turtle()+arm+head({hair:"waves",mood})+collar;
/* one step of a job. r tilts it, ok marks it as working */
const task=(x,y,i,ok,r=0)=>`<g class="hw-pop" style="--i:${i}">${at(x,y,1,shape("M-44 -37L43 -39L46 36L-43 39Z",ok?BUTTER:PAPER,6)+(ok?pen([[-19,1],[-5,16],[21,-15]],9.5,INK,.6):pens([[[-25,-10],[0,-12],[25,-10]],[[-25,10],[-8,9],[9,10]]],6,INK,.4)),r)}</g>`;
const spanner=shape("M-12 -18L-15 122Q-15 138 0 138Q15 138 15 122L12 -18C34 -28 38 -58 22 -78L16 -48L-16 -48L-22 -78C-38 -58 -34 -28 -12 -18Z",PAPER,6);
const pipe=d=>line(d,34)+line(d,22,PAPER);
/* the wrench arm at any angle: hand and elbow swing around the bolt, the shoulder stays put */
const fixSleeve=deg=>{const a=deg*Math.PI/180,X=361.1,Y=137,go=([x,y])=>[X+(x-X)*Math.cos(a)-(y-Y)*Math.sin(a),Y+(x-X)*Math.sin(a)+(y-Y)*Math.cos(a)];return reach([146,284],go([190,446]),go([241,285]),1,1.15,folded)[0]};
/* three turns of the wrench. Everything is set in the same frame, so the sleeve never leaves the hand */
window.DA_TURN=svg=>{const s=svg.querySelector(".hw-sleeve"),h=svg.querySelector(".hw-turn"),set=d=>{s.innerHTML=fixSleeve(d);h.setAttribute("transform",`rotate(${f(d*10)/10} 355 270)`)};
  const run=svg.daTurn=(svg.daTurn||0)+1,t0=performance.now()+300,step=n=>{if(svg.daTurn!==run)return;const p=Math.min(1,Math.max(0,(n-t0)/2700));set(-7*Math.sin(Math.PI*3*p)**2);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
Object.assign(window.DA_DRAWINGS,{
  /* a job laid out as four steps. She has found the spot where the second one never reaches the third */
  structure:["0 0 640 420",line("M352 58H476V130M476 270V346H590",6)+task(352,58,0,true)+task(476,58,1,true)+task(476,350,3,false,-7)+task(590,350,4,false,5)+
    at(145,196,.54,me("bright",FIND[0]))+line("M424 238L308 324",24)+line("M424 238L308 324",11,HOT)+dot(476,200,66,PAPER)+
    line("M476 138V162M476 262V240M467 224V213M485 224V213",7)+shape("M458 160H494V174Q494 186 482 186H470Q458 186 458 174Z",INK,3)+shape("M458 224H494V232Q494 244 482 244H470Q458 244 458 232Z",INK,3)+`<g class="hw-blink">${pens([[[429,180],[438,185],[446,190]],[[425,202],[435,202],[446,202]],[[429,224],[438,219],[446,214]],[[506,190],[514,185],[523,180]],[[506,202],[517,202],[527,202]],[[506,214],[514,219],[523,224]]],8,HOT,.55)}</g>`+
    `<circle cx="476" cy="200" r="66" fill="none" stroke="${INK}" stroke-width="11"/>`+at(145,196,.54,FIND[1])+at(26,48,1,plus)+at(262,44,.8,spark)+at(598,150,.9,spark)+at(584,232,1,plus)],
  drafts:["0 0 640 420",
    line("M112 96V62",6)+`<g class="hw-blink">${dot(112,50,13,HOT)}</g>`+rays(24,3,-2.4,-.74).replace(/<path/g,'<path transform="translate(112 50)"')+shape("M44 118Q44 98 64 98H160Q180 98 180 118V184Q180 204 160 204H64Q44 204 44 184Z",PAPER,7)+shape("M62 126Q62 116 72 116H152Q162 116 162 126V168Q162 178 152 178H72Q62 178 62 168Z",INK,4)+dot(92,142,10,BUTTER)+dot(132,142,10,BUTTER)+pen([[98,162],[112,168],[126,162]],5,BUTTER,.4)+line("M44 140H30V164H44M180 140H194V164H180",6)+line("M98 204V222M126 204V222",6)+shape("M50 242Q50 222 70 222H154Q174 222 174 242V430H50Z",PAPER,7)+line("M74 262H150M74 284H122",5)+dot(146,284,7,HOT)+
    [0,1,2,3].map(i=>`<g class="hw-pop" style="--i:${i}">${at(222+i*9,330-i*17,.8,sheet(124,92,3,{hot:false}),-9+i*5)}</g>`).join("")+line("M112 330C130 390 170 398 214 374",26)+line("M112 330C130 390 170 398 214 374",14,PAPER)+shape("M206 358Q232 352 240 368M206 386Q230 398 242 384",PAPER,8)+
    at(436,196,.54,me("bold",`<g class="hw-lift" style="--k:1.85">${SHOW[0]}</g>`))+`<g class="hw-lift">${at(578,176,.86,sheet(108,146,5,{fill:BUTTER}),6)+at(604,124,.9,dot(0,0,25,HOT)+pen([[-12,1],[-3,11],[14,-10]],8,PAPER,.6))+at(436,196,.54,SHOW[1])}</g>`+at(270,60,1,plus)+at(236,130,.8,spark)],
  process:["0 0 640 420",pipe("M355 420V270H470V356H640")+pipe("M560 210V356")+[[355,270],[470,270],[470,356]].map(([x,y])=>shape(`M${x-23} ${y-23}H${x+23}V${y+23}H${x-23}Z`,PAPER,6)).join("")+shape("M532 330H588V382H532Z",BUTTER,6)+dot(560,356,8)+
    [0,1,2].map(i=>`<g class="hw-drip" style="--i:${i}"><path transform="translate(${450+i*22} ${[396,404,394][i]})" d="M0 -12C6 -2 8 2 8 6A8 8 0 0 1 -8 6C-8 2 -6 -2 0 -12Z" fill="${HOT}"/></g>`).join("")+
    shape("M322 44Q322 28 338 28L598 24Q614 24 614 40L616 214Q616 230 600 230L340 234Q324 234 324 218Z",PAPER,7)+line("M323 66L614 62",5)+dot(344,47,6,HOT)+dot(364,47,6)+dot(384,47,6)+shape("M346 90L450 88V208L347 210Z",BUTTER,5)+pen([[372,152],[390,172],[424,126]],11,HOT,.6)+pens([[[474,104],[530,106],[590,102]],[[474,130],[520,131],[566,129]],[[474,156],[528,157],[584,154]]],6,INK,.4)+shape("M474 178H550V206H474Z",HOT,5)+
    at(160,196,.54,me("bold",`<g class="hw-sleeve">${FIX[0]}</g>`))+`<g class="hw-turn" style="transform-box:view-box;transform-origin:0 0">${at(322,306,.82,spanner,42)+at(160,196,.54,FIX[1])+shape("M343 270L349 260H361L367 270L361 280H349Z",HOT,5)}</g>`+at(26,48,1,plus)+at(292,30,.9,spark)],
});

/* ── About page, "What I Do": four small scenes that take turns. Parts with an sc- class move; see about.html ── */
const mv=(c,m,i=0)=>`<g class="${c}" style="--i:${i}">${m}</g>`,put=(x,y,m)=>`<g transform="translate(${x} ${y})">${m}</g>`,ground=line("M0 297H640",6);
const wheel=dot(0,0,29,PAPER)+dot(0,0,24)+dot(0,0,11,PAPER)+line("M-8 0H8M0 -8V8",3.5);
/* faces right: tall back, long hood, headlight in front */
const car=shape("M-112 -24C-116 -48 -114 -66 -106 -78L-90 -104C-84 -112 -76 -114 -66 -114H-4C8 -114 16 -110 24 -102L52 -72C96 -70 122 -62 124 -40V-24Z",HOT,7)+shape("M-88 -72L-72 -97H-40V-72Z",PAPER,5)+shape("M-24 -97H-4Q4 -97 10 -91L28 -72H-24Z",PAPER,5)+line("M-24 -58H-8",5)+shape("M122 -56H108Q100 -56 100 -48Q100 -40 108 -40H124Z",BUTTER,5)+line("M-113 -52H-104",9);
const cone=shape("M-24 0L-8 -52H8L24 0Z",HOT,6)+line("M-13 -34H13M-18 -16H18",6,PAPER)+line("M-34 0H34",7);
const panel=shape("M-62 0L-34 -78H70L42 0Z",INK,6)+line("M-48 -39H56M-28 0L0 -78M8 0L36 -78",4,PAPER),post=line("M4 -30V44M-15 46H23",7);
const puff=shape("M-34 14C-54 10 -52 -18 -30 -18C-26 -42 8 -44 14 -24C38 -30 48 4 28 14C10 22 -18 22 -34 14Z",PAPER,6);
const lens=shape("M-46 0A46 46 0 1 1 46 0A46 46 0 1 1 -46 0Z",PAPER,9)+pen([[-26,-8],[-18,-24],[0,-30]],6)+line("M34 34L74 74",20)+line("M36 36L72 72",8,HOT);
Object.assign(window.DA_DRAWINGS,{
  roads:["0 0 640 300",shape("M-10 214H650V297H-10Z",INK,6)+line(Array.from({length:9},(_,i)=>`M${i*100-40} 257H${i*100+14}`).join(""),7,BUTTER)+put(494,208,line("M0 0V-96",7)+shape("M-54 -164H42L68 -132L42 -100H-54Z",BUTTER,6)+put(-4,-130,mv("sc-pop",at(0,0,.62,ask()),9)))+put(84,210,cone)+put(306,250,mv("sc-drive",mv("sc-bump",car)+put(-62,-18,mv("sc-spin",wheel))+put(72,-18,mv("sc-spin",wheel))+mv("sc-whoosh",pens([[[-160,-90],[-146,-91],[-130,-90]],[[-174,-66],[-154,-67],[-132,-66]]],5.5,INK,.4))))+at(150,64,1,plus)],
  solar:["0 0 640 300",put(548,84,mv("sc-rise",dot(0,0,44,HOT)+rays(60,12,0,6.28,6)))+[0,1,2].map(i=>put(112+i*166,246,post+mv("sc-tilt",panel,i))).join("")+[0,1,2].map(i=>put(142+i*166,150,mv("sc-pop",spark,i+9))).join("")+put(120,70,mv("sc-drift",shape("M-60 20C-86 14 -78 -18 -52 -14C-44 -46 4 -48 14 -20C44 -32 66 14 34 20Z",PAPER,6)))+ground],
  emissions:["0 0 640 300",[0,1,2].map(i=>put(98,116,mv("sc-puff",puff,i))+put(178,140,mv("sc-puff",puff,i+.5))).join("")+shape("M72 297L82 122H114L124 297Z",HOT,7)+shape("M154 297L162 146H194L202 297Z",PAPER,7)+line("M80 156H116M159 178H197",6)+shape("M40 297V226L94 196V226L148 196V226L202 196V226L256 196V297Z",INK,6)+line("M66 262H94M120 262H148M174 262H202",14,BUTTER)+
    shape("M326 60L606 56L610 264L330 268Z",PAPER,7)+line("M356 236H582",5)+[[372,120],[426,92],[480,60],[534,34]].map(([x,h],i)=>put(x,234,mv("sc-grow",shape(`M0 0V${-h}H34V0Z`,i===3?HOT:BUTTER,5),i))).join("")+pen([[384,86],[450,112],[512,150],[572,184]],7,INK,.5)+pen([[548,186],[574,186],[570,160]],7,INK,.5)+line("M466 268V297",8)+ground],
  /* homepage only: the ground on the right has slipped, and the pipe under it bends where it moved */
  pipeline:["0 0 640 300",(()=>{const run="M-20 176H176C262 176 296 238 382 238H660",tree=(x,y,k)=>at(x,y,k,line("M0 0V-34",8)+shape("M-34 -28L0 -104L34 -28Z",BUTTER,6)),arrow=(x,y)=>line(`M${x} ${y}V${y+44}M${x-13} ${y+31}L${x} ${y+45}L${x+13} ${y+31}`,8,HOT);
    return shape("M-10 112H262L286 150L274 176L306 212L296 310H-10Z",PAPER,7)+shape("M650 168H300L322 196L310 232L338 262L330 310H650Z",PAPER,7)+tree(70,109,.9)+tree(142,109,.68)+tree(566,165,.9)+tree(500,165,.62)+
      pens([[[20,140],[44,143],[70,140]],[[120,142],[140,145],[164,142]],[[60,222],[92,226],[124,222]],[[26,262],[52,265],[80,262]],[[160,258],[192,262],[224,258]],[[440,196],[466,199],[494,196]],[[566,194],[588,197],[612,194]],[[402,284],[430,287],[460,284]],[[540,282],[570,285],[602,282]]],5,INK,.4)+
      line(run,38)+line(run,25,PAPER)+mv("sc-bend",line("M206 179C268 187 298 228 352 236",25,HOT))+[[96,176],[470,238],[574,238]].map(([x,y])=>line(`M${x} ${y-22}V${y+22}`,10)).join("")+mv("sc-drop",arrow(392,82)+arrow(436,82))+mv("sc-pop",pens([[[270,92],[276,76],[278,60]],[[296,98],[312,86],[324,72]],[[244,92],[238,78],[228,66]]],8,HOT,.5),4)})()],
  rules:["0 0 640 300",[[96,210,-16],[186,232,9],[286,214,-6],[392,234,14],[478,212,-10],[560,232,8]].map(([x,y,r],i)=>put(x,y,mv("sc-pop",at(0,0,1,sheet(104,134,5,{fill:i%3===1?BUTTER:PAPER,hot:i===3}),r),i*.6))).join("")+[[132,86,20],[300,58,-14],[520,80,12]].map(([x,y,r],i)=>put(x,y,mv("sc-flutter",at(0,0,.62,sheet(104,134,4,{hot:false}),r),i))).join("")+put(300,170,mv("sc-search",lens))+at(414,72,1.2,ask())+ground],
});

/* ── Contact page: Aisha on a tin can phone. contact-line.js draws the string (.ph-string) and moves the ph- parts ── */
/* a tin can on its side: open end left, string end right */
const TIN="color-mix(in srgb,var(--navy-900) 14%,var(--surface-page))",arc=(x,w=3)=>line(`M${x} -42A14 42 0 0 0 ${x} 42`,w),can=shape("M-46 -42H36V42H-46A14 42 0 0 1 -46 -42Z",TIN,6)+shape("M-27 -42H17A14 42 0 0 0 17 42H-27A14 42 0 0 1 -27 -42Z",BUTTER,4.5)+arc(-37,3.2)+arc(26.5,3.2)+
  dot(-19,-8,12.5,HOT)+shape("M-19 -17L-28 -22L-20 -23L-17 -30L-14 -23L-7 -21L-15 -17Z",INK,2)+
  `<ellipse cx="36" cy="0" rx="14" ry="42" fill="${TIN}" stroke="${INK}" stroke-width="6"/><ellipse cx="36" cy="0" rx="8.5" ry="31" fill="none" stroke="${INK}" stroke-width="3"/>`+dot(36,0,5.5);
Object.assign(window.DA_DRAWINGS,{
  phone:["0 0 640 420",at(160,196,.54,me("bright",CALL[0]))+at(300,250,1,can)+
    `<g class="ph-you">${shape("M576 362C579 382 580 400 579 420H633C630 398 623 374 612 354Z",INK,5)+at(568,250,1,can,0,true)}</g><path class="ph-string" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><circle class="ph-word" r="9" fill="${HOT}" stroke="${INK}" stroke-width="3" opacity="0"/>`+
    at(160,196,.54,CALL[1])+at(585,316,.62,fist(PAPER,INK,6),-12,true)+
    `<g class="ph-got">${at(372,84,1.2,bubble(120,66,`<text x="0" y="8" text-anchor="middle" font-family="var(--font-body)" font-size="24" font-weight="700" fill="${INK}">Got it!</text>`))}</g>`+at(34,70,1,plus)+at(566,110,1,spark)+line("M0 417H640",6)],
});

/* ── Kindex: Wanda Room, drawn from the same kit as everyone else (straight bob in line, speckled blazer, coral top) ── */
MOODS.sad={brow:[[[-72,-10],[-40,-22],[-8,-38]],[[56,-44],[84,-34],[116,-18]]],lid:1,look:2,up:3,mouth:[[10,102],[34,88],[60,99]]};
HAIR.wanda={back:shape("M10 -198C-92 -204 -152 -140 -162 -48C-170 36 -184 92 -208 134C-196 154 -178 160 -160 152C-148 174 -118 178 -98 162L-60 150H100L112 162C134 178 164 174 174 152C192 160 210 152 218 132C196 92 188 36 184 -48C174 -140 112 -202 10 -198Z",PAPER,6),
  front:`<path fill="${PAPER}" d="M-36 -176C-104 -170 -144 -110 -146 -30L-142 6C-122 2 -108 -6 -98 -16C-66 -50 -44 -96 -36 -146C2 -88 66 -54 132 -36L166 -34C164 -110 104 -186 10 -186Z"/>`+
    pens([[[-34,-158],[-44,-104],[-68,-54],[-106,-10]],[[-36,-158],[0,-96],[60,-58],[136,-34]]],7,INK,.35)+
    pens([[[-46,-150],[-84,-112],[-112,-50]],[[-60,-164],[-112,-120],[-134,-46]],[[-16,-150],[36,-102],[100,-72]],[[4,-164],[66,-134],[122,-84]],[[26,-180],[98,-150],[144,-84]],[[-40,-172],[-20,-182],[6,-182]],
      [[-160,96],[-168,124],[-160,150]],[[-136,104],[-138,134],[-126,162]],[[-114,102],[-112,130],[-98,158]],[[132,70],[128,116],[114,158]],[[152,-10],[156,70],[146,146]],[[168,30],[178,90],[174,148]],[[140,-30],[142,20],[138,56]]],4.5,INK,.1)};
BODY.blazer=()=>shape("M-80 200L-6 420L72 204Z",HOT,5)+shape("M-80 200L-54 262Q-6 292 46 262L72 204Z",PAPER,5)+cloth("M-80 200C-118 222 -152 230 -172 254C-164 330 -140 400 -140 460C-142 500 -152 530 -156 562H152C148 530 138 500 136 460C136 400 160 330 168 252C148 228 112 224 70 204C60 280 34 350 0 430C-34 350 -66 280 -80 200Z",BOX,170)+
  pens([[[-96,232],[-112,300],[-78,304],[-20,410]],[[86,232],[102,298],[70,304],[24,404]]],5,PAPER,.1)+pen([[0,432],[4,496],[-4,560]],5,PAPER,.2)+dot(14,452,5,PAPER);
const wanda=mood=>person({hair:"wanda",wear:"blazer",mood});
/* a speckled blazer sleeve, set apart from the jacket by a thin paper line, with a shirt cuff's edge */
const coat=(s,e,w,t=[80,68,52])=>{const b=bent(s,e,w,t);return line(b.edge,9,PAPER)+cloth(b.fill,b.box,60)+line(b.inner,5,PAPER)};
const blazerArm=(s,e,h,z=1)=>reach(s,e,h,z,1.12,coat,fist(INK,PAPER)).join("");
const holding=()=>at(43,306,1.36,cell,8)+blazerArm([150,286],[178,452],[90,350],-1)+blazerArm([-152,286],[-176,456],[-6,392]);
const tint=(m,c)=>m.split(INK).join(c),plusHot=tint(plus,HOT),sparkHot=tint(spark,HOT);
const cross=pens([[[-22,-22],[0,1],[22,23]],[[21,-23],[0,0],[-23,21]]],15,HOT,.6);
const tear=shape("M0 -26C4 -8 14 0 14 12A14 14 0 0 1 -14 12C-14 0 -4 -8 0 -26Z",TIN,5);
const cell=shape("M-34 -66Q-34 -76 -24 -76H26Q36 -76 36 -66V66Q36 76 26 76H-24Q-34 76 -34 66Z",PAPER,6)+shape("M-24 -66H2V-32H-24Z",PAPER,4)+dot(-11,-56,5.5)+dot(-11,-42,5.5);
const cup=shape("M-40 -54H40L30 66Q0 74 -30 66Z",PAPER,6)+shape("M-38 -24Q0 -16 38 -24L33 34Q0 42 -33 34Z",HOT,5)+shape("M-46 -74Q-46 -80 -40 -80H40Q46 -80 46 -74V-56Q0 -46 -46 -56Z",PAPER,6)+shape("M-36 -94Q0 -100 36 -94L40 -78Q0 -72 -40 -78Z",PAPER,6);
const moan=(m)=>pens([[[-20,-14],[-12,-20],[-5,-26]],[[8,-26],[15,-20],[23,-14]],[[-14,16],[2,2],[18,15]]],6.5,INK,.5)+m;
const ghost=shape("M-44 34C-46 -10 -44 -66 2 -68C48 -66 44 -10 48 26C50 40 44 50 36 48C28 46 30 34 24 34C16 34 22 74 10 76C-2 76 0 40 -8 40C-16 40 -12 58 -24 58C-38 58 -44 48 -44 34Z",BUTTER,6)+moan("");
const ring=(x,y,m)=>at(x,y,1,m);
Object.assign(window.DA_DRAWINGS,{
  wanda:["0 0 560 620",at(272,190,.78,wanda("think")+blazerArm([150,286],[158,464],[52,226])+blazerArm([-152,286],[-172,462],[112,474]))+
    at(60,110,1.1,plusHot)+at(76,310,1,plusHot)+at(500,236,1.1,plusHot)+at(476,340,.9,plusHot)+at(464,70,1.1,ask())+at(58,206,1,loop)+at(516,150,.9,loop)+at(36,262,.8,wave)],
  wandaBefore:["0 0 480 470",at(184,164,.6,wanda("think")+blazerArm([-152,286],[-150,458],[-14,226]))+
    `<path fill="${PAPER}" d="M0 452H480V480H0Z"/>`+line("M14 452C140 448 330 455 466 451",6)+
    /* seen from the side, open towards her */
    shape("M296 438H432Q438 438 438 444V451H302Q295 448 296 438Z",PAPER,5)+shape("M424 440L444 306Q446 297 454 298Q462 300 460 309L439 444Z",BUTTER,5)+line("M362 433H378M388 433H406",4)+
    at(184,164,.6,blazerArm([150,286],[146,440],[240,420]))+
    pens([[[60,464],[110,462],[160,465]],[[300,463],[350,465],[410,462]]],3)+at(390,60,1.05,ask())+at(48,110,1,plusHot)+at(414,190,1,plusHot)+at(32,262,.62,loop)+at(440,122,.7,loop)],
  wandaDuring:["0 0 480 470",at(236,164,.6,wanda("worry")+at(3,322,1.4,cup)+blazerArm([-152,286],[-178,452],[-60,344])+blazerArm([150,286],[178,452],[66,344],-1))+
    pens([[[58,290],[66,304],[56,318],[66,332]],[[40,296],[48,310],[38,324]],[[418,290],[410,304],[420,318],[410,332]],[[436,296],[428,310],[438,324]]],4)+
    [[64,92,-50],[46,140,-78],[410,92,50],[428,140,78]].map(([x,y,r])=>at(x,y,.66,tear.split(TIN).join(PAPER).split(INK).join(HOT),r)).join("")],
  wandaAfter:["0 0 484 470",at(236,164,.6,wanda("sad")+holding())+
    at(118,46,.9,cross)+at(386,96,.85,cross)+at(40,150,1,cross)+pen([[22,40],[62,22],[78,48],[36,66],[40,40],[74,50],[70,82],[48,78],[64,68],[76,100]],5,INK,.5)+pen([[356,30],[376,24],[386,48],[398,30],[412,34],[424,64],[434,34],[446,30],[450,120],[458,128],[462,60]],6,INK,.5)+at(436,176,.8,loop)+
    at(50,232,.9,tear,8)+at(424,232,.9,tear,-14)+at(452,282,.8,tear,-8)+at(424,390,.86,ghost)+at(46,370,.74,shape("M-36 26C-44 -20 -34 -74 -14 -78C6 -70 10 -40 30 -14C50 14 44 56 14 58C-14 60 -32 48 -36 26Z",BUTTER,6)+at(2,16,.8,moan("")),-4)],
  wandaResults:["0 0 640 640",at(318,226,.72,wanda("smile")+holding())+
    pens([[[196,58],[270,34],[340,34]],[[428,42],[450,50],[466,62]],[[560,168],[574,190],[580,212]],[[586,310],[590,324],[588,338]],[[58,316],[48,350],[56,384]],[[62,164],[52,186],[50,206]],[[566,496],[558,530],[534,556]],[[54,486],[50,502],[54,520]]],5)+
    ring(520,106,shape("M0 44C-60 4 -50 -44 -22 -44C-8 -44 0 -34 0 -24C2 -34 12 -46 28 -42C56 -36 54 8 0 44Z",HOT,6)+pen([[-32,-8],[-32,-20],[-22,-28]],5,PAPER,.4))+
    ring(122,100,shape("M-60 6Q-60 -22 -34 -22H6V40H-22L-34 60L-36 40Q-60 38 -60 6Z",INK,5)+shape("M-22 -44Q-22 -54 -12 -54H52Q62 -54 62 -44V-6Q62 4 52 4H34L30 20L16 4H-12Q-22 4 -22 -6Z",BUTTER,6))+pens([[[104,30],[100,20],[98,10]],[[128,28],[130,16],[133,6]],[[80,38],[72,30],[66,22]]],5)+
    ring(584,262,dot(0,0,36)+dot(0,-10,11,PAPER)+`<path fill="${PAPER}" d="M-20 20C-18 2 18 2 20 20Q0 30 -20 20Z"/>`)+
    ring(56,434,dot(0,0,38,HOT)+`<path fill="${PAPER}" d="M0 26C-14 8 -20 0 -20 -8A20 20 0 0 1 20 -8C20 0 14 8 0 26Z"/>`+dot(0,-8,8))+
    ring(56,262,at(-16,2,1,shape("M-18 -34L12 -30C14 -6 8 8 -6 8C-20 6 -24 -10 -18 -34Z",PAPER,5)+shape("M-20 -14L12 -10C10 4 4 8 -6 8C-16 6 -20 0 -20 -14Z",HOT,4)+line("M-7 10L-12 38M-24 36L0 40",5),-10)+at(22,0,1,shape("M-12 -30L18 -34C24 -10 20 6 6 8C-8 8 -14 -6 -12 -30Z",PAPER,5)+shape("M-12 -10L20 -14C20 0 16 6 6 8C-4 8 -10 2 -12 -10Z",HOT,4)+line("M7 10L12 38M0 40L24 36",5),10))+at(28,212,.8,sparkHot)+at(92,216,.6,sparkHot)+
    ring(584,436,shape("M-16 24C-16 8 -34 0 -34 -20A34 34 0 1 1 34 -20C34 0 16 8 16 24Z",BUTTER,6)+line("M-7 22V-2L-14 -14M7 22V-2L14 -14M-7 -2H7",3.5)+shape("M-15 26H15V40Q0 52 -15 40Z",INK,4)+rays(46,5,-2.5,-.64).replace(/<path/g,'<path transform="translate(0 -18)"'))+
    ring(68,574,shape("M-46 -20Q-46 -26 -40 -26H40Q46 -26 46 -20V30Q46 36 40 36H-40Q-46 36 -46 30Z",INK,5)+line("M-16 -28V-40H16V-28",6)+line("M-44 -4L-10 6H10L44 -4",4,PAPER)+shape("M-9 -2H9V14H-9Z",BUTTER,3))+at(568,580,.8,sparkHot)+at(596,552,.5,sparkHot)],
});

/* ── Homepage: the same Aisha cutting through the tangle. heroDrawing(host,label) returns {pose,open,snip(times)}.
   cut-the-tangle.js expects the blade tips at the left edge, 84.5% of the way down. The first version, traced from
   assets/hero-illustration.png, is kept in hero-drawing.js ── */
window.heroDrawing=function(host,label){
  const X=226,Y=650,TURN=-34,OPEN=-10,SHUT=6.4;
  const half=s=>shape(`M-184 ${3*s}C-130 ${-17*s} -60 ${-21*s} 12 ${-13*s}L44 ${4*s}L20 ${13*s}Z`,PAPER,6)+line(`M22 ${2*s}L62 ${12*s}`,22)+`<ellipse cx="96" cy="${22*s}" rx="42" ry="25" fill="none" stroke="${INK}" stroke-width="24"/><ellipse cx="96" cy="${22*s}" rx="42" ry="25" fill="none" stroke="${HOT}" stroke-width="12"/>`;
  host.innerHTML=`<svg viewBox="70 155 720 710" role="img" aria-label="${label}" style="display:block;width:100%;height:100%;overflow:visible">`+
    pens([[[150,560],[162,500],[206,448],[262,418]],[[186,566],[196,524],[226,488],[262,466]],[[250,762],[306,794],[356,808],[402,812]],[[286,742],[322,760],[360,770],[396,773]]],7)+
    `<g data-far></g>`+`<g transform="translate(-60 0)">`+cloth("M486 764C478 800 470 832 462 862H726C720 830 712 798 704 764Z",[460,760,728,864],150)+
    shape("M540 474C512 488 482 492 466 512C470 580 494 640 494 700C494 730 488 752 484 776Q594 802 706 774C702 750 696 730 696 700C696 640 716 580 720 512C704 492 672 488 642 474Z",HOT)+pens([[[496,700],[520,716],[548,718]],[[640,748],[668,744],[690,732]],[[486,742],[520,752],[560,754]]],5)+`</g>`+
    `<g data-near></g>`+at(532,346,.66,head({hair:"waves",mood:"bright"})+collar,0,true)+`<g data-b>${half(1)}</g><g data-f>${half(-1)}</g><g data-far-hand>${grip}</g><g data-near-hand>${grip}</g>`+dot(X,Y,8)+`</svg>`;
  const g=k=>host.querySelector(`[data-${k}]`);let now=0,id=0;
  /* angle: 0 is resting, negative is open, positive is shut */
  const pose=a=>{now=a;const o=7-a;[["b",1,"near",[560,700],[628,542],-1],["f",-1,"far",[446,596],[480,520],1]].forEach(([k,s,arm,e,sh,side])=>{const r=(TURN+o*s)*Math.PI/180,hx=X+104*Math.cos(r)-24*s*Math.sin(r),hy=Y+104*Math.sin(r)+24*s*Math.cos(r);
    g(k).setAttribute("transform",`translate(${X} ${Y}) rotate(${(TURN+o*s).toFixed(2)})`);
    /* the hand closes around the handle */
    [g(arm).innerHTML,g(arm+"-hand").innerHTML]=reach(sh,e,[hx,hy],side,.86,(...p)=>hinge(p[0],p[1],p[2],[66,54,40],6))})};
  const still=matchMedia("(prefers-reduced-motion:reduce)").matches,ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  /* go through [angle, milliseconds] steps */
  const play=steps=>{cancelAnimationFrame(id);let from=now,n=0,t0=null;const go=t=>{t0=t0??t;const[to,ms]=steps[n],k=Math.min(1,(t-t0)/ms);pose(from+(to-from)*ease(k));if(k===1){from=to;t0=null;if(++n>=steps.length)return}id=requestAnimationFrame(go)};id=requestAnimationFrame(go)};
  pose(0);
  return{pose,open(){if(!still)play([[OPEN,520]])},snip(times=1){if(still)return;const s=[];for(let i=0;i<times;i++)s.push([OPEN,i?230:now>OPEN+2?220:1],[SHUT,130],[SHUT,50]);play([...s,[0,420]])}};
};

/* The lead picture: the new hire asks one question and gets a yes and a no. Keep it to these four things. big = larger words for phones */
window.DA_HERO=big=>{const id="da-cut"+(++uid),C="var(--cream-50)",
  cut=m=>`<g filter="url(#${id})">${m}</g>`,
  word=(x,y,size,s,c)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="var(--font-display)" font-size="${size}" font-weight="700" fill="${c}">${s}</text>`,
  answer=(x,r,s,fill,c)=>at(x,392,1,shape("M-122 -112L120 -114Q130 -114 130 -104L132 102Q132 112 122 112L-120 114Q-130 114 -130 104L-132 -102Q-132 -112 -122 -112Z",fill,7)+word(0,38,big?128:120,s,c),r);
  return `<filter id="${id}" x="-8%" y="-8%" width="116%" height="116%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="a"/><feFlood style="flood-color:${C}"/><feComposite in2="a" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>`+
    cut(at(600,398,.76,person({...NEW,badge:false,mood:"worry"})))+dot(608,307,9,PAPER)+
    `<g data-part="yes">${answer(226,-5,"Yes",PAPER,INK)}</g><g data-part="no">${answer(974,5,"No",BUTTER,"var(--coral-600)")}</g>`+
    shape("M330 22C480 17 720 17 870 22C884 22 890 30 890 42V104C890 116 884 124 870 124C780 127 700 128 640 127L606 154L590 127C500 128 420 127 330 124C316 124 310 116 310 104V42C310 30 316 22 330 22Z",PAPER,7)+
    word(600,big?92:89,big?56:50,"Can I use this software?",INK)};
})();
