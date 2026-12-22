/* The tin can phone on the Contact page. The string starts in a tangle, straightens as the three fields are filled in,
   and carries a coral dot to Aisha on every key press. It only checks whether each field is empty, and keeps nothing that is typed. */
window.contactLine=function(svg,main){
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches,path=svg.querySelector(".ph-string"),dot=svg.querySelector(".ph-word"),A=[336,250],B=[532,250],N=160;
let now=0,want=0,buzz=0,trip=-1,raf=0,last=0,time=0;
const at=t=>{const k=Math.sin(Math.PI*t),e=k*k*(1-now),a=t*Math.PI*2;
  return[A[0]+(B[0]-A[0])*t+e*(44*Math.sin(a*4.5)+24*Math.sin(a*7.3+1)),A[1]+k*16*now+e*(66*Math.sin(a*3.6+.6)+42*Math.cos(a*6.1))+k*buzz*9*Math.sin(t*38-time/22)]};
const draw=()=>{let d="";for(let i=0;i<=N;i++){const p=at(i/N);d+=(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)}path.setAttribute("d",d);
  if(trip>=0){const p=at(1-trip);dot.setAttribute("cx",p[0]);dot.setAttribute("cy",p[1]);dot.setAttribute("opacity",1)}else dot.setAttribute("opacity",0)};
const tick=n=>{raf=0;const dt=Math.min(40,n-last);last=n;time+=dt;now+=(want-now)*(1-Math.exp(-dt/190));if(Math.abs(want-now)<.002)now=want;buzz*=Math.exp(-dt/260);if(buzz<.02)buzz=0;if(trip>=0){trip+=dt/650;if(trip>1)trip=-1}draw();if(now!==want||buzz||trip>=0)run()};
const run=()=>{if(!raf){if(!last||performance.now()-last>60)last=performance.now();raf=requestAnimationFrame(tick)}};
const look=()=>{const sent=!!main.querySelector(".contact-sent"),f=[...main.querySelectorAll(".field input,.field textarea")];want=sent?1:f.length?f.filter(e=>e.value.trim()).length/f.length:0;svg.classList.toggle("sent",sent);if(calm){now=want;draw()}else run()};
main.addEventListener("input",()=>{if(!calm){buzz=1;if(trip<0||trip>.6)trip=0}look()});
new MutationObserver(look).observe(main,{childList:true,subtree:true});look();draw();
};
