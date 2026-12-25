/* The project covers come alive, once each per visit, as they are scrolled to, on the homepage and at the top of the case studies: the question and the numbers land on the map, Yes and No
   slide in, the page is put together on the board, the phones rise. On the Lay of the Land page the line is drawn from the name to its place.
   Mark a cover with data-live="its name in PARTS" and call liveCovers(). liveCovers(el) plays that one now, for the design system window. A drawing made in code needs no sheet: mark its pieces data-part="kind".
   The real cover is always there underneath. A canvas hides the moving parts just before the cover comes into view, plays, and is
   then taken away. If the cover is already on screen, or the page jumps, or the person prefers less motion, nothing moves.
   PARTS comes from tools/make-live-covers.py. Run it again when a cover changes, or the parts won't match.
   [kind, x, y, w, h, x and y of the part in the sheet, x and y of the patch that hides it], on a cover 1920 wide. */
/* Remembers, for this tab only, that something has played on this page, so coming back finds it finished. seenHere("x") asks, seenHere("x", 1) remembers. */
window.seenHere=(key,value)=>{key="seen:"+location.pathname.replace(/index\.html$/,"")+":"+key;try{if(value)sessionStorage.setItem(key,value);return +sessionStorage.getItem(key)||0}catch(e){return 0}};
(function(){
const PARTS={
  "map-cover": [["bubble",287,91,1026,227,0,0,0,231],["pin",614,776,87,86,1030,231,1121,231],["pin",637,989,87,87,1212,231,1303,231],["pin",799,639,87,87,1394,231,1485,231],["pin",751,807,87,87,1576,231,1667,231],["pin",440,963,87,87,1758,231,1849,231],["pin",558,1137,81,31,0,462,85,462],["pin",1129,604,87,87,170,462,261,462]],
  "guidance-cover-9": [["yes",84,514,506,452,0,0,510,0],["no",1333,517,500,445,1020,0,0,456]],
  "vibe-cover": [["piece",623,413,499,159,0,0,503,0],["piece",793,578,200,83,1006,0,1210,0],["piece",628,690,239,109,1414,0,1657,0],["piece",1126,449,350,371,0,163,354,163]],
  "kindex-cover": [["phone",561,116,451,752,0,0,455,0],["phone",1393,116,453,754,910,0,1367,0],["phone",987,338,434,732,0,758,438,758]],
  "map-line": [["line",444,680,744,42,0,0,748,0],["dot",1163,671,56,55,1496,0,1556,0]]
};
/* start and length in ms, and where each kind comes from: x, y, turn, size, and the point it turns or grows around */
const KINDS={
  bubble:()=>({at:80,ms:420,size:.6,about:[.33,1],play:1}),
  pin:i=>({at:420+i*70,ms:380,size:.3,y:-26,play:1}),
  yes:()=>({at:80,ms:560,x:-90,turn:-10}),
  no:()=>({at:330,ms:560,x:90,turn:10}),
  piece:i=>({at:80+i*170,ms:460,y:46,turn:i%2?5:-5,size:.94}),
  line:()=>({at:250,ms:620,wipe:1}),
  dot:()=>({at:820,ms:380,size:.2,play:1}),
  /* the middle phone goes first: it covers the corners it hides on the other two */
  phone:i=>({at:[190,320,60][i],ms:700,y:190})
};
/* the name of the picture a sheet was cut from, and its height at 1920 wide, where they differ from the cover */
const TALL={"map-line":1200};
const out=t=>1-Math.pow(1-t,4),play=t=>{const s=1.6,u=t-1;return 1+(s+1)*u*u*u+s*u*u};
window.liveCovers=function(only){
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches||navigator.connection?.saveData)return()=>{};
  const ready=new Map();let y=scrollY;
  const seen=(el,share=0)=>{const b=el.getBoundingClientRect();return b.bottom>0&&innerHeight-b.top>b.height*share};
  const drop=el=>{const r=ready.get(el);if(!r)return;ready.delete(el);start.unobserve(el);cancelAnimationFrame(r.id);r.end0()};
  const kindOf=kinds=>k=>KINDS[k](kinds[k]=(kinds[k]??-1)+1);
  const add=(el,r)=>{ready.set(el,r);only?run(el):start.observe(el)};
  /* a picture whose top just peeks into the first screen may still play. One that is properly in view is left finished */
  const late=el=>!el.isConnected||!only&&(seen(el,.25)||el.getBoundingClientRect().bottom<0);
  function mountDrawing(el){
    if(late(el))return;const kind=kindOf({});
    const moves=[...el.querySelectorAll("[data-part]")].map(g=>{const m=kind(g.dataset.part);g.style.transformBox="fill-box";g.style.transformOrigin="center";
      const a=g.animate([{opacity:0,transform:`translate(${(m.x||0)*.62}px,${(m.y||0)*.62}px) rotate(${m.turn||0}deg)`},{opacity:1,offset:.12},{opacity:1,transform:"none"}],{delay:m.at,duration:m.ms,fill:"both",easing:"cubic-bezier(.16,1,.3,1)"});a.pause();return[a,m]});
    add(el,{draw:t=>moves.forEach(([a])=>a.currentTime=t),id:0,end0:()=>moves.forEach(([a])=>a.cancel()),end:Math.max(...moves.map(([,m])=>m.at+m.ms))});
  }
  function mount(el){
    if(el.querySelector("[data-part]"))return mountDrawing(el);
    const name=el.dataset.live,sheet=new Image();sheet.src="assets/covers/"+name+".webp?v=1";
    const img=el.querySelector("img"),tall=TALL[name]||1168,edge=img?img.clientLeft:0;
    Promise.all([sheet.decode(),img&&img.decode()]).then(()=>{
      if(late(el))return;
      const canvas=document.createElement("canvas"),kind=kindOf({}),w=(img||el).clientWidth,h=(img||el).clientHeight,dpr=Math.min(2,devicePixelRatio||1);
      canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.setAttribute("aria-hidden","true");canvas.style.cssText=`position:absolute;left:${edge}px;top:${edge}px;width:${w}px;height:${h}px;pointer-events:none`;
      const c=canvas.getContext("2d"),k=Math.max(canvas.width/1920,canvas.height/tall),ox=(canvas.width-1920*k)/2,oy=(canvas.height-tall*k)/2;
      const parts=PARTS[name].map(p=>[p,kind(p[0])]);
      const draw=t=>{
        c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.globalAlpha=1;c.setTransform(k,0,0,k,ox,oy);
        for(const [[,x,y,w,h,,,a,b]] of parts)c.drawImage(sheet,a,b,w,h,x,y,w,h);
        for(const [[,x,y,w,h,a,b],m] of parts){
          const u=Math.min(1,Math.max(0,(t-m.at)/m.ms));if(!u)continue;
          if(m.wipe){const n=w*u*u*(3-2*u);c.globalAlpha=1;c.setTransform(k,0,0,k,ox,oy);if(n>1)c.drawImage(sheet,a,b,n,h,x,y,n,h);continue}
          const e=m.play?play(u):out(u),q=1-e,s=1-(1-(m.size??1))*q,[ax,ay]=m.about||[.5,.5],cx=x+w*ax,cy=y+h*ay,turn=(m.turn||0)*q*Math.PI/180;
          c.globalAlpha=Math.min(1,u*9);c.setTransform(k,0,0,k,ox,oy);c.translate(cx+(m.x||0)*q,cy+(m.y||0)*q);c.rotate(turn);c.scale(s,s);c.drawImage(sheet,a,b,w,h,-w*ax,-h*ay,w,h);
        }
      };
      draw(0);el.append(canvas);add(el,{draw,id:0,end0:()=>canvas.remove(),end:Math.max(...parts.map(([,m])=>m.at+m.ms))});
    }).catch(()=>{});
  }
  /* two side by side take turns */
  let busy=0;
  function run(el){
    const r=ready.get(el),now=performance.now(),from=Math.max(now,busy);start.unobserve(el);busy=from+600;seenHere(el.dataset.live,1);
    const step=n=>{const t=n-from;if(t>=r.end){drop(el);return}if(t>0)r.draw(t);r.id=requestAnimationFrame(step)};r.id=requestAnimationFrame(step);
  }
  const start=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&ready.has(e.target)&&run(e.target)),{threshold:.4});
  const near=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;near.unobserve(e.target);mount(e.target)}),{rootMargin:"120% 0px"});
  /* a jump: whatever it lands on, or has gone past, is simply finished */
  const moved=()=>{const far=Math.abs(scrollY-y);y=scrollY;for(const el of [...ready.keys()])if(far>innerHeight*.6&&seen(el,.25)||el.getBoundingClientRect().bottom<0)drop(el)};
  const all=()=>[...ready.keys()].forEach(drop);
  if(only)mount(only);else document.querySelectorAll("[data-live]").forEach(el=>seenHere(el.dataset.live)||near.observe(el));
  addEventListener("scroll",moved,{passive:true});addEventListener("resize",all);addEventListener("beforeprint",all);
  return()=>{near.disconnect();start.disconnect();all();removeEventListener("scroll",moved);removeEventListener("resize",all);removeEventListener("beforeprint",all)};
};
})();
