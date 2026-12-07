var C={email:"bhaveshthadhani7@gmail.com",resume:"#resume",
tag:"Developer building [your area]. Contributing to [your org or ecosystem].",
links:[["X","https://x.com/bhaveshbuildz","M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z","2K"],["LinkedIn","https://www.linkedin.com/in/bhavesh-thadhani-/","M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z","3K"],["GitHub","https://github.com/BhaveshThadhani07","M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",""],["Instagram","https://www.instagram.com/bhaveshthadhani7/","<rect x='3' y='3' width='18' height='18' rx='5'/><circle cx='12' cy='12' r='4'/><circle cx='17.5' cy='6.5' r='.8' fill='currentColor' stroke='none'/>",""],["Substack","https://substack.com/@bhaveshthadhani","M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z",""]],
oss:[["org/project","Fix pagination bug in list view","merged","Dec 2026"],["org/project","Improve setup docs for new contributors","in review","Dec 2026"],["org/project","Reproduce and triage a reported crash","open","Nov 2026"]],
vid:["How I fixed a bug in [project]","Architecture of [my project]"]};
var $=function(i){return document.getElementById(i)};
function sv(d){return d.charAt(0)==="<"?'<svg class="i s" viewBox="0 0 24 24">'+d+'</svg>':'<svg class="i" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'}
var EM=["Email","mailto:"+C.email,'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',""];
function hl(l){var m=l[1].indexOf("mailto:")===0;return '<a href="'+l[1]+'"'+(m?'':' target="_blank" rel="noopener"')+' aria-label="'+l[0]+(l[3]?', '+l[3]+' followers':'')+'">'+sv(l[2])+(l[3]?'<span>'+l[3]+'</span>':'')+'</a>'}
function ic(l){var m=l[1].indexOf("mailto:")===0;return '<a href="'+l[1]+'"'+(m?'':' target="_blank" rel="noopener"')+' aria-label="'+l[0]+'" title="'+l[0]+'">'+sv(l[2])+'</a>'}
$("sl").innerHTML=C.links.concat([EM]).map(hl).join("");$("so2").innerHTML=C.links.concat([EM]).map(ic).join("");
$("tag").textContent=C.tag;
var toolGroups=[
{name:"Development",items:[["HTML5","html5"],["CSS3","css3"],["JavaScript","javascript"],["TypeScript","typescript"],["React","react"],["Next.js","nextdotjs"],["Node.js","nodedotjs"],["Express","express"],["PHP","php"],["Python","python"],["Java","openjdk"],["C","c"],["C++","cplusplus"],["Django","django"],["Swift","swift"],["Tailwind CSS","tailwindcss"],["Bootstrap","bootstrap"],["Sass","sass"]]},
{name:"Data",items:[["MySQL","mysql"],["MongoDB","mongodb"]]},
{name:"Cloud & Tools",items:[["Git","git"],["AWS","amazonaws"],["Postman","postman"]]},
{name:"Design",items:[["Figma","figma"],["Adobe Photoshop","adobephotoshop"],["CorelDRAW","coreldraw"],["Canva","canva"],["Blender","blender"]]}
];
$("tool-groups").innerHTML=toolGroups.map(function(group){return '<div class="tool-group"><h3>'+group.name+'</h3><div class="tool-grid">'+group.items.map(function(tool){return '<span class="tool-card" role="img" aria-label="'+tool[0]+'" title="'+tool[0]+'" data-name="'+tool[0]+'"><span class="tool-icon" data-fallback="'+tool[0].slice(0,2).toUpperCase()+'"><img src="https://cdn.simpleicons.org/'+tool[1]+'" alt="" loading="lazy" onerror="this.parentNode.classList.add(\'no-icon\');this.hidden=true"></span></span>'}).join("")+'</div></div>'}).join("");
$("rs").href=C.resume;$("rs2").href=C.resume;
if($("oss"))$("oss").innerHTML=C.oss.map(function(o){return '<a class="row" href="#open-source"><div><h3>'+o[0]+'<span class="bg'+(o[2]==="merged"?" ok":"")+'"><i></i>'+o[2]+'</span></h3><p>'+o[1]+'</p></div><div class="d">'+o[3]+'</div></a>'}).join("");
function projectCard(p){return '<a class="project-card" href="project-detail.html?slug='+p.slug+'"><div class="project-image"><img src="'+p.image+'" alt="'+p.title+' project preview" loading="lazy"></div><div class="project-card-content"><div class="project-heading"><h3>'+p.title+'</h3><span class="project-labels"><span class="project-domain">'+p.domain+'</span><span class="project-year">'+(p.year||"Year")+'</span></span></div><p>'+p.summary+'</p><div class="project-tech-icons">'+p.technologies.map(function(t){return '<img src="https://cdn.simpleicons.org/'+t.icon+'" alt="" title="'+t.name+'" loading="lazy" onerror="this.hidden=true">' }).join("")+'</div></div></a>'}
$("prj").className="projects-grid";$("prj").innerHTML=window.PORTFOLIO_PROJECTS.filter(function(p){return p.type==="featured"}).slice(0,4).map(projectCard).join("");
$("vid").innerHTML='<div class="video-tile"><div class="video-frame"><span class="play" aria-hidden="true">▶</span></div><h3 id="video-title">'+C.vid[0]+'</h3></div>';
var videoIndex=0;$("vid").addEventListener("animationiteration",function(){videoIndex=(videoIndex+1)%C.vid.length;$("video-title").textContent=C.vid[videoIndex]});
var G={s:"2025-12-07",c:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,1,1,0,0,0,0,6,2,4,2,3,1,2,1,0,4,4,4,6,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,6,2,0,11,1,0,0,1,0,4,13,1,0,0,0,1,7,0,1,8,4,0,6,3,7,4,1,8,1,1,2,23,0,3,0,0,0,14,5,0,0,0,0,0,0,1,2,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,13,0,0,0,0,0,0,0,0,0,0,0,0,0,0,19,15,0,1,5,0,0,0,7,0,0,1,4,9,0,0,0,0,0,0,8,0,0,0,0,0,0,0,0,2,4,0,1,1,0,3,0,1,0,3,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,2,0,2,0,2,0,0,0,0,2,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,2,0,0,0,0,1,0,0,11,3,3,2,2,5,1,0,0,0,1,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0,0,3,5,0,3,9,8,0,0,0,0,0,7,6,0,0,2,4,9,1,1,0],l:"000000000000000000100000000000001101100002111111101112111000000000000000000000000000000000000000000000000001012103100101310001201210212112111401000320000001100010000000000003000000000000004401200020011200000020000000011011010101000100000000000010101000010100000000000000000010001000010031111210001010100000000000000000000000000000000000000001000120122000002200112110"};
function drawG(a,live){var gg=$("gg"),gm=$("gm"),tot=0,h="",mo="",pm=-1,W=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],pad=new Date(a[0].d+"T00:00:00Z").getUTCDay(),i;
for(i=0;i<pad;i++)h+='<i class="e"></i>';
a.forEach(function(x,k){tot+=x.n;var c=Math.floor((k+pad)/7),m=new Date(x.d+"T00:00:00Z").getUTCMonth();if((k+pad)%7===0&&m!==pm){if(c<50||pm===-1)mo+='<span style="left:'+c*14+'px">'+W[m]+'</span>';pm=m}
h+='<i class="l'+x.l+'" title="'+x.n+' contribution'+(x.n===1?"":"s")+' on '+x.d+'"></i>'});
gg.innerHTML=h;gm.innerHTML=mo;$("gt").textContent=tot;var status=$("gs");if(status)status.textContent=""}
(function(){var a=[],d=new Date(G.s+"T00:00:00Z"),i;for(i=0;i<G.c.length;i++){a.push({d:d.toISOString().slice(0,10),n:G.c[i],l:+G.l[i]});d.setUTCDate(d.getUTCDate()+1)}
drawG(a,false);
try{fetch("https://github-contributions-api.jogruber.de/v4/BhaveshThadhani07?y=last").then(function(r){return r.json()}).then(function(j){if(j&&j.contributions&&j.contributions.length>300){drawG(j.contributions.map(function(x){return{d:x.date,n:x.count,l:x.level}}),true)}}).catch(function(){})}catch(e){}})();
var R=document.documentElement,SUN='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',MOON='<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
function sync(){$("ti").innerHTML=R.getAttribute("data-theme")==="light"?MOON:SUN}
function tg(){R.setAttribute("data-theme",R.getAttribute("data-theme")==="light"?"dark":"light");try{localStorage.setItem("th",R.getAttribute("data-theme"))}catch(e){}sync()}
try{var sv=localStorage.getItem("th");if(sv)R.setAttribute("data-theme",sv)}catch(e){}
sync();$("th").onclick=tg;
function cp(){var f=function(){$("emt").textContent="Copied";setTimeout(function(){$("emt").textContent="Email"},1600)};if(navigator.clipboard){navigator.clipboard.writeText(C.email).then(f,function(){$("emt").textContent=C.email})}else{$("emt").textContent=C.email}}
$("em").onclick=cp;[].forEach.call(document.querySelectorAll(".cpm"),function(b){b.onclick=cp});
function go(i){$(i).scrollIntoView()}
var A=[["Projects",function(){go("projects")}],["Videos",function(){go("videos")}],["About",function(){go("about")}],["Images",function(){go("images")}],["Open resume",function(){go("resume")}],["Toggle theme",tg],["Copy email",cp],["Open GitHub",function(){window.open(C.links[2][1],"_blank")}]];
function rp(q){$("pl").innerHTML="";A.filter(function(a){return a[0].toLowerCase().indexOf(q.toLowerCase())>-1}).forEach(function(a){var b=document.createElement("button");b.textContent=a[0];b.onclick=function(){cl();a[1]()};$("pl").appendChild(b)})}
function op(){$("pal").classList.add("o");$("pq").value="";rp("");$("pq").focus()}function cl(){$("pal").classList.remove("o")}
$("ko").onclick=op;$("pal").onclick=function(e){if(e.target===$("pal"))cl()};$("pq").oninput=function(){rp(this.value)};
$("pq").onkeydown=function(e){if(e.key==="Enter"){var b=$("pl").firstChild;if(b)b.click()}};
document.addEventListener("keydown",function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();op()}if(e.key==="Escape")cl()});
var ast=$("ast"),ag=$("ag"),fe=$("fl"),gl=$("gl"),l1=$("l1"),l2=$("l2"),fc=$("face"),el=$("el"),er=$("er"),
mq=window.matchMedia("(prefers-reduced-motion: reduce)"),fine=window.matchMedia("(hover:hover) and (pointer:fine)"),
ax=60,ay=window.innerHeight-120,vx=0,vy=0,tx=ax,ty=ay,fl=1,mx=window.innerWidth/2,my=window.innerHeight/2,fx=0,fy=0,
last=performance.now(),idle=last,lp=0,lz=0,hop=0,t;
function cl2(v,a,b){return Math.max(a,Math.min(b,v))}
function pt(x,y,dx,dy,c){var d=document.createElement("i");if(c)d.style.background=c;d.className="pt";d.style.left=x+"px";d.style.top=y+"px";d.style.setProperty("--dx",dx+"px");d.style.setProperty("--dy",dy+"px");d.onanimationend=function(){d.remove()};document.body.appendChild(d)}
function zz(x,y){var d=document.createElement("i");d.className="zz";d.textContent="z";d.style.left=x+"px";d.style.top=y+"px";d.onanimationend=function(){d.remove()};document.body.appendChild(d)}
document.addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY;tx=mx+34;ty=my+30;idle=performance.now()},{passive:true});
document.addEventListener("mouseover",function(e){var n=performance.now();if(mq.matches||!e.target.closest||!e.target.closest("a,button")||n-hop<500)return;hop=n;if(mode===1)jv=-5;else vy-=3.2});
document.addEventListener("click",function(e){if(mq.matches||!fine.matches)return;if(mode===1)jv=-6;else{ag.classList.remove("sp");void ag.getBoundingClientRect();ag.classList.add("sp")}for(var i=0;i<8;i++){var a=i/8*6.283;pt(e.clientX,e.clientY,Math.cos(a)*26,Math.sin(a)*26)}});
var mode=0;try{var cn=parseInt(localStorage.getItem("cm")||"0",10)||0;mode=cn%2;localStorage.setItem("cm",String(cn+1))}catch(e){}
document.documentElement.setAttribute("data-c",mode===1?"run":"astro");
var run=$("run"),rl=$("rl"),rrg=$("rrg"),rx=60,ry=window.innerHeight-120,jy=0,jv=0,acc=0,rfl=1;
function faceStep(){if(mq.matches||!fine.matches)return;var r=fc.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,nx=cl2((mx-cx)/420,-1,1),ny=cl2((my-cy)/420,-1,1);
fx+=(nx-fx)*.1;fy+=(ny-fy)*.1;
fc.style.transform="perspective(600px) rotateY("+(fx*9).toFixed(2)+"deg) rotateX("+(-fy*7).toFixed(2)+"deg) translate("+(fx*2).toFixed(2)+"px,"+(fy*1.5).toFixed(2)+"px)";
var e="translate("+(fx*3.2).toFixed(2)+"px,"+(fy*2.2).toFixed(2)+"px)";el.style.transform=e;er.style.transform=e}
function runStep(now,dt){
if(mq.matches){rl.style.transform=rrg.style.transform="none";run.style.transform="translate(40px,"+(window.innerHeight-90)+"px)";return}
var dx=tx-rx,dy=ty-ry,d=Math.hypot(dx,dy),sp=0,asleep=now-idle>6000;
if(d>26){sp=Math.min(3.4,d*.05+.6);rx+=dx/d*sp*dt;ry+=dy/d*sp*dt;if(Math.abs(dx)>2)rfl=dx<0?-1:1}
acc+=sp*dt;var ph=acc*.11,s=sp>.3?Math.sin(ph):0;
rl.style.transform="rotate("+(s*26).toFixed(1)+"deg)";rrg.style.transform="rotate("+(-s*26).toFixed(1)+"deg)";
if(jy<0||jv<0){jv+=.55*dt;jy+=jv*dt;if(jy>=0){jy=0;jv=0}}
if(sp>1.5&&jy===0&&now-lp>110){lp=now;pt(rx+7,ry+47,(Math.random()-.5)*8,-4-Math.random()*5,"var(--muted)")}
if(asleep&&now-lz>1500){lz=now;zz(rx+14,ry-2)}
var bob=sp>.3?-Math.abs(Math.cos(ph))*1.6:Math.sin(now/700)*.6;
run.style.transform="translate("+Math.round(rx)+"px,"+(ry+bob+jy).toFixed(1)+"px) scaleX("+rfl+") rotate("+(sp*1.6).toFixed(1)+"deg)"}
function loop(now){var dt=Math.min(32,now-last)/16.67;last=now;
if(mode===1){runStep(now,dt);faceStep();requestAnimationFrame(loop);return}
if(!mq.matches){
 vx=(vx+(tx-ax)*.0028*dt)*Math.pow(.9,dt);vy=(vy+(ty-ay)*.0028*dt)*Math.pow(.9,dt);
 var sp=Math.hypot(vx,vy);if(sp>4){vx*=4/sp;vy*=4/sp;sp=4}
 ax+=vx*dt;ay+=vy*dt;if(Math.abs(vx)>.25)fl=vx<0?-1:1;
 var asleep=now-idle>6000;
 if(asleep&&now-lz>1500){lz=now;zz(ax+(fl>0?20:2),ay-2)}
 if(sp>1.4&&now-lp>70){lp=now;pt(ax+12+(Math.random()*6-3),ay+36,(Math.random()-.5)*10,10+Math.random()*10)}
 var by=Math.sin(now/650)*(asleep?1.5:3);
 ast.style.transform="translate("+Math.round(ax)+"px,"+Math.round(ay+by)+"px) scaleX("+fl+") rotate("+cl2(vx*fl*4,-20,20).toFixed(1)+"deg)";
 fe.setAttribute("transform","translate(0,18) scale(1,"+(.4+sp*.5).toFixed(2)+") translate(0,-18)");fe.setAttribute("opacity",sp>.5?1:0);
 gl.setAttribute("opacity",asleep?0:1);
 if(fine.matches){var r=fc.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,nx=cl2((mx-cx)/420,-1,1),ny=cl2((my-cy)/420,-1,1);
  fx+=(nx-fx)*.1;fy+=(ny-fy)*.1;
  fc.style.transform="perspective(600px) rotateY("+(fx*9).toFixed(2)+"deg) rotateX("+(-fy*7).toFixed(2)+"deg) translate("+(fx*2).toFixed(2)+"px,"+(fy*1.5).toFixed(2)+"px)";
  var e="translate("+(fx*3.2).toFixed(2)+"px,"+(fy*2.2).toFixed(2)+"px)";el.style.transform=e;er.style.transform=e}
}else{ast.style.transform="translate(40px,"+(window.innerHeight-90)+"px)"}
requestAnimationFrame(loop)}
requestAnimationFrame(loop);
window.addEventListener("scroll",function(){if(mq.matches)return;idle=performance.now();l1.setAttribute("width",1+Math.floor(Math.random()*5));l2.setAttribute("width",1+Math.floor(Math.random()*6));clearTimeout(t);t=setTimeout(function(){l1.setAttribute("width",3);l2.setAttribute("width",5)},300)},{passive:true});
