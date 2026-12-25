/* The design system window on vibe-coding.html.
   1. the real components, 2. every token, 3. the window you explore them in. */
(function(){
"use strict";
var R=window.React,h=R.createElement,F=R.Fragment;
function cx(){return Array.prototype.filter.call(arguments,Boolean).join(" ");}
function rest(p,omit){var o={};for(var k in p)if(omit.indexOf(k)<0)o[k]=p[k];return o;}
function el(tag,p,omit,cls,extra){var a=Object.assign(rest(p,omit.concat("className","children")),extra||{});a.className=cx(cls,p.className);return h.apply(null,[tag,a].concat(Array.prototype.slice.call(arguments,5)));}

function Logo(p){var s=p.size||46;return el(p.href?"a":"span",p,["src","earsSrc","name","size"],"am-logo",null,p.src?h("span",{className:"am-logo-mark",style:{height:s}},p.earsSrc?h("img",{className:"am-logo-ears",src:p.earsSrc,alt:""}):null,h("img",{src:p.src,alt:""})):null,h("span",{className:"am-logo-name"},p.name||"Aisha Momand"));}
function AccentWord(p){return el("span",p,["upright"],cx("am-accent",p.upright&&"am-accent-upright"),null,p.children);}
function Button(p){var v=p.variant||"primary",s=p.size||"md";return el(p.href?"a":"button",p,["variant","size","arrow"],cx("am-button","am-button-"+v,"am-button-"+s),p.href?null:{type:p.type||"button"},p.arrow==="back"?h("i",{className:"am-back","aria-hidden":true},"←"):null,p.children,p.arrow==="forward"?h("i",{className:"am-fwd","aria-hidden":true},"→"):null);}
function Tag(p){return el("span",p,[],"am-tag",null,p.children);}
function NumBadge(p){return el("span",p,["size"],cx("am-num",p.size==="sm"&&"am-num-sm"),null,p.children);}
function SectionHeading(p){return el(p.as||"h2",p,["number","as"],"am-heading",null,p.number?h(NumBadge,null,p.number):null,h("span",null,p.children));}
function MetaField(p){return el("dl",p,["label","value"],"am-meta",null,h("dt",null,p.label),h("dd",null,p.value));}
function ProjectCard(p){var lead=p.size!=="pair",t=p.title||"",i=p.accent?t.indexOf(p.accent):-1;
  return el("a",p,["title","accent","line","image","tags","size","flip"],cx("am-card",lead?"am-card-lead":"am-card-pair",lead&&p.flip&&"am-card-flip"),{href:p.href||"#"},
    h("h3",{className:"am-card-title"},i<0?t:[t.slice(0,i),h("em",{key:"a"},p.accent),t.slice(i+p.accent.length)]),
    h("div",{className:"am-card-media am-settle",style:p.image?{backgroundImage:'url("'+p.image+'")'}:null}),
    h("div",{className:"am-card-text"},p.line?h("p",{className:"am-card-line"},p.line):null,h("div",{className:"am-card-tags"},(p.tags||[]).map(function(t){return h(Tag,{key:t},t);})),lead?h("span",{className:"am-card-more"},"Read the case study ",h("span",{"aria-hidden":true},"→")):null));}
function StageCard(p){return el("article",p,["stage","title","image","imageAlt"],"am-stage",null,p.image?h("div",{className:"am-stage-art"},h("img",{src:p.image,alt:p.imageAlt||""})):null,h("span",{className:"am-kicker"},p.stage),h("h3",{className:"am-title"},p.title),h("p",{className:"am-copy"},p.children));}
function LetteredRow(p){return el("div",p,["letter","title"],"am-row",null,h("b",null,p.letter),h("div",null,h("h3",{className:"am-title"},p.title),h("p",{className:"am-copy"},p.children)));}
function Quote(p){return el("blockquote",p,["name","role"],"am-quote",null,h("p",null,p.children),h("footer",null,p.name,p.role?h("span",null," — "+p.role):null));}
function FramedPhoto(p){return el("figure",p,["src","alt","width","height"],"am-frame",{style:Object.assign({width:p.width||340,maxWidth:"100%",height:p.height||410},p.style)},h("img",{src:p.src,alt:p.alt||""}));}
function DeviceShot(p){return el("figure",p,["src","alt"],"am-device",null,h("img",{src:p.src,alt:p.alt||""}),p.children?h("figcaption",null,p.children):null);}
function GrainPanel(p){return el("section",p,["label"],"am-panel",null,p.label?h("span",{className:"am-kicker"},p.label):null,h("div",{className:"am-panel-body"},p.children));}
function NavyPanel(p){return el("div",p,[],"am-navypanel",null,p.children);}

/* a picture with small details: Expand above it, a magnifying glass on it (.look, .look-sign and magnify in effects) */
function CloserLook(p){var look=R.useRef(null),st=R.useState(false);
  R.useEffect(function(){return window.magnify(look.current);},[]);
  var open=function(){look.current.focus({preventScroll:true});st[1](true);};
  return h("figure",{className:cx("am-closer",p.className)},
    h("button",{type:"button",className:"look-sign","aria-label":"Expand the picture: "+p.label,onClick:open},h("svg",{viewBox:"0 0 24 24","aria-hidden":"true"},h("path",{d:"M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"})),"Expand"),
    h("div",{className:"am-closer-pic"},h("img",{src:p.src,alt:p.alt||"",width:p.width,height:p.height,loading:"lazy"}),h("button",{type:"button",ref:look,className:"look",tabIndex:-1,"aria-label":"Expand the picture: "+p.label,onClick:open})),
    h(Lightbox,{open:st[0],onClose:function(){st[1](false);},src:p.src,alt:p.alt,width:p.width,height:p.height,label:p.label,wide:true}));}
/* opens from whatever was pressed, and goes back to it */
function Lightbox(p){var ref=R.useRef(null);
  R.useEffect(function(){var d=ref.current;if(p.open&&d)window.openDialog(d,document.activeElement,d.querySelector("img"));},[p.open]);
  if(!p.open)return null;
  return window.ReactDOM.createPortal(h("dialog",{ref:ref,className:"am-lightbox picture-dialog"+(p.wide?" wide":""),"aria-label":p.label||"Artifact viewer",onClose:p.onClose,onClick:function(e){if(e.target.tagName!=="IMG")ref.current.leave();}},
    h("button",{type:"button","aria-label":"Close"},"×"),h("img",{src:p.src,alt:p.alt||"",width:p.width,height:p.height,style:p.width?{width:(p.wide?"max(900px, ":"max(0px, ")+"min(92vw, 88vh * "+p.width+" / "+p.height+"))"}:null})),document.body);}
function Reveal(p){var ref=R.useRef(null),st=R.useState(false),on=st[0],set=st[1];
  R.useEffect(function(){var n=ref.current;if(!n)return;if(!window.IntersectionObserver){set(true);return;}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){set(true);io.disconnect();}});},{rootMargin:"0px 0px -10% 0px"});io.observe(n);return function(){io.disconnect();};},[]);
  return h("div",{ref:ref,className:cx("am-reveal",on&&"am-in",p.className),style:{transitionDelay:(p.delay||0)+"ms"}},p.children);}

function Settle(p){return el("img",p,[],"am-settle",{alt:p.alt||""});}
function Link(p){return el("a",p,["active"],"am-link",{href:p.href||"#","aria-current":p.active?"page":undefined},p.children);}
function MenuIcon(){return h("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round","aria-hidden":true},[7,12,17].map(function(y){return h("line",{key:y,x1:4,y1:y,x2:20,y2:y});}));}
function Navbar(p){var st=window.useMenu(),open=st[0],set=st[1];
  var links=(p.links||[]).map(function(l){return h(Link,{key:l.label,href:l.href,active:l.label===p.current},l.label);});
  if(p.compact)return el("header",p,["links","current","logoSrc","logoEarsSrc","compact","defaultOpen"],"am-nav am-nav-mobile",{ref:st[2]},
    h("div",{className:"am-nav-bar"},h(Logo,{src:p.logoSrc,earsSrc:p.logoEarsSrc,size:36,href:"#"}),h("button",{type:"button",className:"am-menubtn","aria-label":"Menu","aria-expanded":open,onClick:function(){set(!open);}},h(MenuIcon))),
    h("nav",{className:"am-nav-sheet menu-sheet","data-open":open},links,p.children));
  return el("header",p,["links","current","logoSrc","logoEarsSrc","compact","defaultOpen"],"am-nav",null,
    h("div",{className:"am-nav-bar"},h(Logo,{src:p.logoSrc,earsSrc:p.logoEarsSrc,size:46,href:"#"}),h("nav",{className:"am-nav-links"},links,p.children)));}
