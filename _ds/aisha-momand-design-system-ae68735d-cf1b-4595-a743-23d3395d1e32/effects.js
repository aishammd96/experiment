/* Scroll motion, shared by every page.
   Mark a container with data-motion-root: its blocks reveal once, as they enter. Anything on the first screen, or on screen after a jump, is simply there. A block made of several items reveals
   item by item; data-motion-group does the same for a container deeper inside. data-motion="pop|bar|curve" animates a chart.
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
  const waiting=new Set(items),done=["m-rise","m-pop","m-bar","m-curve"];
  /* now: simply there, with no movement */
  const show=(el,delay,now)=>{
    waiting.delete(el);io.unobserve(el);late.unobserve(el);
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
  const io=new IntersectionObserver(enter,{rootMargin:"100000px 0px 4% 0px"}),late=new IntersectionObserver(enter,{rootMargin:"100000px 0px -10% 0px"});
  /* nobody waits: whatever is on the first screen, or on screen after a jump or a very fast scroll, is there already */
  const settle=reach=>[...waiting].filter(el=>el.getBoundingClientRect().top<innerHeight*reach).forEach(el=>show(el,0,true));
  settle(1);items.forEach(el=>waiting.has(el)&&(el.dataset.motion?late:io).observe(el));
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
