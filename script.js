document.documentElement.classList.add("js");
var WHATSAPP="910000000000"; // shop's WhatsApp number: country code + number, digits only
var $=function(i){return document.getElementById(i)};

// scroll reveals
var io=window.IntersectionObserver&&new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.18});
document.querySelectorAll(".rv,.fl,.fr").forEach(function(el){io?io.observe(el):el.classList.add("in")});

// background parallax + darkening veil
var bg=$("bg"),veil=$("veil"),hd=$("hd"),tk=false,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
function tick(){
  var y=scrollY,h=innerHeight,p=Math.min(1,y/(h*1.1));
  if(!rm)bg.style.transform="translate3d(0,"+(-y*.1)+"px,0) scale("+(1.04+p*.08)+")";
  veil.style.setProperty("--v",(.35+p*.65).toFixed(3));
  veil.style.setProperty("--v2",p.toFixed(3));
  hd.classList.toggle("sc",y>10);tk=false;
}
addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(tick)}},{passive:true});tick();

function wa(t){return "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t)}
function say(id,text,url,label){var m=$(id);m.textContent=text;if(url){var a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";a.textContent=label;m.appendChild(a)}}

// booking
$("f").addEventListener("submit",function(e){
  e.preventDefault();
  var v=$("dt").value,d=new Date(v);
  var when=isNaN(d)?v:d.toLocaleString([],{weekday:"short",day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
  var u=wa("Hi BROCODE, I’d like to pre-book a "+$("sv").value+" on "+when+". Name: "+$("nm").value.trim()+".");
  say("msg","Opening WhatsApp. If nothing happens, ",u,"tap here to continue.");
  window.open(u,"_blank","noopener");
});

// intro: big scissors snip, then settle into the B
(function(){
 var m=$("mark"),dim=$("dim");
 function done(){m.classList.add("ready");dim.style.opacity=0}
 if(rm||!m.animate||scrollY>40){done();return}
 var ox=+m.dataset.ox,oy=+m.dataset.oy,sc=m.querySelector(".sc"),Lb=m.querySelector(".mL"),B=m.querySelector(".mB"),r=m.getBoundingClientRect();
 var dx=innerWidth/2-(r.left+r.width*ox),dy=innerHeight/2-(r.top+r.height*oy);
 var k=Math.min(innerHeight*.6/r.height,innerWidth*.78/r.width,5.5),D=3400;
 sc.style.transformOrigin=ox*100+"% "+oy*100+"%";
 function T(s,a){return "translate("+dx+"px,"+dy+"px) scale("+s+") rotate("+a+"deg)"}
 sc.animate([{opacity:0,transform:T(k*.75,-14),offset:0,easing:"cubic-bezier(.2,.8,.2,1)"},{opacity:1,transform:T(k,0),offset:.16},{opacity:1,transform:T(k,0),offset:.5,easing:"cubic-bezier(.7,0,.15,1)"},{opacity:1,transform:"none",offset:1}],{duration:D,fill:"both"});
 var rt=function(a,op,off){return {opacity:op,transform:"rotate("+a+"deg)",offset:off}};
 Lb.animate([rt(0,1,0),rt(0,1,.16),rt(-9,1,.24),rt(2,1,.32),rt(-9,1,.4),rt(0,1,.48),rt(0,1,.62),rt(0,0,.95),rt(0,0,1)],{duration:D,fill:"both",easing:"ease-in-out"});
 B.animate([{opacity:0,transform:"scale(.88)",offset:0},{opacity:0,transform:"scale(.88)",offset:.55},{opacity:1,transform:"none",offset:1}],{duration:D,fill:"both",easing:"ease-out"}).onfinish=function(){m.classList.add("ready")};
 dim.animate([{opacity:.72,offset:0},{opacity:.72,offset:.5},{opacity:0,offset:1}],{duration:D,fill:"both"});
})();

// light that follows the pointer
if(matchMedia("(hover:hover)").matches){var sp=$("spot"),pm=false,mx=0,my=0;
 addEventListener("pointermove",function(e){mx=e.clientX;my=e.clientY;if(!pm){pm=true;requestAnimationFrame(function(){sp.style.setProperty("--mx",mx+"px");sp.style.setProperty("--my",my+"px");pm=false})}},{passive:true})}

// live effects drawn over the photos: falling hair, clippings, steam, dust
var FX=[],lastT=0;
function rnd(a,b){return a+Math.random()*(b-a)}
document.querySelectorAll("canvas.fx").forEach(function(c){
 var a=(c.dataset.area||"0,0,1,1").split(",").map(Number),o={c:c,g:c.getContext("2d"),t:c.dataset.fx,a:a,rate:+c.dataset.rate||0,p:[],acc:0,on:c.id==="gd",w:0,h:0};
 c._o=o;FX.push(o)});
function fit(o){var r=o.c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!r.width)return;o.w=r.width;o.h=r.height;o.c.width=r.width*d;o.c.height=r.height*d;o.g.setTransform(d,0,0,d,0,0)}
var DEF={hair:7,clip:16,steam:5,dust:6};
function spawn(o){
 var a=o.a,t=o.t,p={x:rnd(a[0],a[2])*o.w,y:rnd(a[1],a[3])*o.h,age:0,ph:rnd(0,6.28)};
 if(t==="hair"){p.vy=rnd(18,40);p.vx=rnd(-14,10);p.L=rnd(9,17);p.r=rnd(-1.2,1.2);p.vr=rnd(-1.5,1.5);p.life=rnd(2.6,4);p.col=["#1f130d","#4a2f1f","#7a5439","#c9b49a"][Math.floor(rnd(0,4))];p.c=rnd(-5,5)}
 else if(t==="clip"){p.vy=rnd(5,30);p.vx=rnd(-18,12);p.s=rnd(.7,1.6);p.life=rnd(1.4,2.4);p.col=Math.random()<.7?"#20150f":"#6b4a33"}
 else if(t==="steam"){p.vy=-rnd(20,42);p.vx=rnd(-8,10);p.s=rnd(26,46);p.life=rnd(3.4,5.2)}
 else{p.vy=rnd(-8,6);p.vx=rnd(-6,8);p.s=rnd(.7,2);p.life=rnd(5,9)}
 o.p.push(p)}
function draw(o,dt){
 var g=o.g,t=o.t;g.clearRect(0,0,o.w,o.h);
 o.acc+=dt*(o.rate||DEF[t]);while(o.acc>=1&&o.p.length<90){o.acc--;spawn(o)}o.acc=Math.min(o.acc,2);
 o.p=o.p.filter(function(p){
  p.age+=dt;var k=p.age/p.life;if(k>=1)return false;
  p.x+=(p.vx+Math.sin(p.age*2+p.ph)*(t==="hair"?14:t==="steam"?9:4))*dt;
  if(t==="hair"){p.vy+=14*dt;p.y+=p.vy*dt;p.r+=p.vr*dt}else if(t==="clip"){p.vy+=120*dt;p.y+=p.vy*dt}else p.y+=p.vy*dt;
  var f=k<.12?k/.12:k>.7?(1-k)/.3:1;
  if(t==="hair"){g.save();g.translate(p.x,p.y);g.rotate(p.r);g.globalAlpha=.9*f;g.strokeStyle=p.col;g.lineWidth=1.2;g.lineCap="round";g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(p.L*.5,p.c,p.L,0);g.stroke();g.restore()}
  else if(t==="clip"){g.globalAlpha=.9*f;g.fillStyle=p.col;g.beginPath();g.arc(p.x,p.y,p.s,0,6.3);g.fill()}
  else if(t==="steam"){var s=p.s*(1+k*2.2),gr=g.createRadialGradient(p.x,p.y,0,p.x,p.y,s);gr.addColorStop(0,"rgba(255,255,255,"+(.2*f)+")");gr.addColorStop(1,"rgba(255,255,255,0)");g.globalAlpha=1;g.fillStyle=gr;g.beginPath();g.arc(p.x,p.y,s,0,6.3);g.fill()}
  else{g.globalAlpha=f*(.35+.35*Math.sin(p.age*3+p.ph));g.fillStyle="#ffd9a0";g.beginPath();g.arc(p.x,p.y,p.s,0,6.3);g.fill()}
  return true});
 g.globalAlpha=1}
if(!rm&&FX.length){
 var vo=new IntersectionObserver(function(es){es.forEach(function(e){var o=e.target._o;o.on=e.isIntersecting;if(o.on)fit(o)})},{rootMargin:"60px"});
 FX.forEach(function(o){if(o.c.id==="gd")fit(o);else vo.observe(o.c)});
 addEventListener("resize",function(){FX.forEach(function(o){if(o.on)fit(o)})});
 requestAnimationFrame(function loop(n){var dt=Math.min(.05,(n-lastT)/1000||0);lastT=n;FX.forEach(function(o){if(o.on&&o.w)draw(o,dt)});requestAnimationFrame(loop)});
}

// header only shows while scrolling up
var lastY=scrollY;
addEventListener("scroll",function(){var y=scrollY;if(y<80)hd.classList.remove("up");else if(y<lastY-3)hd.classList.add("up");else if(y>lastY+3)hd.classList.remove("up");lastY=y},{passive:true});
// service photos fly in from the opposite side and settle
(function(){
 var pics=document.querySelectorAll(".sv-l,.sv-r");
 if(!window.IntersectionObserver){pics.forEach(function(p){p.classList.add("in")});return}
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelector(".sv-l,.sv-r").classList.add("in");o.unobserve(e.target)}})},{threshold:.3});
 pics.forEach(function(p){o.observe(p.parentNode)});
})();
// headings type themselves out
(function(){
 var hs=document.querySelectorAll("section h2");
 hs.forEach(function(h){h.setAttribute("aria-label",h.textContent)});
 if(rm||!window.IntersectionObserver)return;
 function type(h){var s=h.dataset.full,i=0;h.classList.add("typing");(function step(){h.textContent=s.slice(0,++i);if(i<s.length)setTimeout(step,75);else setTimeout(function(){h.classList.remove("typing")},1200)})()}
 var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){o.unobserve(e.target);type(e.target)}})},{threshold:.9});
 hs.forEach(function(h){h.dataset.full=h.textContent;h.style.minHeight=h.offsetHeight+"px";h.textContent="";o.observe(h)});
})();