function Breadcrumb(p){var n=p.items.length;return el("nav",p,["items"],"am-crumbs",{"aria-label":"Breadcrumb"},p.items.map(function(x,i){return h(F,{key:i},i?h("span",{"aria-hidden":true},"/"):null,i===n-1?h("span",{"aria-current":"page"},x.label):h("a",{href:x.href||"#"},x.label));}));}
function ReadingBar(p){var st=window.useMenu(),open=st[0],set=st[1],a=p.active||0,s=p.sections,pc=Math.round((p.progress||0)*100);
  return el("div",p,["sections","active","progress","defaultOpen"],"am-readbar",null,
    h("div",{className:"am-readbar-in",ref:st[2]},
      h("button",{type:"button","aria-expanded":open,onClick:function(){set(!open);}},h(NumBadge,{size:"sm"},s[a].number),h("span",null,s[a].label),h("span",{className:"am-chev","aria-hidden":true})),
      h("span",{className:"am-count"},(a+1)+"/"+s.length),
      h("nav",{className:"am-menu toc-menu","aria-label":"Sections","data-open":open},s.map(function(x,i){return h("a",{key:i,href:x.href||"#","aria-current":i===a?"true":undefined,onClick:function(){set(false);}},h(NumBadge,{size:"sm"},x.number),h("span",null,x.label));}))),
    h("div",{className:"am-track",role:"progressbar","aria-label":"Reading progress","aria-valuenow":pc,"aria-valuemin":0,"aria-valuemax":100},h("div",{style:{transform:"scaleX("+pc/100+")"}})));}
function ContentsIndex(p){return el("nav",p,["sections"],"am-toc",{"aria-label":"Table of contents"},p.sections.map(function(x,i){return h("a",{key:i,href:x.href||"#"},h(NumBadge,{size:"sm"},x.number),h("span",null,x.label));}));}
var EMPTY={name:"",email:"",message:""};
function checkContact(v){var e={};
  if(!v.name.trim())e.name="Add your name";
  if(!v.email.trim())e.email="Add your email so I can reply";else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim()))e.email="Enter a full email address, like name@example.com";
  if(!v.message.trim())e.message="Write a short message";return e;}
function ContactForm(p){var uid=R.useId(),a=R.useState(EMPTY),v=a[0],setV=a[1],b=R.useState({}),err=b[0],setErr=b[1],c=R.useState("idle"),st=c[0],setSt=c[1],form=R.useRef(null),done=R.useRef(null),t=R.useState(0);
  R.useEffect(function(){if(st==="sent"&&done.current)done.current.focus();},[st]);
  function submit(e){e.preventDefault();if(st==="sending")return;var found=checkContact(v);setErr(found);var first=Object.keys(EMPTY).find(function(k){return found[k];});
    if(first){form.current.elements[first].focus();return;}
    if(!p.onSend)return;setSt("sending");Promise.resolve().then(function(){return p.onSend(v);}).then(function(){var f=form.current;t[1](f.offsetHeight);return f.animate([{opacity:1},{opacity:0}],{duration:160,fill:"forwards"}).finished.catch(function(){});}).then(function(){setV(EMPTY);setSt("sent");},function(){setSt("failed");});}
  function field(k,label,x){var id=uid+k,ds=[x.hint&&id+"-h",err[k]&&id+"-e"].filter(Boolean).join(" ")||undefined;
    return h("div",{className:"am-cfield"},h("label",{htmlFor:id},label),
      h(x.multiline?"textarea":"input",{id:id,name:k,type:x.multiline?undefined:x.type||"text",value:v[k],autoComplete:x.auto,maxLength:x.max||160,"aria-required":"true","aria-invalid":err[k]?"true":undefined,"aria-describedby":ds,onChange:function(e){var val=e.target.value;setV(function(o){var n=Object.assign({},o);n[k]=val;return n;});setErr(function(o){var n=Object.assign({},o);delete n[k];return n;});}}),
      x.hint?h("p",{className:"am-cfield-hint",id:id+"-h"},x.hint):null,err[k]?h("p",{className:"am-cfield-error",id:id+"-e"},err[k]):null);}
  if(st==="sent")return h("div",{className:cx("am-contact-sent",p.onDark&&"am-on-dark",p.className),style:{boxSizing:"border-box",minHeight:t[0]||undefined}},h(p.sentHeading||"h2",{ref:done,tabIndex:-1},"It’s on its way to me."),h("p",null,"Thanks for reaching out. I’ll reply to the email you shared."),h(Button,{variant:"secondary",onClick:function(){setSt("idle");}},"Write another message"));
  return h("form",{ref:form,className:cx("am-contact",p.onDark&&"am-on-dark",p.className),onSubmit:submit,noValidate:true,"aria-label":"Contact Aisha"},
    field("name","Your name",{auto:"name"}),field("email","Your email",{type:"email",auto:"email"}),field("message","Message",{multiline:true,max:4000,hint:"A line or two about the role or project is plenty."}),
    h("div",{role:"alert"},st==="failed"?h("p",{className:"am-cfield-error"},"That didn’t send. Your message is still here, so try once more."):null),
    h("div",null,h(Button,{variant:p.onDark?"secondary":"primary",size:"lg",type:"submit"},h("span",{style:{display:"inline-grid",textAlign:"center"}},["Send message","Sending…"].map(function(w,i){return h("span",{key:w,style:{gridArea:"1/1",visibility:(st==="sending")===!!i?"visible":"hidden"}},w);})))));}
var LINKEDIN="M216,20H40A20,20,0,0,0,20,40V216a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V40A20,20,0,0,0,216,20Zm-4,192H44V44H212ZM112,176V120a12,12,0,0,1,21.43-7.41A40,40,0,0,1,192,148v28a12,12,0,0,1-24,0V148a16,16,0,0,0-32,0v28a12,12,0,0,1-24,0ZM96,120v56a12,12,0,0,1-24,0V120a12,12,0,0,1,24,0ZM68,80A16,16,0,1,1,84,96,16,16,0,0,1,68,80Z";
function Glyph(p){return h("svg",{width:22,height:22,viewBox:"0 0 256 256",fill:"currentColor","aria-hidden":true},h("path",{d:p.d}));}
function Footer(p){var form=p.showForm!==false;return el("footer",p,["heading","body","showForm","onSend","linkedinHref","year","signoff"],"am-footer",null,h("div",{className:"am-footer-in"},
  h("div",{className:cx("am-footer-main",form&&"am-footer-has-form")},
    h("div",null,h("h2",null,p.heading||"Let’s build clarity."),
      h("p",null,p.body||"Whether you have a complex system to untangle or a new product to launch, I can help you find the clarity in the noise."),
      h("div",{className:"am-footer-links"},h("a",{href:p.linkedinHref||"https://www.linkedin.com/in/aisha-momand/",target:"_blank",rel:"noopener"},h(Glyph,{d:LINKEDIN}),"LinkedIn"))),
    form?h(ContactForm,{onDark:true,sentHeading:"h3",onSend:p.onSend}):null),
  h("div",{className:"am-footer-sign"},h("span",null,"© "+(p.year||new Date().getFullYear())+" Aisha Momand"),h("span",null,p.signoff||"Created with love, coffee, and the occasional existential crisis about button placement"))));}

