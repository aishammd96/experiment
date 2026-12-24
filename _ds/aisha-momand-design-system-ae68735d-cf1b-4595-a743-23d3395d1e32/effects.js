/* Scroll motion, shared by every page.
   Mark a container with data-motion-root: its blocks reveal once, as they enter. Anything on the first screen, or on screen after a jump, is simply there. A block made of several items reveals
   item by item; data-motion-group does the same for a container deeper inside. data-motion="pop|bar|curve" animates a chart, and "marks" points things out on a picture once its middle nears the middle of the screen.
   Anything drawn by a script can listen for the "motion" event instead (detail.now: be finished, don't move).
   data-settle marks a big picture that grows into place as the page scrolls (see effects.css); it is never hidden.
   Call initMotion() once the page is rendered. Reduced motion skips all of it, and without this file everything is visible. */
window.initMotion=function(){
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const single="nav,p,h1,h3,ul,a,form,section,blockquote,.media-noise,.hero-panel,.short-version",items=[],settles=CSS.supports("animation-timeline:view()");
  const add=el=>{
    if(el.tagName==="HR"||el.offsetHeight<3)return;
    if(settles&&el.hasAttribute("data-settle"))return;
    if(el.hasAttribute("data-motion-group")||settles&&el.querySelector("[data-settle]"))return [...el.children].forEach(add);
    el.classList.add("m-rise","m-wait");items.push(el);
  };
  document.querySelectorAll("[data-motion-root]").forEach(root=>[...root.children].forEach(el=>{
    if(el.children.length>1&&!el.matches(single)&&!el.hasAttribute("data-motion-group")&&!el.hasAttribute("data-settle"))[...el.children].forEach(add);else add(el);
  }));
  document.querySelectorAll("[data-motion]").forEach(el=>{
    if(el.dataset.motion==="pop")[...el.children].forEach((c,i)=>c.style.setProperty("--i",i));
    el.classList.add("m-"+el.dataset.motion,"m-wait");items.push(el);
  });
  const waiting=new Set(items),done=["m-rise","m-pop","m-bar","m-curve","m-marks"];
  /* now: simply there, with no movement */
  const show=(el,delay,now)=>{
    waiting.delete(el);el.dispatchEvent(new CustomEvent("motion",{detail:{now}}));io.unobserve(el);late.unobserve(el);mid.unobserve(el);
    if(now){el.classList.remove("m-wait",...done);return}
    el.style.setProperty("--d",delay+"ms");el.classList.remove("m-wait");
    setTimeout(()=>el.classList.remove(...done),el.dataset.motion?3200:700);
  };
  const enter=entries=>{
    let n=0;
    entries.filter(e=>e.isIntersecting&&waiting.has(e.target)).forEach(e=>{
      const past=e.boundingClientRect.bottom<0;
      show(e.target,past||e.target.dataset.motion?0:Math.min(n++,4)*40,past);
    });
  };
  /* words start just before they come into view; charts wait until they can be seen */
  const io=new IntersectionObserver(enter,{rootMargin:"100000px 0px 4% 0px"}),late=new IntersectionObserver(enter,{rootMargin:"100000px 0px -10% 0px"}),mid=new IntersectionObserver(enter,{rootMargin:"100000px 0px -40% 0px",threshold:.5});
  /* nobody waits: whatever is on the first screen, or on screen after a jump or a very fast scroll, is there already */
  const settle=reach=>[...waiting].filter(el=>el.getBoundingClientRect().top<innerHeight*(/marks|thread/.test(el.dataset.motion)?1:reach)).forEach(el=>show(el,0,true));
  settle(1);items.forEach(el=>waiting.has(el)&&(el.dataset.motion==="marks"?mid:el.dataset.motion?late:io).observe(el));
  let y=scrollY,t=performance.now();
  const moved=()=>{
    const now=performance.now(),far=Math.abs(scrollY-y),speed=far/Math.max(16,now-t);y=scrollY;t=now;
    if(!waiting.size)return removeEventListener("scroll",moved);
    if(far>innerHeight*.4||speed>4)settle(1.5);
  };
  addEventListener("scroll",moved,{passive:true});
};

/* The custom cursor. The dot is always exactly on the pointer. The ring follows, and its loop stops once it has caught up.
   Both turn light over dark backgrounds: it looks up from whatever is under the pointer to the first solid colour,
   so a white field inside the navy footer still gets the dark ring. It checks again on scroll, when the page moves under a still pointer. */
