/* The homepage opening. A tangle runs into the scissors in the drawing; when cut() is called it snaps into straight
   rows, starting at the blades. The coral row then turns down the page and leads to Selected Works as people scroll.
   root: positioned element to draw in. figure: the cropped drawing. target: where the coral line ends.
   onCut: called as the cut starts, so the scissors can snip. With reduced motion, only the finished rows are shown.
   finished: start with the rows already straight. skip() goes straight there. */
window.cutTheTangle=function({root,figure,target,onCut,finished}){
const NS="http://www.w3.org/2000/svg",TAU=Math.PI*2,CUT=2.3,PACE=1.4;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const mk=(p,tag,a)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,out=t=>1-Math.pow(1-t,3);
const svg=mk(root,"svg",{"aria-hidden":"true",fill:"none","stroke-linecap":"round","stroke-linejoin":"round",style:"position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none;overflow:hidden"});
let S,rows=[],bits=[],lead,geo={},t0=null,id=0,shown=0,gone=!!finished;
const at=el=>{let x=0,y=0,e=el;while(e&&e!==root){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:el.offsetWidth,h:el.offsetHeight}};

function build(){
  svg.textContent="";rows=[];bits=[];let seed=4211;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const f=at(figure),b=at(target),small=f.w<360,N=small?6:7,gap=small?9:15,tip=f.x+f.w*.004,cy=f.y+f.h*.845,turn=b.x+b.w/2,R=small?14:26,amp=small?44:Math.min(98,figure.parentElement.parentElement.offsetHeight*.4);
  geo={tip,cy,turn,small,end:b.y-8,last:cy+(N-1)/2*gap,R};
  for(let k=0;k<N;k++){
    const hot=k===N-1,f1=(small?120:210)+rnd()*(small?60:130),f2=(small?64:104)+rnd()*(small?30:56),p1=rnd()*TAU,p2=rnd()*TAU,p3=rnd()*TAU,Y=cy+(k-(N-1)/2)*gap,X0=hot?turn+R:-30,pts=[],n=Math.ceil((tip+30)/4);
    for(let i=0;i<=n;i++){
      const u=i/n,x=-30+(tip+30)*u,env=Math.pow(Math.sin(Math.PI/2*clamp((tip-x)/(small?70:190))),.8),nx=x+env*amp*(.62*Math.sin(TAU*x/f2+p1)+.3*Math.sin(TAU*x/(f1*.8)+p3));
      pts.push({X:mix(X0,tip-6,u),Y,tx:mix(tip+(small?4:12),nx,env),ty:cy+env*amp*(.66*Math.sin(TAU*x/f1+p2)+.42*Math.cos(TAU*x/f2+p1)),d:(tip-x)/(tip+30)});
    }
    rows.push({k,Y,pts,hot,pluck:null,el:mk(svg,"path",{stroke:hot?"var(--coral-500)":"var(--navy-900)","stroke-width":(hot?4.6:[3.4,2.4,3.8,2.6,3.4,2.4][k%6])*(small?.72:1)})});
  }
  lead=mk(svg,"path",{stroke:"var(--coral-500)","stroke-width":small?3.3:4.6,d:`M${turn+R} ${geo.last}Q${turn} ${geo.last} ${turn} ${geo.last+R}V${geo.end}`});
  geo.len=lead.getTotalLength();lead.style.strokeDasharray=geo.len+" "+geo.len;
  if(!still)for(let n=0;n<(small?10:22);n++){const s=(small?4:7)+rnd()*9,w=rnd(),q=rnd()>.5?1:-1;
    bits.push({t:.3+w*1.15,x:tip-w*w*tip*.8-10,y:cy+(rnd()-.5)*amp,vx:-40-rnd()*110,vy:-120-rnd()*130,r:rnd()*360,vr:(rnd()-.5)*600,el:mk(svg,"path",{d:`M${-s} 0C${-s/2} ${-s*q} ${s/2} ${s*q} ${s} 0`,stroke:n%3?"var(--navy-900)":"var(--coral-500)","stroke-width":small?2:3})})}
}

function draw(now){
  const t=still||gone?99:t0===null?-1:(now-t0)/1000*PACE,w=now/1000;let busy=t<CUT+.4;
  for(const r of rows){let d="";const p=r.pluck,a=p?w-p.t:9;if(a>1.4)r.pluck=null;else busy=true;
    for(const q of r.pts){
      const e=t-(.24+q.d*1.15),m=e<=0?0:out(clamp(e/.5));
      let y=mix(q.ty,q.Y,m)+(1-m)*3*Math.sin(w*2.4+q.X*.012+r.k);
      if(e>0&&e<1.4)y+=(geo.small?7:15)*Math.exp(-4.6*e)*Math.sin(25*e+r.k)*clamp(e*7)*clamp((geo.tip-q.X)/60);
      if(p)y+=p.a*Math.exp(-3.4*a)*Math.sin(34*a+Math.PI/2)*Math.exp(-Math.pow((q.X-p.x)/150,2))*clamp((geo.tip-q.X)/60)*(r.hot?clamp((q.X-geo.turn-geo.R)/60):1);
      d+=(d?"L":"M")+mix(q.tx,q.X,m).toFixed(1)+" "+y.toFixed(1);
    }
    r.el.setAttribute("d",d)}
  for(const b of bits){const a=t-b.t,on=a>0&&a<.85;b.el.style.display=on?"":"none";if(!on)continue;
    b.el.setAttribute("transform",`translate(${(b.x+b.vx*a).toFixed(1)} ${(b.y+b.vy*a+430*a*a).toFixed(1)}) rotate(${(b.r+b.vr*a).toFixed(0)})`);b.el.style.opacity=clamp((.85-a)*3.5)}
  /* the coral line: a first stretch once the cut is done, the rest as the page scrolls */
  const box=root.getBoundingClientRect(),reach=clamp((innerHeight*.72-box.top-geo.last)/(geo.end-geo.last));
  const want=t<1.5?0:still?1:Math.max(.12,reach);shown=Math.max(shown,shown+(want-shown)*(still?1:.09));if(want-shown>.002)busy=true;else shown=Math.max(shown,want);
  lead.style.strokeDashoffset=geo.len*(1-shown);lead.style.opacity=shown>0?1:0;
  if(t>CUT+.4)gone=true;
  return busy;
}
const tick=n=>{id=0;if(!svg.isConnected)return;if(draw(n))wake()},wake=()=>{if(!id)id=requestAnimationFrame(tick)};
const redo=()=>{if(!figure.isConnected)return;build();draw(performance.now());wake()};redo();
const size=new ResizeObserver(redo);size.observe(root);addEventListener("scroll",wake,{passive:true});
if(document.fonts)document.fonts.ready.then(redo);
/* once straight, the rows ring like strings when the cursor crosses them */
let py=null;
addEventListener("pointermove",e=>{if(still||!gone||e.pointerType!=="mouse")return;const b=root.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
  if(py!==null&&x<geo.tip&&!e.target.closest("a,button"))for(const r of rows)if((py-r.Y)*(y-r.Y)<=0&&py!==y&&(!r.hot||x>geo.turn))r.pluck={x,t:performance.now()/1000,a:clamp((y-py)*.8,-13,13)};
  py=y;wake()},{passive:true});
return{done:()=>gone,remove(){size.disconnect();removeEventListener("scroll",wake);cancelAnimationFrame(id);svg.remove()},skip(){gone=true;wake()},cut(){if(t0!==null||still||gone)return;t0=performance.now();wake();
  onCut&&onCut()}};
};