function ResumeSheet(p){return el("article",p,["name","role","contact","logoSrc"],"am-sheet",null,
  h("header",{className:"am-sheet-head"},h("div",{className:"am-sheet-id"},p.logoSrc?h("img",{src:p.logoSrc,alt:""}):null,h("div",null,h("h1",null,p.name||"Aisha Momand"),h("p",{className:"am-sheet-role"},p.role))),h("div",{className:"am-sheet-contact"},p.contact)),p.children);}
function ResumeEntry(p){return el("section",p,["role","org","dates","points"],"am-entry",null,
  h("div",{className:"am-entry-head"},h("div",null,h("strong",null,p.role),h("br"),h("span",{className:"am-entry-org"},p.org)),h("span",{className:"am-entry-meta"},p.dates)),
  h("ul",null,(p.points||[]).map(function(t,i){return h("li",{key:i},t);})));}

window.AishaMomand={Logo:Logo,AccentWord:AccentWord,Button:Button,Tag:Tag,NumBadge:NumBadge,SectionHeading:SectionHeading,MetaField:MetaField,ProjectCard:ProjectCard,StageCard:StageCard,LetteredRow:LetteredRow,CloserLook:CloserLook,Quote:Quote,FramedPhoto:FramedPhoto,DeviceShot:DeviceShot,GrainPanel:GrainPanel,NavyPanel:NavyPanel,Lightbox:Lightbox,Reveal:Reveal,Settle:Settle,Navbar:Navbar,Link:Link,Breadcrumb:Breadcrumb,ReadingBar:ReadingBar,ContentsIndex:ContentsIndex,ContactForm:ContactForm,Footer:Footer,ResumeSheet:ResumeSheet,ResumeEntry:ResumeEntry};
})();