(function(){
  if(matchMedia("(hover:none)").matches)return;
  const calm=matchMedia("(prefers-reduced-motion:reduce)");
  let dot,ring,x=-1,y=-1,rx=0,ry=0,due=false,raf=0,last=0;
  const at=(el,a,b)=>{el.style.translate=a+"px "+b+"px"};
  const follow=now=>{
    raf=0;const k=calm.matches?1:1-Math.exp(-Math.min(50,now-last)*.012);last=now;
    rx+=(x-rx)*k;ry+=(y-ry)*k;
    const near=Math.abs(x-rx)+Math.abs(y-ry)<.3;if(near){rx=x;ry=y}
    at(ring,rx,ry);if(!near)raf=requestAnimationFrame(follow);
  };
  const check=()=>{
    due=false;if(!dot||x<0)return;
    const under=document.elementFromPoint(x,y),hovering=!!(under&&under.closest("a,button"));
    let dark=false;
    for(let el=under;el;el=el.parentElement){
      const bg=getComputedStyle(el).backgroundColor,c=(bg.match(/[\d.]+/g)||[]).map(Number);
      if(c.length<3||(c.length>3&&c[3]<.5))continue;
      dark=bg.startsWith("oklch")?c[0]<.5:c[0]*.299+c[1]*.587+c[2]*.114<110;break;
    }
    [dot,ring].forEach(el=>{el.classList.toggle("on-dark",dark);el.classList.toggle("hovering",hovering)});
  };
  const queue=()=>{if(!due){due=true;requestAnimationFrame(check)}};
  addEventListener("mousemove",e=>{
    x=e.clientX;y=e.clientY;
    if(!dot){dot=document.querySelector(".cursor-dot");ring=document.querySelector(".cursor-ring");if(!dot||!ring){dot=null;return}rx=x;ry=y;dot.classList.add("active");ring.classList.add("active")}
    at(dot,x,y);if(!raf){last=performance.now()-16;raf=requestAnimationFrame(follow)}queue();
  },{passive:true});
  addEventListener("scroll",queue,{passive:true});
})();

/* Safari on a phone only shows pressed states once something listens for touches */
addEventListener("touchstart",()=>{},{passive:true});

/* A menu that opens from its button: const [open,setOpen,box]=useMenu(). Put box on the element that holds the button and the menu.
   Escape, a tap elsewhere or tabbing past the end closes it. The movement is CSS (.menu-sheet and .toc-menu in effects.css),
   so closing it halfway simply turns it around. */
window.useMenu=function(){
  const [open,setOpen]=React.useState(false),box=React.useRef(null);
  React.useEffect(()=>{
    if(!open)return;
    const outside=e=>{if(box.current&&!box.current.contains(e.target))setOpen(false)};
    const key=e=>{if(e.key!=="Escape")return;e.preventDefault();setOpen(false);box.current?.querySelector("[aria-expanded]")?.focus()};
    document.addEventListener("pointerdown",outside);document.addEventListener("focusin",outside);document.addEventListener("keydown",key,true); /* before a window the menu sits in, so Escape closes one thing at a time */
    return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("focusin",outside);document.removeEventListener("keydown",key,true)};
  },[open]);
  return[open,setOpen,box];
};

/* Windows open from the thing that was pressed and go back to it. grow() moves an element that is already in its final place.
   from: the pressed element, its rectangle, or a function that returns either, asked again on the way back.
   Closing halfway turns it around. closed() runs once it is back; solid skips the fade. */
