/* Ora, Aisha's cat, drawn in code.
   Homepage and About: she walks along the bottom of the screen after your cursor (or your taps on a phone), sits and watches it,
   and when you stop she hops up on the nearest button marked data-ora-seat and naps there.
   Other pages (data-stay on the script tag): she just sits on that button at the bottom, or on the footer if there is none.
   On the Contact page she sleeps on the Send button, and once the message is sent she sits by the thank-you with the letter in her mouth.
   She can be petted, or shooed for the visit: she walks to the button on the footer’s edge, ducks behind it, and comes up again when called. She never settles over other links or fields, and never covers the form. Leave about 96px clear above a seat.
   With reduced motion she only sits. */
(function(){
const STAY=document.currentScript.dataset.stay!==undefined;let stay=STAY;
const INK="var(--navy-900)",PAPER="var(--surface-page)",EYE="#8fb6ea",PINK="var(--coral-500)",SHADE="#d5d9e6",f=n=>+n.toFixed(1);
/* a closed shape with a furry edge. t: size of the tufts */
const fur=(p,t=5,gap=11)=>{const n=p.length,s=[];for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n],k=Math.max(1,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/gap));for(let j=0;j<k;j++){const u=j/k,g=m=>.5*(2*b[m]+(c[m]-a[m])*u+(2*a[m]-5*b[m]+4*c[m]-d[m])*u*u+(3*b[m]-a[m]-3*c[m]+d[m])*u*u*u);s.push([g(0),g(1)])}}
  let d="M"+f(s[0][0])+" "+f(s[0][1]);s.forEach((a,i)=>{const b=s[(i+1)%s.length],x=b[0]-a[0],y=b[1]-a[1],l=Math.hypot(x,y)||1;d+=`Q${f(a[0]+x*.75+y/l*t)} ${f(a[1]+y*.75-x/l*t)} ${f(b[0])} ${f(b[1])}`});return d+"Z"};
const coat=(p,t,g)=>{const d=fur(p,t,g);return`<path d="${d}" fill="${INK}" stroke="${PAPER}" stroke-width="7" paint-order="stroke"/>`},white=(p,t,g)=>`<path d="${fur(p,t,g)}" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>`;
const line=(d,w=3,c=INK)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const head=(x,y,k,asleep)=>`<g class="ora-head" transform="translate(${x} ${y}) scale(${k})">
  <path d="M-29 -8L-31 -43Q-16 -39 -6 -25ZM29 -8L31 -43Q16 -39 6 -25Z" fill="${INK}" stroke="${PAPER}" stroke-width="6" paint-order="stroke"/>
  ${coat([[0,-29],[-21,-24],[-32,-4],[-31,12],[-16,25],[0,28],[16,25],[31,12],[32,-4],[21,-24]],3,10)}
  <path d="M-25 -20L-26 -34L-14 -26ZM25 -20L26 -34L14 -26Z" fill="${PINK}"/>
  <path d="M0 -25C4 -14 6 -5 10 1C22 3 28 13 22 21C13 31 -13 31 -22 21C-28 13 -22 3 -10 1C-6 -5 -4 -14 0 -25Z" fill="${PAPER}"/>
  ${asleep?line("M-23 -3Q-16 3 -9 -1M23 -3Q16 3 9 -1",3,PAPER):[-1,1].map(s=>`<g transform="scale(${s} 1)"><path d="M7 -1C10 -8 21 -10 26 -5C24 3 12 6 7 -1Z" fill="${EYE}"/></g>`).join("")+`<g class="ora-look"><ellipse cx="-16" cy="-2.5" rx="2.6" ry="4" fill="${INK}"/><ellipse cx="16" cy="-2.5" rx="2.6" ry="4" fill="${INK}"/></g>`+[-1,1].map(s=>`<path transform="scale(${s} 1)" d="M4 -3L28 -7V-13L6 -10Z" fill="${INK}"/>`).join("")}
  <path d="M-5 7H5L0 12Z" fill="${PINK}" stroke="${PINK}" stroke-width="2"/>${line("M0 12V16M0 16Q-5 21 -10 17M0 16Q5 21 10 17",2.4)}
  ${line("M-30 10L-46 6M-30 15L-45 17M30 10L46 6M30 15L45 17",2)}</g>`;
