const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5514998294699",calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Corpo e Movimento e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.6);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// títulos: palavra por palavra
if(!calmo)$$("h2").forEach(h=>{const w=h.textContent.split(" ");h.setAttribute("aria-label",h.textContent);h.innerHTML=w.map((x,i)=>`<span class="p1" aria-hidden="true"><i style="--i:${i}">${x}</i></span>`).join(" ")});
// horário de Lins
const H={0:null,1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,21],6:[9,13]},N=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,h=H[d],on=!!h&&t>=h[0]&&t<h[1];let s;
if(on)s=`até as ${h[1]}h de hoje`;else if(h&&t<h[0])s=`abre hoje às ${h[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;const o=(d+k)%7;s=`abre ${k==1?"amanhã":N[o]} às ${H[o][0]}h`}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on));$$(".tira li").forEach(l=>l.classList.toggle("hoje",l.dataset.d==d))};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v],h2").forEach(e=>io.observe(e));