window.grow=function(el,from,{closed,backdrop,solid}={}){
  const css=getComputedStyle(document.documentElement),ms=n=>parseFloat(css.getPropertyValue("--duration-"+n)),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const time=calm?ms("fast"):ms("slow"),back=calm?1:time/ms("base"),timing={duration:time,easing:css.getPropertyValue("--ease-out").trim()||"ease-out",fill:"both"};
  const frames=()=>{
    const fade={opacity:solid&&!calm?1:0},src=typeof from==="function"?from():from,a=src&&(src.getBoundingClientRect?src.getBoundingClientRect():src),b=el.getBoundingClientRect();
    if(calm)return[fade,{opacity:1}];
    if(!a||!a.width||!b.width||a.bottom<0||a.top>innerHeight)return[{...fade,transform:"scale(.96)"},{opacity:1,transform:"none"}];
    let turn=0;if(src.nodeType){const m=new DOMMatrix(getComputedStyle(src).transform);turn=Math.atan2(m.b,m.a)}
    return[{...fade,transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) rotate(${turn}rad) scale(${(src.offsetWidth||a.width)/b.width})`},{opacity:1,offset:.25},{opacity:1,transform:"none"}];
  };
  const main=el.animate(frames(),timing),all=[main];let leaving=false;
  if(backdrop)try{all.push(backdrop.animate([{opacity:0},{opacity:1}],{...timing,pseudoElement:"::backdrop"}))}catch(e){}
  const go=out=>{leaving=out;all.forEach(a=>{a.playbackRate=out?-back:1;a.play()})};
  main.onfinish=()=>{if(leaving){leaving=false;closed&&closed()}};
  return{
    close(){if(leaving)return;if(main.playState==="finished")main.effect.setKeyframes(frames());if(!main.currentTime){closed&&closed();return}go(true)},
    toggle(){leaving?go(false):this.close()},
    end(){main.onfinish=null;all.forEach(a=>a.cancel())}
  };
};
/* A <dialog> that opens this way. Close it with dialog.leave(). picture: the part that grows, if it isn't the whole dialog. */
window.openDialog=function(dialog,from,picture){
  if(dialog.open)return;
  const centre=()=>{if(!from.spot)return;const p=(picture||dialog).getBoundingClientRect(),[a,b]=from.spot;dialog.scrollTo({left:p.left+p.width*a-innerWidth/2,top:p.top+p.height*b-innerHeight/2,behavior:"instant"})};
  const off=new AbortController(),win=(dialog.showModal(),centre(),grow(picture||dialog,from,{backdrop:dialog,closed:()=>dialog.close()}));
  dialog.leave=()=>win.close();
  dialog.addEventListener("cancel",e=>{e.preventDefault();win.close()},{signal:off.signal});
  dialog.addEventListener("close",()=>{off.abort();win.end();const src=typeof from==="function"?from():from;src&&src.focus&&src.focus({preventScroll:true})},{signal:off.signal});
};

/* Links to a place on the same page glide there when it is close, and jump when it is far, or with reduced motion */
document.addEventListener("click",e=>{
  const link=e.target.closest&&e.target.closest('a[href^="#"]:not(.skip-link)');
  if(!link||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const to=document.getElementById(link.hash.slice(1));
  if(!to||matchMedia("(prefers-reduced-motion:reduce)").matches||Math.abs(to.getBoundingClientRect().top)>innerHeight*1.5)return;
  e.preventDefault();if(location.hash!==link.hash)history.pushState(null,"",link.hash);
  if(!to.hasAttribute("tabindex"))to.tabIndex=-1;
  to.focus({preventScroll:true});to.scrollIntoView({behavior:"smooth",block:"start"});
});

/* A magnifying glass that follows the mouse over a picture. It holds a copy of the picture with its shading, outlines and letters, so it shows just what is on the page. button: covers the picture. Touch and keyboard press the button instead.
   The button carries class "look", sits beside the picture in a positioned box; the Expand label (.look-sign) goes under the picture. */
window.magnify = function (button) {
  const ZOOM = 1.6, glass = document.createElement("span"); glass.className = "glass"; glass.innerHTML = "<span><span></span></span>"; button.append(glass);
  const sheet = glass.firstChild.firstChild;
  /* made the first time it is needed, from the full-size picture; until that arrives the small one shows */
  const fill = () => [...button.parentNode.children].forEach(el => {
    if (el === button) return; const copy = el.cloneNode(true);
    if (copy.tagName === "IMG") { copy.alt = ""; copy.loading = "eager"; copy.style.background = `url("${el.currentSrc || el.src}") center/cover`; copy.removeAttribute("srcset"); }
    sheet.append(copy);
  });
  let x = 0, y = 0;
  const move = () => {
    const q = button.getBoundingClientRect(), k = q.width / button.offsetWidth, w = button.offsetWidth, h = button.offsetHeight, r = glass.clientWidth / 2;
    const a = Math.min(w, Math.max(0, (x - q.left) / k)), b = Math.min(h, Math.max(0, (y - q.top) / k));
    glass.style.translate = `${a}px ${b}px`; sheet.style.cssText = `width:${w}px;height:${h}px;transform:translate(${r - a * ZOOM}px,${r - b * ZOOM}px) scale(${ZOOM})`;
  };
  const on = e => { if (e.pointerType === "touch") return; if (!sheet.firstChild) fill(); x = e.clientX; y = e.clientY; move(); button.classList.add("is-looking"); addEventListener("scroll", move, { passive: true }); };
  /* remembered so a picture bigger than the screen opens at the spot that was pressed */
  const press = e => { const q = button.getBoundingClientRect(); button.spot = e.detail ? [(e.clientX - q.left) / q.width, (e.clientY - q.top) / q.height] : [.5, 0]; off(); };
  const off = () => { button.classList.remove("is-looking"); removeEventListener("scroll", move); };
  button.addEventListener("pointerenter", on); button.addEventListener("pointermove", on); button.addEventListener("pointerleave", off); button.addEventListener("click", press);
  return () => { off(); glass.remove(); button.removeEventListener("pointerenter", on); button.removeEventListener("pointermove", on); button.removeEventListener("pointerleave", off); button.removeEventListener("click", press); };
};