/* The end of the page: one last loose thread hangs beside the footer heading, then pulls straight and becomes the line under "clarity".
   svg: sits inside the word, with data-motion="thread" (initMotion says when). Once. A jump, reduced motion or print gets the straight line. */
window.pullThread=function(svg){
  const path=svg.firstChild,word=svg.parentNode,N=150,TAU=Math.PI*2,mix=(a,b,t)=>a+(b-a)*t;let loose=0,id=0;
  /* loose: 1 hanging in a tangle, 0 straight. Everything is measured from the word, so it fits at any size. */
  const draw=()=>{
    const W=word.offsetWidth,em=parseFloat(getComputedStyle(word).fontSize);if(!loose){path.setAttribute("d",`M0 0H${W}`);return}
    let d="";
    for(let i=0;i<=N;i++){
      const u=i/N,v=Math.max(0,(u-.36)/.64),k=Math.min(1,v*5),s=k*k*(3-2*k),own=Math.min(1,loose*(1+.6*u));
      const x=mix(W*Math.min(1,u/.36),W+em*(.3+1.15*v+(.34-.1*v)*Math.sin(TAU*3.2*v)),s),y=mix(em*.06*Math.sin(TAU*u/.12)*(1-s),em*(-.4+(.36-.1*Math.sin(TAU*1.3*v))*Math.cos(TAU*3.2*v)),s);
      d+=(i?"L":"M")+mix(W*u,x,own).toFixed(1)+" "+mix(0,y,own).toFixed(1);
    }
    path.setAttribute("d",d);
  };
  const straight=()=>{cancelAnimationFrame(id);loose=0;draw()};
  const pull=()=>{let t0;const go=now=>{t0=t0??now;const t=Math.min(1,(now-t0)/600);loose=t<1?(t<.5?1-4*t*t*t:4*Math.pow(1-t,3)):0;draw();if(t<1)id=requestAnimationFrame(go)};id=requestAnimationFrame(go)};
  if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){loose=1;svg.addEventListener("motion",e=>e.detail.now?straight():setTimeout(pull,300),{once:true});addEventListener("beforeprint",straight,{once:true})}
  draw();new ResizeObserver(draw).observe(word);
};