const leg=(c,x,y,h,fill=PAPER)=>`<g class="${c}" data-hip="${x} ${y}"><path d="M${x-8} ${y}C${x-9} ${y+h*.5} ${x-7} ${y+h-12} ${x-7} ${y+h-4}Q${x-7} ${y+h} ${x-2} ${y+h}H${x+11}Q${x+15} ${y+h-9} ${x+7} ${y+h-11}C${x+8} ${y+h*.6} ${x+9} ${y+h*.3} ${x+9} ${y}" fill="${fill}" stroke="${INK}" stroke-width="3"/></g>`;
/* a front leg seen head on, for sitting: the paw points at you, with two toe lines */
const paw=x=>`<path d="M${x-7} 116C${x-7} 128 ${x-7} 136 ${x-7} 141C${x-12} 144 ${x-11} 154 ${x-5} 154H${x+5}C${x+11} 154 ${x+12} 144 ${x+7} 141C${x+7} 136 ${x+7} 128 ${x+7} 116" fill="${PAPER}" stroke="${INK}" stroke-width="3"/>${line(`M${x-3} 148V153M${x+3} 148V153`,2)}`;
const POSES={
  walk:leg("ora-l2",76,112,42,SHADE)+leg("ora-l3",134,112,42,SHADE)+`<g class="ora-bob"><g class="ora-tail" data-hip="54 84">${coat([[60,92],[42,80],[26,58],[20,32],[30,12],[46,8],[56,22],[52,44],[60,62],[72,76]],6)}</g>`+
    coat([[46,94],[54,72],[84,62],[118,64],[142,74],[146,98],[128,116],[92,120],[60,116]],5)+
    white([[58,112],[88,106],[118,108],[140,104],[138,116],[112,123],[80,123]],4)+`</g>`+leg("ora-l1",62,112,42)+leg("ora-l4",122,112,42)+`<g class="ora-bob">`+
    `<path d="${fur([[54,92],[64,88],[74,96],[72,108],[56,110]],4)}" fill="${INK}"/><path d="${fur([[112,90],[126,86],[136,96],[130,110],[114,108]],4)}" fill="${PAPER}"/>`+
    white([[126,72],[140,56],[164,60],[174,78],[164,102],[146,114],[130,100]],5)+head(156,50,1)+`</g>`,
  sit:`<g class="ora-tail" data-hip="140 146">${coat([[128,136],[148,136],[166,124],[172,106],[188,102],[196,122],[186,146],[156,155],[126,152]],5)}</g>`+
    coat([[105,64],[132,76],[150,106],[154,142],[134,154],[76,154],[56,142],[60,106],[78,76]],5)+paw(94)+paw(116)+
    white([[105,72],[128,76],[134,96],[122,118],[105,126],[88,118],[76,96],[82,76]],6)+head(105,48,1.08),
  nap:coat([[26,132],[42,98],[82,80],[128,86],[164,108],[176,136],[160,152],[100,155],[42,153]],5)+white([[56,152],[60,130],[80,120],[102,130],[108,152]],4)+
    white([[120,126],[140,140],[176,138],[182,148],[160,154],[122,154]],4)+head(150,118,.98,true)+`<g class="ora-tail" data-hip="34 148">${coat([[26,136],[40,146],[70,142],[100,140],[118,146],[110,155],[70,157],[34,156]],5)}</g>`
};
/* sitting with the letter in her mouth */
POSES.mail=POSES.sit+`<g transform="translate(105 84) rotate(-7)"><path d="M-27 -17H27V18H-27Z" fill="var(--butter-100)" stroke="${INK}" stroke-width="4"/><path d="M-27 -17L0 5L27 -17" fill="none" stroke="${INK}" stroke-width="4"/><circle cy="5" r="6" fill="${PINK}" stroke="${INK}" stroke-width="3"/></g>`;
window.ORA_POSES=POSES;
const LINES=["I’m not following you. We’re just going the same way.","You again.","Is there a snack on this page?","I don’t design. I approve.","Yes. There. Keep scratching.","Keep scrolling. I have time.","I sat on the wireframes. You’re welcome."];
const CSS=`.ora{position:fixed;left:0;top:0;width:0;height:0;z-index:9;visibility:hidden}.ora.on{visibility:visible}
/* on a page where she stays put she is part of the page, not pinned to the screen: a phone keyboard moves pinned things */
.ora.still{position:absolute;z-index:5}.ora-mail #main .contact-sent{padding-top:92px}@media(max-width:700px){.ora-mail #main .contact-sent{padding-top:74px}}
.ora-cat{position:absolute;left:0;top:0;width:var(--ora,112px);height:calc(var(--ora,112px)*.762);margin:0;padding:0;border:0;background:none;cursor:pointer;will-change:transform;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.ora-cat svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;stroke-linejoin:round;stroke-linecap:round;display:none;pointer-events:none}.ora-cat svg.now{display:block}
.ora-cat:focus-visible{outline:3px solid var(--coral-500);outline-offset:6px;border-radius:12px}
.ora-say{position:absolute;left:0;top:0;width:max-content;max-width:min(250px,calc(100vw - 24px));box-sizing:border-box;padding:10px 14px;border:2px solid var(--navy-900);border-radius:12px;background:var(--butter-100);color:var(--navy-900);font:600 14px/1.4 var(--font-body);box-shadow:3px 3px 0 var(--navy-900);visibility:hidden;opacity:0;transition:opacity .2s}.ora-say.on{visibility:visible;opacity:1}
.ora-say button{display:block;margin:4px 0 -6px;padding:6px 0;border:0;background:none;color:var(--coral-800);font:700 13px/1.2 var(--font-body);text-decoration:underline;text-underline-offset:3px;cursor:pointer}.ora-say button[hidden]{display:none}.ora-say button:focus-visible{outline:2px solid var(--navy-900)}
.ora-cat svg{transform-origin:50% 100%}@media(hover:hover){.ora-cat:hover svg{scale:1.07}}@media(prefers-reduced-motion:no-preference){.ora-cat svg{transition:scale .18s}}
.ora-tip{position:absolute;left:0;top:0;width:max-content;padding:5px 11px;border:2px solid var(--cream-50);border-radius:999px;background:var(--navy-900);color:#fff;font:700 13px/1.3 var(--font-body);pointer-events:none;visibility:hidden}.ora-tip b{color:var(--coral-500)}
.ora-cat:focus-visible+.ora-say:not(.on)+.ora-tip{visibility:visible}@media(hover:hover){.ora-cat:hover+.ora-say:not(.on)+.ora-tip{visibility:visible}}
.ora-bit{position:absolute;left:0;top:0;color:var(--coral-500);font:700 20px/1 var(--font-body);pointer-events:none}.ora-bit.z{color:var(--navy-900);font-size:16px}
.ora-back{position:absolute;z-index:5;display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box;padding:0 16px;border:2px solid var(--navy-900);border-bottom:0;border-radius:12px 12px 0 0 !important;background:var(--butter-100);color:var(--navy-900);font:700 14px/1 var(--font-body);cursor:pointer;white-space:nowrap}
.ora-back.empty svg{visibility:hidden}.ora.hiding{z-index:4}
.ora-back svg{position:absolute;left:50%;bottom:calc(100% + 2px);width:calc(var(--ora,112px)*.448);height:calc(var(--ora,112px)*.162);transform:translateX(-50%);stroke-linejoin:round;stroke-linecap:round}.ora-back:hover{background:var(--butter-200,#f7e39a)}.ora-back:focus-visible{outline:3px solid var(--coral-500);outline-offset:3px}
@media(max-width:700px){.ora,.ora-back{--ora:88px}.ora-back svg{left:calc(100% - 52px)}}@media print{.ora,.ora-back{display:none}}`;
/* the page footer, not the small ones inside quotes */
const base=()=>[...document.querySelectorAll("footer")].filter(f=>f.offsetWidth>innerWidth*.9).pop();
const keep=v=>{try{v?sessionStorage.setItem("ora","gone"):sessionStorage.removeItem("ora")}catch(e){}};
const dress=()=>{if(document.getElementById("ora-css"))return;const s=document.createElement("style");s.id="ora-css";s.textContent=CSS;document.head.append(s)};
/* once she is shooed: a button on the footer's edge that calls her back. Her ears show once she is behind it */
function back(empty){
  const old=document.querySelector(".ora-back");if(old)return old;dress();
  const b=document.createElement("button");b.type="button";b.className="ora-back"+(empty?" empty":"");
  b.innerHTML=`<svg viewBox="58 0 94 34" aria-hidden="true">${POSES.sit}</svg>Call Ora back`;document.body.append(b);
  const spot=()=>{const f=base();if(!f)return;b.style.top=f.getBoundingClientRect().top-document.documentElement.getBoundingClientRect().top-b.offsetHeight+"px";b.style.left=document.documentElement.clientWidth*(innerWidth<700?1:.8)-(innerWidth<700?b.offsetWidth+14:b.offsetWidth/2)+"px"},eye=new ResizeObserver(spot);eye.observe(document.body);addEventListener("resize",spot);spot();
  b.onclick=()=>{const q=b.firstChild.getBoundingClientRect();document.querySelector(".ora")?.remove();eye.disconnect();removeEventListener("resize",spot);b.remove();keep(false);stay=STAY;start(q.left+q.width/2)};
  return b;
}
function start(from){
  let gone=false;try{gone=sessionStorage.getItem("ora")==="gone"}catch(e){}
  if(document.querySelector(".ora"))return;if(gone){back();return}dress();
  const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,touch=matchMedia("(hover:none)").matches;
  const box=document.createElement("aside");box.className="ora";box.setAttribute("aria-label","Ora the cat");
  box.innerHTML=`<button type="button" class="ora-cat" aria-label="Pet Ora the cat">${Object.keys(POSES).map(k=>`<svg class="ora-${k}" viewBox="0 0 210 160" aria-hidden="true">${POSES[k]}</svg>`).join("")}</button><div class="ora-say"><span role="status"></span><button type="button">Shoo, Ora</button></div><span class="ora-tip" aria-hidden="true">Pet me <b>♥</b></span>`;document.body.append(box);
  const cat=box.firstChild,say=cat.nextSibling,tip=box.lastChild,text=say.firstChild,shoo=say.lastChild,part=c=>[...cat.querySelectorAll(c)],legs=[1,2,3,4].map(n=>part(".ora-l"+n)[0]),tails=part(".ora-tail"),bobs=part(".ora-bob"),looks=part(".ora-look");
  let W=cat.offsetWidth,H=W*.762,x=from?from-W/2:calm?innerWidth-W-16:-W-10,y=0,dir=1,speed=0,step=0,goal=null,mx=innerWidth/2,my=innerHeight/2,pose="",moved=performance.now(),last=0,raf=0,pets=0,timer=0,leaving=false,den=null,deep=44,peek=!!from,sink=from&&!calm?1:0,zed=0,checked=0,woke=from?performance.now():-1e9,oy=0,posted=false;if(stay)pets=1;
  /* the Contact page's own form, or the thank-you that replaces it */
  const form=()=>STAY&&document.querySelector("#main .contact-form,#main .contact-sent"),sent=()=>{const f=form();return!!f&&f.classList.contains("contact-sent")};if(form())document.documentElement.classList.add("ora-mail");
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),turn=(e,a)=>{const[h,k]=e.dataset.hip.split(" ");e.setAttribute("transform",`rotate(${a.toFixed(1)} ${h} ${k})`)};
  /* the floor is the bottom of the screen, the top of the 2004 bar while it is up, or the top edge of the footer once it scrolls into view */
  const ground=()=>{const f=base(),t=f?f.getBoundingClientRect().top:1e9,b=document.querySelector(".y2k-bar");return Math.min(b?b.getBoundingClientRect().top:innerHeight,t)};
  /* seats: the page's own buttons. seat is where Ora is going, on is the one underfoot, lift runs from 0 (floor) to 1 (up on it) */
  let seat=null,on=null,lift=0,ax=0,ay=0;const open=n=>{const q=n.getBoundingClientRect();return q.width&&q.top>H+70&&q.top<=ground()-16};
  const pick=()=>[...document.querySelectorAll("[data-ora-seat]")].filter(open).sort((a,b)=>Math.abs(mid(a)-x)-Math.abs(mid(b)-x))[0]||null,mid=n=>{const q=n.getBoundingClientRect();return clamp(q.left+q.width/2-W/2,4,Math.max(4,document.documentElement.clientWidth-W-4))};
  const sitOn=n=>{seat=n;goal=mid(n);ax=mx;ay=my;if(!lift)on=n};
  const home=()=>{const f=form();return f?f.querySelector(sent()?"h2,h3":"[type=submit]")||base():seatOrEdge()},seatOrEdge=()=>pinned||(pinned=document.querySelector("[data-ora-seat]")||base());let pinned=null;
  /* where she stays: on the footer's edge, over the start of the thank-you, or on the middle of a button */
  const rest=()=>{const h=home();return h===base()?document.documentElement.clientWidth*(touch?.72:.8)-W/2:sent()?h.getBoundingClientRect().left-W*.08:mid(h)};
  /* typing on a phone: the keyboard is up, so she keeps out of the way */
  const typing=()=>touch&&!stay&&/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
  const floor=()=>{if(stay)return home().getBoundingClientRect().top-(sent()?6:0);const g=ground();if(!on||!lift)return g;const e=lift*lift*(3-2*lift);return g+(clamp(on.getBoundingClientRect().top,-H,g)-g)*e-Math.sin(Math.PI*lift)*26};
  const show=k=>{if(pose===k)return;pose=k;cat.querySelectorAll("svg").forEach(s=>s.classList.toggle("now",s.classList.contains("ora-"+k)))};
  const put=()=>{box.classList.toggle("still",stay);oy=stay?-box.getBoundingClientRect().top:0;y=floor()-H+2;const down=sink*sink*(3-2*sink)*(peek?Math.max(4,H+2-deep-W*.162):H);cat.style.clipPath=sink||box.classList.contains("hiding")?`inset(-30px -30px ${(down+4).toFixed(1)}px -30px)`:"";y+=down;box.classList.toggle("on",stay||y<innerHeight&&y+H>0&&!typing());cat.style.transform=`translate(${x.toFixed(1)}px,${(y+oy).toFixed(1)}px)`;cat.querySelector(".ora-walk").style.transform=dir<0?"scaleX(-1)":"";
    tip.style.transform=`translate(${clamp(x+W/2-tip.offsetWidth/2,8,Math.max(8,document.documentElement.clientWidth-tip.offsetWidth-8)).toFixed(1)}px,${(y+oy-tip.offsetHeight-8).toFixed(1)}px)`;
    if(say.classList.contains("on")){const beside=stay&&sent();say.style.maxWidth=beside?`min(250px,calc(100vw - ${Math.round(W+52)}px))`:"";const w=say.offsetWidth,h=say.offsetHeight;say.style.transform=beside?`translate(${(x+W+4).toFixed(1)}px,${(y+oy+H-h-10).toFixed(1)}px)`:`translate(${clamp(x+W/2-w/2,12,Math.max(12,document.documentElement.clientWidth-w-12)).toFixed(1)}px,${(y+oy-h-10).toFixed(1)}px)`}};
  const bit=(ch,z)=>{if(calm)return;const e=document.createElement("span");e.className="ora-bit"+(z?" z":"");e.textContent=ch;e.setAttribute("aria-hidden","true");box.append(e);const a=x+W*(z?.72:.25+Math.random()*.5),low=z&&stay&&form(),b=y+oy+H*(low?.42:.2),s=low?30:z?14:(Math.random()-.5)*40,up=low?20:46+Math.random()*24;e.animate([{transform:`translate(${a}px,${b}px) scale(.5)`,opacity:0},{opacity:1,offset:.25},{transform:`translate(${a+s}px,${b-up}px) scale(1.15)`,opacity:0}],{duration:z?2200:1100,easing:"ease-out"}).onfinish=()=>e.remove()};
  /* gone after two seconds. It waits while the mouse is on it, or while the keyboard is on Ora, so "Shoo, Ora" can be reached */
  const hush=()=>say.classList.remove("on"),talk=(t,ms=2000)=>{text.textContent=t;say.classList.add("on");put();clearTimeout(timer);const end=()=>{if(!leaving&&(say.matches(touch?":focus-within":":hover,:focus-within")||cat.matches(":focus-visible")))timer=setTimeout(end,400);else hush()};timer=setTimeout(end,ms)};
  /* never settle on a small link, button or field: take the nearest free spot along the floor */
  const free=v=>{const top=ground()-H-6,end=document.documentElement.clientWidth-W-8,busy=[...document.querySelectorAll("a,button,input,textarea,select,summary")].filter(n=>!box.contains(n)&&!n.closest(".desk")&&n.offsetHeight&&n.offsetHeight<90).map(n=>{const q=n.getBoundingClientRect();return{n,left:q.left,right:q.right,top:q.top,bottom:q.bottom}}).filter(q=>q.bottom>top&&q.top<top+H+6),ok=s=>s>=8&&s<=end&&!busy.some(q=>q.right>s-6&&q.left<s+W+6);
    for(let d=0;d<innerWidth;d+=12){if(ok(v-d))return v-d;if(ok(v+d))return v+d}return v};
  /* stop beside the pointer, not under it */
  const spot=()=>{const side=x+W/2<mx?-1:1;let s=mx+side*(touch?0:W*.85)-W/2;if(s<8||s>innerWidth-W-8)s=mx-side*W*.85-W/2;return free(clamp(s,8,Math.max(8,document.documentElement.clientWidth-W-8)))};
  /* hold still while the pointer is on her */
  const near=()=>!touch&&mx>x-10&&mx<x+W+10&&my>y-10&&my<y+H+10;
  const bye=()=>{box.remove();document.documentElement.classList.remove("ora-mail");back().classList.remove("empty")};
  /* she says one thing when the message goes */
  const post=()=>{const s=sent();if(s===posted)return;posted=s;hush();if(s){talk("Special delivery.",3200);for(let i=0;i<4;i++)setTimeout(bit,i*90,"♥")}};
  const tick=now=>{raf=0;if(!box.isConnected)return;const dt=Math.min(50,now-last)/1000;last=now;
    if(leaving){const q=den.firstChild.getBoundingClientRect();goal=q.left+q.width/2-W/2;deep=den.offsetHeight;peek=ground()<innerHeight;box.classList.toggle("hiding",peek&&!lift);moved=now}else if(sink)sink=Math.max(0,sink-dt/.45);
    if(stay){x=rest();goal=x;post()}if(seat&&!open(seat)){seat=null;goal=x}if(seat)goal=mid(seat);
    const far=goal===null?0:goal-x,up=seat&&seat===on&&Math.abs(far)<=4;lift=clamp(lift+(up?1:-1)*dt/.45,0,1);if(!lift)on=seat;
    if(!lift&&(speed===0?Math.abs(far)>(leaving?1:seat?4:36):Math.abs(far)>(leaving?1:4))){dir=far<0?-1:1;const want=Math.min(leaving?420:360,70+Math.abs(far)*1.5);speed+=(want-speed)*Math.min(1,dt*5);const go=Math.min(Math.abs(far),speed*dt);x+=dir*go;step+=go/W*7.4;show("walk");
      const s=Math.sin(step*2),c=Math.cos(step*2),big=Math.min(1,speed/160)*26;turn(legs[0],s*big);turn(legs[3],-s*big);turn(legs[1],-s*big*.9);turn(legs[2],s*big*.9);bobs.forEach(b=>b.setAttribute("transform",`translate(0 ${(8-Math.abs(c)*3).toFixed(1)})`));tails.forEach(t=>turn(t,Math.sin(step)*9))}
    else{speed=0;if(leaving&&!lift&&!say.classList.contains("on")){sink=Math.min(1,sink+dt/(peek?.35:.6));if(sink===1){bye();return}}
      const still=now-moved;if(now-checked>350&&!lift&&!stay&&!leaving&&!near()){checked=now;const n=still>(touch?1500:2200)&&pick();if(n)sitOn(n);else{const s=free(x);if(Math.abs(s-x)>2){goal=s;speed=1}}}
      const at=stay&&form(),mail=at&&sent();if(!mail&&(at?now-woke>1500:still>5000)&&!say.classList.contains("on")){show("nap");if(now-zed>2600){zed=now;bit("z",true)}tails.forEach(t=>turn(t,0))}
      else{show(mail?"mail":"sit");tails.forEach(t=>turn(t,Math.sin(now/620)*5));const a=mx-(x+W/2),b=my-(y+H*.3),d=Math.hypot(a,b)||1,q=Math.min(1,d/90);looks.forEach(l=>l.setAttribute("transform",`translate(${(a/d*4*q).toFixed(1)} ${(b/d*1.6*q).toFixed(1)})`))}}
    put();if(!document.hidden)run()};
  const run=()=>{if(!raf&&box.isConnected){if(performance.now()-last>120)last=performance.now();raf=requestAnimationFrame(tick)}};
  /* a small link, button or field behind Ora. Whole project cards and the messy desk do not count, so Ora can be petted there */
  const under=e=>{for(const n of document.elementsFromPoint(e.clientX,e.clientY)){if(box.contains(n))continue;const c=n.closest("a,button,input,textarea,select,summary");return c&&!c.closest(".desk")&&c.offsetHeight<90?c:null}return null};
  if(calm){const fix=()=>{const at=stay&&form();show(at?sent()?"mail":"nap":"sit");if(at)post();W=cat.offsetWidth;H=W*.762;const n=stay?null:on&&open(on)?on:pick();on=n;lift=n?1:0;x=stay?rest():n?mid(n):free(document.documentElement.clientWidth-W-12);put()};fix();addEventListener("scroll",fix,{passive:true});addEventListener("resize",fix);if(form()){const m=document.getElementById("main");new MutationObserver(fix).observe(m,{childList:true,subtree:true});new ResizeObserver(fix).observe(m)}}
  else{
    const see=e=>{const d=Math.hypot(e.clientX-mx,e.clientY-my);mx=e.clientX;my=e.clientY;if(d>1)moved=performance.now();
      /* it wins over Ora */
      if(!touch)cat.style.pointerEvents=under(e)?"none":"";
      if(near()&&!stay&&!leaving){if(!lift){seat=null;goal=x}return}
      /* she stays put while you read what she says, and while you reach for her on her button */
      if(say.classList.contains("on")&&!leaving)return;
      if(seat){const far=(a,b)=>Math.hypot(a-x-W/2,b-y-H/2);if(far(mx,my)<far(ax,ay)){ax=mx;ay=my}if(Math.hypot(mx-ax,my-ay)<150)return}
      if(!stay&&!leaving&&!(mx>x-10&&mx<x+W+10&&my>y-10&&my<y+H+10)){seat=null;goal=spot()}};
    if(!touch)addEventListener("pointermove",see,{passive:true});addEventListener("pointerdown",e=>{if(!box.contains(e.target))see(e)},{passive:true});
    /* on a phone Ora also strolls across as you read */
    let from=scrollY;addEventListener("scroll",()=>{moved=performance.now();if(touch&&!stay&&!leaving&&!seat&&Math.abs(scrollY-from)>innerHeight*.6){from=scrollY;const room=document.documentElement.clientWidth-W-16,all=Math.max(1,document.documentElement.scrollHeight-innerHeight);goal=8+room*(.5-.5*Math.cos(scrollY/all*Math.PI*5));mx=goal+W/2;my=innerHeight*.4}},{passive:true});
    addEventListener("resize",()=>{W=cat.offsetWidth;H=W*.762;if(!leaving&&!seat)goal=clamp(goal===null?x:goal,8,Math.max(8,document.documentElement.clientWidth-W-8))});
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)run()});
    show(stay?"sit":"walk");const n=!stay&&pick();if(n)sitOn(n);else goal=from?x:free(clamp(innerWidth*.08,10,120));run()}
  cat.onclick=e=>{const u=e.detail&&under(e);if(u){u.focus();u.click();return}
    if(leaving)return;moved=woke=performance.now();talk(LINES[pets++%LINES.length]);for(let i=0;i<4;i++)setTimeout(bit,i*90,"♥")};
  shoo.onclick=()=>{if(leaving)return;leaving=true;keep(true);den=back(true);talk("Fine. I’ll be at the bottom of the page.",2000);shoo.hidden=true;if(calm){setTimeout(bye,2000);return}
    seat=null;if(stay){stay=false;on=home();lift=on===base()?0:1}run()};
  put();if(from){cat.focus({preventScroll:true});talk("I knew you’d miss me.")}
}
/* wait for the page, and on the homepage for the headline to be cut */
const wait=()=>{const go=()=>base()?setTimeout(()=>start(),document.querySelector(".cut-line:not(.is-still)")?2400:1400):setTimeout(go,150);go()};
document.readyState==="complete"?wait():addEventListener("load",wait);
})();
