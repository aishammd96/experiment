/* Scroll motion, shared by every page.
   Mark a container with data-motion-root: its blocks reveal once, as they enter. A block made of several items reveals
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
  const show=(el,delay)=>{
    el.style.setProperty("--d",delay+"ms");el.classList.remove("m-wait");
    setTimeout(()=>el.classList.remove("m-rise","m-pop","m-bar","m-curve"),3200);
  };
  const io=new IntersectionObserver(entries=>{
    let n=0;
    entries.filter(e=>e.isIntersecting).forEach(e=>{
      io.unobserve(e.target);
      const past=e.boundingClientRect.bottom<0;
      show(e.target,past||e.target.dataset.motion?0:Math.min(n++,6)*80);
    });
  },{rootMargin:"100000px 0px -10% 0px"});
  items.forEach(el=>io.observe(el));
};
