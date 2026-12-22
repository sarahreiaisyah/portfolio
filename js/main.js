document.documentElement.classList.add("js");
var $=function(s){return document.querySelector(s)};
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;

/* render */
$("#track").innerHTML=projects.map(function(p){
  var tag=p.h?"a":"article",attrs=p.h?' href="'+p.h+'" target="_blank" rel="noopener"':"";
  var label=p.cta?p.cta:p.h?(p.h.indexOf("github.com")>-1?"View on GitHub ↗":"Open project ↗"):"";
  var img=p.img?'<img src="'+p.img+'" alt="'+p.t+' screenshot" loading="lazy" onerror="this.remove()">':"";
  return "<"+tag+attrs+' class="card"><div class="thumb" style="--g:'+p.g+'">'+img+'<span class="tt">'+p.t+'</span></div><div class="cap2"><p>'+p.d+'</p><div class="tags">'+p.tags.map(function(x){return "<span>"+x+"</span>"}).join("")+"</div>"+(label?'<span class="go">'+label+"</span>":"")+"</div></"+tag+">";
}).join("");
$("#tot").textContent=projects.length;
$("#xp").innerHTML=xp.map(function(x){var cur=x[0].indexOf("Present")>-1,ic=cur?'<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>':'<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8zM14 3v5h5"/>';return '<details><summary><svg viewBox="0 0 24 24" aria-hidden="true">'+ic+'</svg><b>'+x[1]+'</b><span class="msg">'+x[2]+'</span><time>'+x[0]+'</time></summary><ul>'+x[3].map(function(b){return "<li>"+b+"</li>"}).join("")+"</ul></details>"}).join("");
$("#svc").innerHTML=svc.map(function(s){return '<div class="svc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+s[2]+'"/></svg><h3>'+s[0]+"</h3><p>"+s[1]+"</p></div>"}).join("");
$("#sk").innerHTML=skills.map(function(s){return '<span class="pill">'+s+"</span>"}).join("");

/* hero neural net */
(function(){
  var L=[4,6,6,3],W=600,H=515,svg=$("#net"),nodes=[],out="";
  L.forEach(function(n,i){var col=[];for(var j=0;j<n;j++)col.push([90+i*140,H/2+(j-(n-1)/2)*62]);nodes.push(col)});
  for(var i=0;i<L.length-1;i++)nodes[i].forEach(function(a){nodes[i+1].forEach(function(b){out+='<line class="ln" x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'"/>'})});
  var k=0;nodes.forEach(function(c){c.forEach(function(p){out+='<circle class="nd" cx="'+p[0]+'" cy="'+p[1]+'" r="7" style="animation-delay:'+((k++*0.23)%2.4).toFixed(2)+'s"/>'})});
  svg.innerHTML=out;
})();

/* preloader words */
(function(){
  var ws=["Hello","Halo","Bonjour","こんにちは","Ciao","Hola","Hello"],i=0,el=$("#w");
  setTimeout(function(){var t=setInterval(function(){i++;if(i>=ws.length){clearInterval(t);return}el.textContent=ws[i]},170)},600);
})();

/* nav */
var nav=$("#nav"),links=$("#links"),burger=$("#burger"),scr=$("#scr");
var navA=[].slice.call(document.querySelectorAll(".links a")),secs=navA.map(function(a){return $(a.getAttribute("href"))});
function onScroll(){
  nav.classList.toggle("solid",scrollY>10);scr.classList.toggle("hide",scrollY>10);
  var cur=0;secs.forEach(function(s,i){if(scrollY>=s.offsetTop-260)cur=i});
  navA.forEach(function(a,i){a.classList.toggle("on",i===cur)});
}
addEventListener("scroll",onScroll,{passive:true});onScroll();
function menu(open){links.classList.toggle("open",open);burger.setAttribute("aria-expanded",open);burger.textContent=open?"✕":"☰";document.body.style.overflow=open?"hidden":""}
burger.onclick=function(){menu(!links.classList.contains("open"))};
navA.forEach(function(a){a.addEventListener("click",function(){menu(false)})});

/* carousel */
var tr=$("#track");
function step(){var c=tr.querySelector(".card");return c.getBoundingClientRect().width+16}
$("#prev").onclick=function(){tr.scrollBy({left:-step(),behavior:"smooth"})};
$("#next").onclick=function(){tr.scrollBy({left:step(),behavior:"smooth"})};
tr.addEventListener("scroll",function(){$("#cur").textContent=Math.min(projects.length,Math.round(tr.scrollLeft/step())+1)},{passive:true});

/* card tilt (pointer only) */
if(!reduce&&matchMedia("(hover:hover)").matches){
  [].forEach.call(document.querySelectorAll(".card"),function(c){
    c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(900px) rotateY("+(x*8).toFixed(2)+"deg) rotateX("+(-y*8).toFixed(2)+"deg) scale(.98)"});
    c.addEventListener("pointerleave",function(){c.style.transform=""});
  });
}

/* reveal on scroll */
var rv=[].slice.call(document.querySelectorAll(".rv"));
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(el){io.observe(el)})}else{rv.forEach(function(el){el.classList.add("in")})}

/* typing line */
(function(){var r=["computer vision models","data pipelines","deepfake detectors","insights from messy data","things people can actually use"],i=0,j=0,del=false,el=$("#ty");if(reduce){el.textContent=r[0];return}(function t(){var w=r[i],d=del?35:75;j+=del?-1:1;el.textContent=w.slice(0,j);if(!del&&j===w.length){del=true;d=1400}else if(del&&j===0){del=false;i=(i+1)%r.length;d=300}setTimeout(t,d)})()})();
/* marquee + spotlight */
$("#mq").innerHTML=skills.concat(skills).map(function(s){return "<span>"+s+"</span>"}).join("");
if(matchMedia("(hover:hover)").matches&&!reduce){addEventListener("pointermove",function(e){var s=$("#spot").style;s.setProperty("--x",e.clientX+"px");s.setProperty("--y",e.clientY+"px")},{passive:true})}else{$("#spot").style.display="none"}
/* clock */
function tick(){try{$("#clock").textContent=new Date().toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit",timeZone:"Asia/Jakarta"})}catch(e){}}
tick();setInterval(tick,30000);