/* ── the window ── */
(function () {
"use strict";
var R = window.React, h = R.createElement, F = R.Fragment, A = window.AishaMomand, useState = R.useState;
var DATA={"color":[["navy-900","#1b3374","Headings, nav, 2px outlines, offset shadows, footer. 11.4:1 on surface-page, 10.2:1 on butter-100."],["coral-200","#ffc4bd","Palest coral, for tints."],["coral-300","#ff9c92","The coral that reads on navy (5.9:1 on navy-900)."],["coral-500","#ee6a5c","Fills, offset shadows and display words at 24px or more. 2.9:1 on surface-page, so never small text."],["coral-600","#e05c4e","The accent word in display type (3.5:1, large text only) and lift shadows."],["coral-700","#c14538","The primary action fill, and coral for small text on cream (4.8:1) or white (5.0:1)."],["coral-800","#b03c30","Hover and pressed step of the coral fill, and error text. 5.7:1 on cream."],["gray-25","#fbfaf7","The warm off-white of every page."],["gray-50","#f6f4ee","One step down from the page."],["gray-100","#ede9df","Disabled fill."],["gray-200","#ddd8cb","Sand; unloaded media and subtle borders."],["gray-300","#c3bdae","Disabled text and placeholder. 1.8:1 on surface-page: never for information people need."],["gray-500","#5c6470","Muted text (5.7:1 on surface-page)."],["gray-700","#3a4250","Body text (9.7:1 on surface-page)."],["white","#ffffff","Text on navy."],["butter-100","#fbeec3","The highlighter: tags, number badges, secondary buttons, the swipe under an accent word. Pair with navy-900."],["text-heading","{navy-900}","All headings, on surface-page, surface-raised and butter-100."],["text-body","{gray-700}","Paragraphs on surface-page and surface-raised."],["text-muted","{gray-500}","Captions, card copy, metadata on surface-page and surface-elevated."],["text-disabled","{gray-300}","Disabled labels only. Fails contrast by design."],["text-on-badge","{navy-900}","Text on surface-badge."],["text-inverse","{white}","Text on surface-inverse and the dark surfaces."],["text-inverse-muted","rgba(255,255,255,0.7)","Secondary text on surface-inverse."],["text-accent-on-light","{coral-700}","Eyebrows, links and rules on surface-page or white. Fails on butter-100 (4.3:1): use text-on-badge there."],["text-accent-on-dark","{coral-300}","Links and eyebrows on surface-inverse."],["surface-page","{gray-25}","Page background, always."],["surface-raised","{white}","Menus and bubbles that sit above the page."],["surface-elevated","{gray-50}","Quiet panel one step off the page."],["surface-highlight","{butter-100}","Highlighter swipe and emphasis fill."],["surface-selected","rgba(27,51,116,0.06)","Selected row tint on surface-page."],["surface-inverse","{navy-900}","Footer block and skip link."],["surface-badge","{butter-100}","Tag, number badge and secondary Button fill."],["surface-media-placeholder","{gray-200}","Stands in for media that has not loaded or does not exist yet."],["surface-navbar-glass","rgba(251,250,247,0.7)","Sticky nav over content, with a 16px blur at 160% saturation."],["action-primary","{coral-700}","Primary button fill. Cream label is 4.8:1."],["action-primary-hover","{coral-800}","Primary button hover. Cream label is 5.7:1."],["action-primary-active","{coral-800}","Primary button pressed. The shadow drops to show the press."],["action-secondary-hover","rgba(27,51,116,0.06)","Ghost button hover tint."],["action-secondary-active","rgba(27,51,116,0.12)","Ghost button pressed tint."],["action-disabled-bg","{gray-100}","Disabled control fill."],["action-disabled-fg","{gray-300}","Disabled control label."],["focus-ring","{coral-700}","2px outline, 2px offset, on light grounds (4.8:1 on surface-page). On surface-inverse use text-accent-on-dark."],["border-hairline","rgba(255,255,255,0.2)","Rule inside the navy footer; outline on media tiles."],["border-divider","rgba(27,51,116,0.14)","1px rule between sections and list rows, quiet card outline. Decorative only."],["border-subtle","{gray-200}","Neutral border on surface-page. Decorative only."],["border-interactive","{navy-900}","2px outline of every pressable thing."],["status-success","#17704c","Success text. 5.8:1 on surface-page, 5.4:1 on its tint. Put a word or icon with it."],["status-success-bg","#e6f4ee","Success tint."],["status-warning","#8a5a06","Warning text. 5.7:1 on surface-page, 5.3:1 on its tint. Put a word or icon with it."],["status-warning-bg","#fbf0dd","Warning tint."],["status-error","{coral-800}","Error text. 5.7:1 on surface-page, 5.1:1 on its tint."],["status-error-bg","#fbeae7","Error tint."]],"space":[["space-1","4px","Hairline gaps: icon to text baseline."],["space-2","8px","Inside tags and small controls."],["space-3","10px","Label to value; icon to label."],["space-4","16px","Badge to heading; between chips."],["space-5","20px","Media to title in a card; phone gutter."],["space-6","24px","Between tags in a card; heading to body."],["space-7","40px","Between nav links; heading to content."],["space-8","60px","Column gap and section rhythm."],["space-9","80px","Desktop page gutter."],["page-gutter","80px","Left and right page padding from 1000px up."],["page-gutter-mobile","20px","Left and right page padding below 1000px."],["section-gap","88px","Above and below the divider between case-study sections."],["container-max","1280px","Maximum content width, centered."],["tap-target","44px","Minimum height of anything pressable."],["breakpoint-nav","1000px","Below this width the nav collapses to logo and menu button and gutters drop to 20px."]],"radius":[["radius-badge","4px","Tag."],["radius-inset","6px","Fields, small number badge."],["radius-num-badge","8px","Number badge at section size."],["radius-button","10px","Button."],["radius-card","14px","Cards, project media, menus."],["radius-frame","16px","Framed photo."],["radius-device","20px","Phone screens."]],"shadow":[["offset-pressed","1px 1px 0 #1b3374","Pressed state of every offset control."],["offset-navy","4px 4px 0 #1b3374","Primary Button at rest."],["offset-coral-sm","3px 3px 0 #ee6a5c","Number badge."],["offset-coral","4px 4px 0 #ee6a5c","Secondary Button at rest."],["offset-coral-lift","6px 6px 0 #e05c4e","Primary and secondary Button on hover."],["offset-frame","8px 8px 0 #ee6a5c","Framed photo."],["offset-sheet","10px 10px 0 #ee6a5c","Resume sheet."],["shadow-navbar","0px 4px 4px 0px rgba(0,0,0,0.03)","Sticky nav edge."],["shadow-menu","0 18px 44px rgba(20,30,50,0.14)","Section menu under the reading bar."],["shadow-device","0 24px 48px rgba(20,30,50,0.16)","Phone screens."],["shadow-media-lift","0 24px 48px rgba(20,30,50,0.2)","Project media on hover, in the one-column phone layout."]],"type":[["hero","Garamond","88px",1.05,700,"-0.05em","The title of a page. One each.","I build clarity"],["display-lg","Garamond","48px",1.08,600,"-0.02em","The title of a section.","Selected Works"],["display-md","Garamond","34px",1.15,600,"","Smaller headings, and the line under a title.","I work where people, data, and complexity meet"],["display-sm","Garamond","24px",1.2,600,"","Card titles, my name in the logo, and quotes in italic.","Structure First"],["body-md","Body","18px",1.6,400,"","Everything you read. Lines stay under 70 characters, so your eyes don’t get lost.",""],["body-strong","Body","18px",1.6,700,"","Key words, and the large button.","Send message"],["small","Body","14px",1.5,400,"","Menus, captions and hints.","A line or two about the role or project is plenty."],["small-strong","Body","14px",1.5,700,"","Buttons, form labels and the page you’re on.","Your name"],["label","Body","14px",1.3,700,"0.06em","Tags, and the small line above a heading.","CASE STUDY"],["numeral","Body","24px",1.08,800,"","The number in a section badge.","01"]]};
var byName = {}; DATA.color.forEach(function (c) { byName[c[0]] = c; });
var isJob = function (n) { return /^(text|surface|action|focus|border|status)-/.test(n); };
var points = function (c) { var m = /^\{(.+)\}$/.exec(c[1]); return m && m[1]; };
var GROUPS = [["The paint", "The raw colours. Everything below is one of these with a job.", function (n) { return !isJob(n); }], ["Text", "What words use.", function (n) { return n.indexOf("text-") === 0; }], ["Backgrounds", "What things sit on.", function (n) { return n.indexOf("surface-") === 0; }], ["Things you press", "Buttons, their hover and pressed looks, and the focus outline.", function (n) { return /^(action|focus)-/.test(n); }], ["Lines", "Outlines and dividers.", function (n) { return n.indexOf("border-") === 0; }], ["Messages", "Success, warning and error. Always with a word, never colour alone.", function (n) { return n.indexOf("status-") === 0; }]];

/* contrast, worked out from the colours actually on screen */
function rgb(css) { var x = rgb.c || (rgb.c = document.createElement("canvas").getContext("2d", { willReadFrequently: true })); x.canvas.width = x.canvas.height = 1; x.clearRect(0, 0, 1, 1); x.fillStyle = css; x.fillRect(0, 0, 1, 1); return x.getImageData(0, 0, 1, 1).data; }
function lum(c) { var a = [c[0], c[1], c[2]].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
function ratio(a, b) { var x = lum(rgb(a)), y = lum(rgb(b)); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function hexOf(css) { var c = rgb(css); return "#" + [c[0], c[1], c[2]].map(function (v) { return v.toString(16).padStart(2, "0"); }).join(""); }

function Head(p) { return h("header", { className: "dsw-head" }, h("h4", { tabIndex: -1 }, p.title), h("p", null, p.children)); }

/* ── start ── */
var RULES = [["One page colour", "Everything sits on the same warm off-white. Navy gives structure, butter marks things, and coral is for what you press."], ["Hard shadows mean “press me”", "Buttons get one, and so do a few framed things. Nothing else does."], ["Two fonts", "Cormorant Garamond for headings. Inter for everything you read or use."], ["One coral word a page", "In the headline. If everything is special, nothing is."], ["Readable first", "Text has to pass a contrast check, and anything you tap is at least 44 pixels tall."]];
function Start(p) {
  var live = Object.keys(A).length, n = DATA.color.length + DATA.space.length + DATA.radius.length + DATA.shadow.length + DATA.type.length + MOTION.length + EASES.length + SCROLL.length;
  return h(F, null, h(Head, { title: "The whole system" }, "These are the real parts this site is made from: " + n + " tokens and " + live + " components. Have a wander. Ora already has."),
    h("div", { className: "dsw-tiles" }, NAV.slice(1).map(function (x) { return h("button", { key: x[0], type: "button", onClick: function () { p.go(x[0]); } }, h("span", { className: "dsw-tile-art", "aria-hidden": true }, x[4]()), h("b", null, x[1]), h("span", null, x[3])); })),
    h("h5", null, "The five rules"), h("ol", { className: "dsw-rules" }, RULES.map(function (r, i) { return h("li", { key: i }, h(A.NumBadge, { size: "sm" }, String(i + 1)), h("div", null, h("b", null, r[0]), h("p", null, r[1]))); })));
}

/* ── colours ── */
function Colours() {
  var s = useState(null), pick = s[0], set = s[1], c = pick && byName[pick], to = c && points(c), box = R.useRef(null), last = R.useRef(null), v = useState({ hex: "", page: 0 }), info = v[0], setInfo = v[1];
  R.useEffect(function () { if (!pick) return; var val = getComputedStyle(box.current).backgroundColor, a = rgb(val)[3]; setInfo({ hex: a < 255 ? c[1] : hexOf(val), page: a < 255 ? 0 : ratio(val, getComputedStyle(box.current.closest(".dsw")).getPropertyValue("--gray-25")) }); }, [pick]);
  var close = function () { set(null); if (last.current) last.current.focus({ preventScroll: true }); };
  var users = DATA.color.filter(function (x) { return points(x) === pick; }).map(function (x) { return x[0]; });
  return h("div", { onKeyDown: function (e) { if (e.key === "Escape" && pick) { e.preventDefault(); e.nativeEvent.stopImmediatePropagation(); close(); } } }, h(Head, { title: "Colours" }, "Every colour has a name. Most of the names are jobs, like “the main thing to press”. If I change the paint, every job that uses it changes too. Press one to see what it’s for."),
    GROUPS.map(function (g) { return h("section", { key: g[0] }, h("h5", null, g[0]), h("p", { className: "dsw-sub" }, g[1]), h("div", { className: "dsw-swatches" }, DATA.color.filter(function (x) { return g[2](x[0]); }).map(function (x) { return h("button", { key: x[0], type: "button", "aria-pressed": pick === x[0], onClick: function (e) { last.current = e.currentTarget; set(pick === x[0] ? null : x[0]); } }, h("i", { style: { background: "var(--" + x[0] + ")" } }), h("span", null, x[0])); }))); }),
    pick ? h("div", { className: "dsw-detail", role: "status" }, h("button", { type: "button", className: "dsw-x", "aria-label": "Close", onClick: close }, "×"), h("i", { ref: box, style: { background: "var(--" + pick + ")" } }), h("div", null, h("b", null, pick), h("span", null, info.hex), to ? h("button", { type: "button", onClick: function () { set(to); } }, "Its paint is " + to) : null, h("p", null, c[2]), users.length ? h("p", null, h("strong", null, "Jobs it does: "), users.join(", ")) : null, info.page ? h("p", null, h("strong", null, "Against the page: "), info.page.toFixed(1) + " to 1. ", info.page >= 4.5 ? "Fine for any text." : info.page >= 3 ? "Large text only." : "Not for text.") : null)) : null);
}

/* ── type ── */
var SIZES = { hero: "40 on a phone, 88 on a big screen", "display-lg": "30 on a phone, 48 on a big screen", "display-md": "25 on a phone, 34 on a big screen", "display-sm": "20 on a phone, 24 on a big screen", "body-md": "16 on a phone, 18 on a big screen", "body-strong": "16 on a phone, 18 on a big screen", numeral: "15 on a phone, 24 on a big screen" };
function Type() {
  return h(F, null, h(Head, { title: "Type" }, "Two fonts. Garamond is for headings and has some drama. Inter is for everything else and stays out of the way. The sizes grow with the screen."),
    h("ul", { className: "dsw-type" }, DATA.type.map(function (t) { var g = t[1] === "Garamond"; return h("li", { key: t[0] }, h("div", { className: "dsw-type-meta" }, h("b", null, t[0]), h("span", null, (g ? "Garamond, " : "Inter, ") + (SIZES[t[0]] || parseFloat(t[2]) + " everywhere"))), h("p", { style: { fontFamily: g ? "var(--font-display)" : "var(--font-body)", fontSize: t[2], lineHeight: t[3], fontWeight: t[4], letterSpacing: t[5] || 0, textTransform: t[0] === "label" ? "uppercase" : "none", color: g || t[0] === "numeral" || t[0] === "label" ? "var(--text-heading)" : "var(--text-body)" } }, t[7] || "I look for the structure first."), h("span", { className: "dsw-sub" }, t[6])); })));
}

/* ── spacing, corners, shadows, motion ── */
function Spacing() {
  var s = useState(3), i = s[0], set = s[1], steps = DATA.space.slice(0, 9), other = DATA.space.slice(9);
  return h(F, null, h(Head, { title: "Spacing" }, "Gaps do most of the grouping, so I pick from nine steps instead of guessing. Things that belong together sit closer."),
    h("div", { className: "dsw-steps", role: "group", "aria-label": "Spacing steps" }, steps.map(function (x, k) { return h("button", { key: x[0], type: "button", "aria-pressed": k === i, onClick: function () { set(k); } }, h("i", { style: { height: x[1] } }), h("span", null, parseInt(x[1]))); })),
    h("div", { className: "dsw-stage", role: "status" }, h("div", { className: "dsw-gap", style: { gap: steps[i][1] } }, h(A.NumBadge, null, "01"), h("i", { "aria-hidden": true, style: { width: steps[i][1] } }), h("span", { className: "am-title" }, "Structure First")), h("p", null, h("b", null, steps[i][0] + ", " + steps[i][1] + ". "), steps[i][2])),
    h("h5", null, "The rest of the layout"), h("dl", { className: "dsw-list" }, other.map(function (x) { return h("div", { key: x[0] }, h("dt", null, x[0], h("span", null, x[1])), h("dd", null, x[2])); })));
}
function Corners() {
  return h(F, null, h(Head, { title: "Corners and shadows" }, "Corners tell you what a thing is. A hard shadow tells you it can be pressed, or that it’s worth framing. A soft one means it’s floating."),
    h("h5", null, "Corners"), h("div", { className: "dsw-shapes" }, DATA.radius.map(function (x) { return h("figure", { key: x[0] }, h("i", { style: { borderRadius: "var(--" + x[0] + ")" } }), h("figcaption", null, h("b", null, x[0]), h("span", null, x[1]), x[2])); })),
    h("h5", null, "Shadows"), h("div", { className: "dsw-shapes" }, DATA.shadow.map(function (x) { return h("figure", { key: x[0] }, h("i", { className: /^offset/.test(x[0]) ? "" : "soft", style: { boxShadow: "var(--" + x[0] + ")", borderRadius: "var(--radius-button)" } }), h("figcaption", null, h("b", null, x[0]), h("span", null, /^offset/.test(x[0]) ? "Hard" : "Soft"), x[2])); })));
}
var MOTION = [["duration-press", "100ms", "ease-out", "A button going down when you press it."], ["duration-fast", "160ms", "ease-out", "Pointing at something, letting go, or leaving."], ["duration-base", "240ms", "ease-out", "A menu opening, or the form telling you something."], ["duration-slow", "400ms", "ease-out", "Words fading in, or a picture opening."]];
/* the same distance and time for all four, so only the feel is different */
var EASES = [["ease-out", "800ms", "ease-out", "Fast, then a soft landing. The one I use for almost everything."], ["ease-in-out", "800ms", "ease-in-out", "Slow at both ends, for something going from one place to another."], ["ease-exit", "800ms", "ease-exit", "Slow, then gone. For leaving."], ["ease-play", "800ms", "ease-play", "A little bounce. Only Ora, her ears and my drawings get this one."]];
var MANNERS = [["Nobody waits", "The first screen is just there. If you jump to a section, the words are already in it."], ["It answers you first", "A button goes down the moment you press it, with a finger or a mouse."], ["Things keep their place", "A picture opens from the spot you pressed, and goes back there after."], ["You can change your mind", "Close something while it’s still opening and it just turns around."], ["Then it stops", "Only Ora keeps moving, and you can send her away."], ["Once is enough", "The cut, the line, the knot and the covers each play once per visit. Come back in the same tab and they’re already done."], ["Less motion is a real choice", "If your device asks for less, nothing slides, grows or bounces. Colours still change, so you know it heard you."]];
var SCROLL = [["settle-from", "88%", "The size a big picture starts at. It’s full size by the time it reaches the middle of the screen."], ["rise", "12px", "How far words lift as they fade in. Just enough to notice."], ["stagger", "40ms", "The gap between one block of words and the next, so they arrive in reading order."]];
/* a small page to scroll, with the real effect in it. The number is read from the picture itself. */
var SCENES = [["assets/map-cover.webp", "Lay of the Land", 1920, 1168], ["assets/vibe-cover.webp", "How I Vibe Coded This Site", 2560, 1558], ["assets/kindex-cover-small.webp", "Kindex", 1120, 682]];
function ScrollDemo() {
  var box = R.useRef(null), s = useState([]), size = s[0], set = s[1], works = window.CSS && CSS.supports("animation-timeline:view()") && !matchMedia("(prefers-reduced-motion:reduce)").matches;
  var read = function () { if (box.current) set([].map.call(box.current.querySelectorAll(".am-settle"), function (i) { return Math.round((parseFloat(getComputedStyle(i).scale) || 1) * 100); })); };
  R.useEffect(function () { var t = setTimeout(read, 60); return function () { clearTimeout(t); }; }, []);
  return h("div", { ref: box, className: "dsw-scroll", tabIndex: 0, role: "region", "aria-label": "Scroll effect demo", onScroll: works ? function () { requestAnimationFrame(function () { requestAnimationFrame(read); }); } : undefined },
    h("p", null, works ? "Scroll in here, slowly." : "Your browser or device keeps these pictures still, so here they are at full size."),
    SCENES.map(function (x, i) { return h("figure", { key: x[0] }, h(A.Settle, { src: x[0], width: x[2], height: x[3], onLoad: read }), h("figcaption", null, h("span", null, x[1]), h("b", { "aria-hidden": true }, (size[i] || 100) + "%"))); }),
    works ? h("p", { className: "dsw-end" }, "Now go back up. You’re the one moving them.") : null);
}
/* the end of the homepage, with the real thread (pullThread in cut-the-tangle.js). go: how many times it has been played */
var calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
function Knot(p) {
  var svg = R.useRef(null);
  R.useLayoutEffect(function () { if (!window.pullThread) return; window.pullThread(svg.current, !!p.go); if (p.go) svg.current.dispatchEvent(new CustomEvent("motion", { detail: { now: false } })); }, []);
  return h("span", { className: "dsw-knot" }, "clarity.", h("svg", { ref: svg, "aria-hidden": true }, h("path")));
}
function ThreadDemo() {
  var s = useState(0), go = s[0], set = s[1];
  return h("div", { className: "dsw-thread" }, h("p", null, "Let’s build ", h(Knot, { key: go, go: go })), calm ? null : h(A.Button, { variant: "secondary", size: "sm", onClick: function () { set(go + 1); } }, "Tie the knot"));
}
/* the covers, with the real motion (liveCovers in live-covers.js) */
var COVERS = [["map-cover", "Lay of the Land", "Someone asks a vague question. Then the numbers land, so you can point at a place."], ["guidance-cover-9", "AI Readiness", "One question, and two different answers slide in."], ["vibe-cover", "How I Vibe Coded This Site", "The page gets put together, piece by piece."], ["kindex-cover", "Kindex", "The three screens rise, middle one first."]];
function CoverDemo() {
  var s = useState([0, 0]), n = s[0][0], go = s[0][1], set = s[1], box = R.useRef(null);
  R.useEffect(function () { if (go && window.liveCovers) return window.liveCovers(box.current); }, [go]);
  return h("div", { className: "dsw-covers" }, h("figure", null, h("div", { key: go, ref: box, "data-live": COVERS[n][0] }, h("img", { src: "assets/" + COVERS[n][0] + ".webp", alt: "", width: 1920, height: 1168, loading: "lazy" })), h("figcaption", { "aria-live": "polite" }, h("b", null, COVERS[n][1]), " " + COVERS[n][2])),
    h("div", { className: "dsw-picks" }, COVERS.map(function (x, i) { return h(A.Button, { key: x[0], variant: "secondary", size: "sm", onClick: function () { set([i, go + 1]); } }, x[1]); })));
}
function Races(p) {
  var s = useState({}), on = s[0], set = s[1]; var run = function (k) { set(function (o) { var n = Object.assign({}, o); n[k] = !o[k]; return n; }); };
  return h(F, null, h("ul", { className: "dsw-motion" }, p.of.map(function (m) { return h("li", { key: m[0] }, h("div", null, h("b", null, m[0]), p.times ? h("span", null, m[1]) : null, h("p", null, m[3])), h("div", { className: "dsw-track" + (on[m[0]] ? " on" : "") }, h("i", { style: { transition: "transform " + (p.times ? "var(--" + m[0] + ")" : m[1]) + " var(--" + m[2] + ")" } })), h(A.Button, { variant: "secondary", size: "sm", onClick: function () { run(m[0]); }, "aria-label": "Play " + m[0] }, "Play")); })),
    h("button", { type: "button", className: "dsw-link", onClick: function () { p.of.forEach(function (m) { run(m[0]); }); } }, "Race them all"));
}
function Motion() {
  return h(F, null, h(Head, { title: "Motion" }, "Things move to answer you or to explain something, and then they stop."),
    h("h5", null, "Scrolling"), h("p", { className: "dsw-sub", style: { maxWidth: 620, marginBottom: 16 } }, "Big pictures grow gently into place, and your scroll is what moves them. Stop and they stop. They’re never hidden, so nobody waits to see the work. Words just fade in, and dividers stay still."),
    h(ScrollDemo), h("dl", { className: "dsw-list" }, SCROLL.map(function (x) { return h("div", { key: x[0] }, h("dt", null, x[0], h("span", null, x[1])), h("dd", null, x[2])); })),
    h("h5", null, "The thread"), h("p", { className: "dsw-sub", style: { maxWidth: 620, marginBottom: 16 } }, "When I cut the tangle on the homepage, one coral line keeps going. Your scroll draws it down the side of the page. At the end it loops into a knot, rests for a moment and pulls straight under “clarity.” It’s full coral at both ends and softer beside the work, so the two never compete. It’s the only line that moves, and it never crosses words. Phones don’t have room for the long part, so they only get the knot."), h(ThreadDemo),
    h("h5", null, "The covers"), h("p", { className: "dsw-sub", style: { maxWidth: 620, marginBottom: 16 } }, "Each project cover does one small thing as you reach it, and it has to say something about the project. The finished picture is always there underneath, so nothing goes missing if it doesn’t play. " + (calm ? "Your device asks for less motion, so here they are, finished." : "Pick one to play it.")), h(CoverDemo),
    h("h5", null, "Lines you can pluck"), h("p", { className: "dsw-sub", style: { maxWidth: 620 } }, "The straight lines at the top of the homepage are strings. Pull one with your mouse and it slips off and rings. On a phone, tap one. Nothing depends on it. It’s there for people who like to poke at things."),
    h("h5", null, "How it behaves"), h("dl", { className: "dsw-list" }, MANNERS.map(function (x) { return h("div", { key: x[0] }, h("dt", null, x[0]), h("dd", null, x[1])); })),
    h("h5", null, "How long"), h(Races, { of: MOTION, times: true }),
    h("h5", null, "How it feels"), h("p", { className: "dsw-sub", style: { maxWidth: 620, marginBottom: 16 } }, "These all run at the same slow speed, so you can see the difference. On the site they’re much quicker."), h(Races, { of: EASES }));
}

/* ── every component, live ── */
var SECTIONS = [["01", "It Started With a Drawing"], ["02", "Then I Hired a Robot"], ["03", "Arguments With Myself"], ["04", "The Brand and the Cat"], ["05", "What’s Next"]].map(function (x) { return { number: x[0], label: x[1], href: "#" }; });
var LINKS = ["Work", "About", "Resume", "LinkedIn"].map(function (l) { return { label: l, href: "#" }; });
var fake = function () { return new Promise(function (ok) { setTimeout(ok, 700); }); };
/* name, group, what it's for, choices, how to draw it, wide? */
var PARTS = [
  ["Button", "Things you press", "One main button at a time. The second choice beside it stays quiet, so you never have to compare two loud things.", { Kind: ["primary", "secondary", "ghost"], Size: ["sm", "md", "lg"], State: ["ready", "disabled"] }, function (o) { return h(A.Button, { variant: o.Kind, size: o.Size, disabled: o.State === "disabled" }, o.Kind === "ghost" ? "View my resume" : o.Kind === "secondary" ? "See the work" : "Let’s Connect"); }],
  ["Link", "Things you press", "Plain links in the menu. The current page is bold and underlined, so it doesn’t rely on colour.", { State: ["normal", "current page"] }, function (o) { return h(A.Link, { active: o.State !== "normal" }, "Work"); }],
  ["Logo", "Brand", "One curl that’s also an “a”. Point at it, or tap it.", { Size: ["36", "46", "80"] }, function (o) { return h(A.Logo, { src: "assets/logo-mark.svg", earsSrc: "assets/logo-ears.svg", size: +o.Size, href: "#" }); }],
  ["AccentWord", "Brand", "The one coral word in a headline. One per page, and only at a large size.", { Style: ["italic", "upright"] }, function (o) { return h("p", { className: "dsw-big" }, "I build ", h(A.AccentWord, { upright: o.Style === "upright" }, "clarity.")); }],
  ["Tag", "Labels", "What I did, then the subject, then the year. Five at most. Every project is a case study, so that isn’t a tag.", {}, function () { return h(F, null, ["Interaction design", "Design systems", "2026"].map(function (t) { return h(A.Tag, { key: t }, t); })); }],
  ["NumBadge", "Labels", "The section number. Only for sections that run in order.", { Size: ["md", "sm"] }, function (o) { return h(F, null, ["01", "02", "03"].map(function (t) { return h(A.NumBadge, { key: t, size: o.Size }, t); })); }],
  ["MetaField", "Labels", "One fact about a project: a small label over its value.", {}, function () { return h("div", { className: "dsw-three" }, [["role", "Designer"], ["team", "Me, Claude Code, Ora"], ["timeline", "Ongoing. She’s still on it."]].map(function (x) { return h(A.MetaField, { key: x[0], label: x[0], value: x[1] }); })); }, 1],
  ["SectionHeading", "Words", "A number and a title, so you always know which chapter you’re in.", {}, function () { return h(A.SectionHeading, { number: "03", as: "h5" }, "Arguments With Myself"); }],
  ["LetteredRow", "Words", "Findings, marked A, B and C, because numbers already mean sections.", {}, function () { return h("div", null, h(A.LetteredRow, { letter: "A", title: "Portraits don’t shrink" }, "At the size of a browser tab, my hair was a scribble."), h(A.LetteredRow, { letter: "B", title: "One line can do two jobs" }, "A curl can also be the letter “a”.")); }, 1],
  ["Quote", "Words", "Someone else’s words. A coral line shows where they start and stop.", {}, function () { return h(A.Quote, { name: "Ora", role: "Cat" }, "I’m not in any of the first designs. I noticed."); }, 1],
  ["Reveal", "Words", "Words fade in with a tiny lift as you reach them, once, and never hide again.", {}, function (o, k) { return h(A.Reveal, { key: k }, h("p", { className: "dsw-big" }, "Hello again.")); }, 0, "Play it again"],
  ["Settle", "Cards and pictures", "A big picture that grows into place as you scroll. For pictures you look at, never for things you drag or play with.", {}, function () { return h(ScrollDemo); }],
  ["ProjectCard", "Cards and pictures", "The way into a case study. The homepage is laid out like a front page: one big story, then two side by side, then another big one flipped.", { Layout: ["big", "big, flipped", "one of a pair"] }, function (o) { var pair = o.Layout === "one of a pair"; return h("div", { style: pair ? { maxWidth: 520 } : null }, h(A.ProjectCard, { title: "Lay of the Land", accent: pair ? undefined : "Land", line: "An AI map assistant that lets you point at a place instead of describing it.", href: "#", image: "assets/map-cover.webp", tags: ["Interaction design", "Maps", "2026"], size: pair ? "pair" : "lead", flip: o.Layout === "big, flipped" })); }, 1],
  ["StageCard", "Cards and pictures", "One moment in a journey. It has no shadow, because you read it and don’t press it.", {}, function () { return h(A.StageCard, { stage: "Before", title: "Too many choices", image: "assets/ds/wanda.webp", imageAlt: "Drawing of Wanda, who has a straight bob and a navy blazer" }, "Wanda has a full schedule and no idea who to talk to."); }, 1],
  ["FramedPhoto", "Cards and pictures", "Every photo gets a navy outline and a coral shadow, like it’s been stuck on the page.", {}, function () { return h(A.FramedPhoto, { src: "assets/case-ora.webp", alt: "Ora, a fluffy brown and white cat, slouched on a navy sofa", width: 240, height: 300 }); }],
  ["DeviceShot", "Cards and pictures", "A phone screen with a caption. It keeps the product’s own colours.", {}, function () { return h(A.DeviceShot, { src: "assets/kindex-screens/map.webp", alt: "A Kindex screen with a map of an event and its booths" }, "Kindex helps you find your way around"); }],
  ["Lightbox", "Cards and pictures", "Makes a picture bigger. It opens from what you pressed. Escape or a tap sends it back there. Navy behind it, never black, with a yellow button to close.", {}, function () { return h(LightboxDemo); }],
  ["CloserLook", "Cards and pictures", "For pictures with small details. A magnifying glass follows your mouse, and Expand opens the whole thing. Expand sits above the picture, never on it. Only use it when the picture is sharp enough to be worth a closer look.", {}, function () { return h(A.CloserLook, { src: "assets/map-case/line.webp", width: 1800, height: 1113, label: "Lay of the Land", alt: "The Lay of the Land demo. A coral line joins a name in the chat to its place on the map" }); }, 1],
  ["GrainPanel", "Panels", "A quiet panel with paper grain, for a prompt or a workshop note.", {}, function () { return h(A.GrainPanel, { label: "What I asked for" }, h("p", null, "I want a cat to follow you around, based on Ora.")); }, 1],
  ["NavyPanel", "Panels", "The dark, lit ground behind one lead picture. It’s the only place a gradient is allowed.", {}, function () { return h(A.NavyPanel, null, h("p", { className: "dsw-onnavy" }, "One question, one answer")); }, 1],
  ["Navbar", "Finding your way", "The same on every page: logo, four links and one button.", { Screen: ["computer", "phone"] }, function (o) { return h(A.Navbar, { key: o.Screen, logoSrc: "assets/logo-mark.svg", logoEarsSrc: "assets/logo-ears.svg", links: LINKS, current: "Work", compact: o.Screen === "phone" }, h(A.Button, { href: "#" }, "Let’s Connect →")); }, 1],
  ["Breadcrumb", "Finding your way", "Where this page lives, and the way back.", {}, function () { return h(A.Breadcrumb, { items: [{ label: "Work", href: "#" }, { label: "How I Vibe Coded This Site" }] }); }],
  ["ReadingBar", "Finding your way", "Names your section, shows how much is left, and opens a menu to jump. It’s the bar at the top of this page.", { Progress: ["start", "halfway", "nearly done"] }, function (o) { var i = ["start", "halfway", "nearly done"].indexOf(o.Progress); return h(A.ReadingBar, { sections: SECTIONS, active: [0, 2, 4][i], progress: [0.06, 0.5, 0.92][i] }); }, 1],
  ["ContentsIndex", "Finding your way", "Every chapter in one list, for long pages.", {}, function () { return h(A.ContentsIndex, { sections: SECTIONS }); }, 1],
  ["ContactForm", "Forms and the footer", "Three questions, all visible at once. Press Send with it empty to see how errors work. This is a demo, so nothing gets sent.", {}, function () { return h(A.ContactForm, { onSend: fake, sentHeading: "h3" }); }, 1],
  ["Footer", "Forms and the footer", "How every page ends: an invitation and a way to reach me. This is a demo, so nothing gets sent.", {}, function () { return h(A.Footer, { onSend: fake }); }, 1],
  ["ResumeSheet", "The resume", "My resume as a sheet of paper. It has the biggest shadow in the system, and it’s used once.", {}, function () { return h(A.ResumeSheet, { logoSrc: "assets/logo-mark.svg", name: "Ora", role: "Senior cat, available for naps" }, h(A.ResumeEntry, { role: "Quality tester", org: "This website", dates: "2026 to now", points: ["Found that most things can be knocked off a desk.", "Sat on every button at least once."] })); }, 1],
  ["ResumeEntry", "The resume", "One job: role, place, dates and what I did there.", {}, function () { return h(A.ResumeEntry, { role: "Creative director", org: "The sofa", dates: "Mornings", points: ["Set the direction by lying on it."] }); }, 1],
];
function LightboxDemo() { var s = useState(false); return h(F, null, h(A.Button, { variant: "secondary", onClick: function () { s[1](true); } }, "Open the picture"), h(A.Lightbox, { open: s[0], onClose: function () { s[1](false); }, src: "assets/case-ora.webp", width: 1120, height: 1400, alt: "Ora, a fluffy brown and white cat, slouched on a navy sofa", label: "Ora, larger" })); }
/* the usual version first, then every other one */
function versions(d) { var keys = Object.keys(d[3]), usual = {}, out = []; keys.forEach(function (k) { usual[k] = d[3][k][k === "Size" && d[3][k].length === 3 ? 1 : 0]; }); if (!keys.length) return [["", {}]]; keys.forEach(function (k, n) { d[3][k].forEach(function (v) { if (n && v === usual[k]) return; var o = Object.assign({}, usual); o[k] = v; out.push([k === "Size" ? ({ sm: "small", md: "medium", lg: "large" }[v] || v + " pixels") : v, o]); }); }); return out; }
function Part(p) {
  var d = p.d, a = useState(0), list = versions(d);
  return h("article", { className: "dsw-part" }, h("h6", null, d[0]), h("p", null, d[2]),
    h("div", { className: "dsw-stage" + (d[5] ? " wide" : ""), onClickCapture: function (e) { var l = e.target.closest("a"); if (l) e.preventDefault(); } }, list.map(function (v, i) { return h("div", { key: i, className: "dsw-version" }, h("div", { className: "dsw-show" }, d[4](v[1], a[0])), v[0] ? h("span", { className: "dsw-sub" }, v[0]) : null); })),
    d[6] ? h("button", { type: "button", className: "dsw-link", onClick: function () { a[1](a[0] + 1); } }, d[6]) : null);
}
function Parts() {
  var q = useState(""), f = q[0].trim().toLowerCase(), list = PARTS.filter(function (x) { return !f || (x[0] + " " + x[1] + " " + x[2]).toLowerCase().indexOf(f) >= 0; }), groups = [], box = R.useRef(null); list.forEach(function (x) { if (groups.indexOf(x[1]) < 0) groups.push(x[1]); });
  return h("div", { ref: box }, h(Head, { title: "Components" }, "A component is a part I reuse. When Claude builds a page, it takes these off the shelf instead of inventing a new button. Here are all " + PARTS.length + ", in every version. They’re the working ones, so go ahead and press them."),
    h("div", { className: "dsw-tools one" }, h("label", null, "Find a component", h("input", { type: "search", value: q[0], placeholder: "Try “press” or “picture”", onChange: function (e) { q[1](e.target.value); } }))),
    h("p", { className: "dsw-sr", role: "status" }, f ? list.length + " found" : ""),
    f ? null : h("div", { className: "dsw-chips", role: "group", "aria-label": "Jump to" }, groups.map(function (g, i) { return h("button", { key: g, type: "button", onClick: function () { var el = box.current.querySelectorAll("h5")[i], b = el.closest(".dsw-body"); b.scrollTop += el.getBoundingClientRect().top - b.getBoundingClientRect().top - 16; el.focus({ preventScroll: true }); } }, g); })),
    list.length ? groups.map(function (g) { return h("section", { key: g }, h("h5", { tabIndex: -1 }, g), list.filter(function (x) { return x[1] === g; }).map(function (x) { return h(Part, { key: x[0], d: x }); })); }) : h("p", null, "Nothing by that name. Try “card”, “menu” or “label”."));
}

/* ── drawings and words ── */
var ART = [["aisha-cutting", "Me, cutting through it"], ["aisha-finding-the-break", "Finding the break"], ["aisha-with-robot", "Me and the robot"], ["aisha-fixing", "Fixing what’s behind the screen"], ["aisha-tin-can-phone", "Tin can phone"], ["wanda", "Wanda, from Kindex"], ["scene-roads", "Roads"], ["scene-solar", "Solar farms"], ["scene-emissions", "Emissions"], ["scene-rules", "Rules"], ["ora-walk", "Ora, busy"], ["ora-sit", "Ora, watching"], ["ora-nap", "Ora, off duty"], ["ora-mail", "Ora, delivering"]];
function Drawings() { return h(F, null, h(Head, { title: "Drawings" }, "All drawn in code. Navy ink, one coral thing and a bit of butter. Everyone shares the same face, arms bend once, and nobody gets tired eyes."), h("div", { className: "dsw-art" }, ART.map(function (a) { return h("figure", { key: a[0] }, h("img", { src: "assets/ds/" + a[0] + ".webp", alt: "", loading: "lazy" }), h("figcaption", null, a[1])); }))); }
var SAY = [["Leveraging synergies to unlock value", "I build clarity.", "Say what it does."], ["Oops! Something went wrong", "Enter a full email address, like name@example.com", "An error should tell you how to fix it."], ["Submit", "Send message", "A button says what will happen."], ["Our team delivered an innovative solution", "I designed it.", "I say “I”. Unless Ora helped."], ["GIS-enabled", "Mapping software (GIS)", "Explain the term the first time."]];
function Words() { var s = useState({}), on = s[0]; return h(F, null, h(Head, { title: "Words" }, "The writing is part of the system too. Plain, warm, a bit dry. Press a line to see how I’d say it."), h("div", { className: "dsw-say" }, SAY.map(function (x, i) { return h("button", { key: i, type: "button", "aria-pressed": !!on[i], onClick: function () { var n = Object.assign({}, on); n[i] = !n[i]; s[1](n); } }, h("span", null, on[i] ? "How I’d say it" : "Before"), h("b", null, on[i] ? x[1] : x[0]), h("small", null, on[i] ? x[2] : "Press to fix it")); }))); }

/* id, name, short name, count, little picture, page */
var sw = function (c) { return h("i", { style: { background: "var(--" + c + ")" } }); };
var NAV = [["start", "Start here", "", "", null, Start],
  ["colours", "Colours", "", DATA.color.length + " names", function () { return h(F, null, sw("navy-900"), sw("coral-500"), sw("butter-100")); }, Colours],
  ["type", "Type", "", "2 fonts", function () { return h("span", { className: "dsw-aa" }, "A", h("em", null, "a")); }, Type],
  ["spacing", "Spacing", "", "9 steps", function () { return h("span", { className: "dsw-bars" }, [8, 16, 24, 40].map(function (n) { return h("i", { key: n, style: { height: n } }); })); }, Spacing],
  ["corners", "Corners and shadows", "", DATA.radius.length + " and " + DATA.shadow.length, function () { return h("i", { style: { borderRadius: "var(--radius-button)", boxShadow: "var(--offset-coral)", background: "var(--white)" } }); }, Corners],
  ["motion", "Motion", "", "Scroll, speed and 4 curves", function () { return h("svg", { viewBox: "0 0 60 40", width: 60 }, h("path", { d: "M4 36C10 4 20 4 56 4", fill: "none", stroke: "var(--coral-500)", strokeWidth: 4, strokeLinecap: "round" })); }, Motion],
  ["parts", "Components", "", PARTS.length + " parts", function () { return h("span", { className: "am-button am-button-primary am-button-sm" }, "Press"); }, Parts],
  ["drawings", "Drawings", "", ART.length + " of them", function () { return h("img", { src: "assets/ds/ora-sit.webp", alt: "" }); }, Drawings],
  ["words", "Words", "", "The voice", function () { return h("span", { className: "dsw-aa" }, "“ ”"); }, Words]];

function Window() {
  var a = useState("start"), at = a[0], e = useState(false), big = e[0], setBig = e[1], root = R.useRef(null), body = R.useRef(null), moved = R.useRef(false), spot = R.useRef(null), win = R.useRef(null);
  /* full screen grows from where the window sits on the page; pressing again halfway turns it around */
  var toggle = function () { if (big) return win.current.toggle(); spot.current = root.current.getBoundingClientRect(); setBig(true); };
  var go = function (id) { moved.current = true; a[1](id); }, page = NAV.find(function (x) { return x[0] === at; });
  R.useEffect(function () { if (!moved.current) return; body.current.scrollTop = 0; var t = body.current.querySelector("h4"); if (t) t.focus({ preventScroll: true }); }, [at]);
  R.useEffect(function () { var el = root.current; if (!big) return; var key = function (ev) { if (document.querySelector(".am-lightbox")) return; if (ev.key === "Escape" && !ev.defaultPrevented) win.current.close(); if (ev.key === "Tab") { var f = [].filter.call(el.querySelectorAll("button:not(:disabled),a[href],input,select,textarea,[tabindex='0']"), function (x) { return x.offsetParent; }), a = document.activeElement, end = ev.shiftKey ? f[0] : f[f.length - 1]; if (a === end || !el.contains(a)) { ev.preventDefault(); (ev.shiftKey ? f[f.length - 1] : f[0]).focus(); } } }; el.setAttribute("popover", "manual"); if (el.showPopover) el.showPopover(); win.current = window.grow(el, spot.current, { solid: true, closed: function () { setBig(false); } }); document.documentElement.style.overflow = "hidden"; document.addEventListener("keydown", key); return function () { win.current.end(); document.removeEventListener("keydown", key); document.documentElement.style.overflow = ""; if (el.hidePopover) try { el.hidePopover(); } catch (x) {} el.removeAttribute("popover"); }; }, [big]);
  return h("section", { ref: root, className: "dsw" + (big ? " big" : ""), "aria-label": "My design system, a window you can explore" },
    h("div", { className: "dsw-bar" }, h("span", { className: "dsw-dots", "aria-hidden": true }, h("i"), h("i"), h("i")), h("b", null, "Aisha’s design system"), h("button", { type: "button", "aria-pressed": big, onClick: toggle }, big ? "Make it small" : "Full screen")),
    h("div", { className: "dsw-main" },
      h("nav", { "aria-label": "Design system" }, h("label", { className: "dsw-jump" }, h("span", null, "Go to"), h("select", { value: at, onChange: function (ev) { go(ev.target.value); } }, NAV.map(function (x) { return h("option", { key: x[0], value: x[0] }, x[1]); }))), h("ul", null, NAV.map(function (x) { return h("li", { key: x[0] }, h("button", { type: "button", "aria-current": at === x[0] ? "true" : undefined, onClick: function () { go(x[0]); } }, x[1])); }))),
      h("div", { className: "dsw-body", ref: body, tabIndex: 0, role: "region", "aria-label": page[1] }, h(page[5], { key: at, go: go }))));
}
window.DesignWindow = Window;
})();
