const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],W="5514998294699",calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const liga=(a,t)=>{a.href=`https://wa.me/${W}?text=${encodeURIComponent(t)}`;a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,"Olá! Vi o site da Corpo e Movimento e quero treinar aí. Como funciona?"));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("ab",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("ab"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));addEventListener("keydown",e=>e.key=="Escape"&&abre(false));
const rola=()=>{const t=$(".topo").offsetHeight;nav.classList.toggle("on",scrollY>t*.6);$(".wa").classList.toggle("off",scrollY<t*.8)};addEventListener("scroll",rola,{passive:true});rola();
// títulos: palavra por palavra
if(!calmo)$$("h2").forEach(h=>{const w=h.textContent.split(" ");h.setAttribute("aria-label",h.textContent);h.innerHTML=w.map((x,i)=>`<span class="p1" aria-hidden="true"><i style="--i:${i}">${x}</i></span>`).join(" ")});
// o movimento, quadro a quadro. t vai de 0 a 1; cada modo devolve figura, posição (0 a 1 no palco), altura, escala, giro e lado
const S=Math.sin,PI=Math.PI,M={
zero:["começar do zero",t=>t<.34?{f:"c0",x:.05+t*.62,y:0,s:.46}:{f:"m0",x:.12+t*.8,y:-S((t-.34)/.66*PI)*95,s:.46,r:-14+t*22}],
voltar:["voltar a treinar",t=>t<.45?{f:"m0",x:.62-t*1.1,y:-S(t/.45*PI)*30,s:.36+t*.1,l:-1}:{f:"m0",x:.14+(t-.45)*1.42,y:-S((t-.45)/.55*PI)*80,s:.42+t*.09,r:-10+t*16}],
forca:["ganhar força",t=>({f:"c0",x:.05+t*.85,y:0,s:.2+t*.4})],
folego:["ganhar fôlego",t=>({f:"m0",x:.07+t*.84,y:-Math.abs(S(t*PI*2))*120,s:.4,r:S(t*PI*4)*10})],
rotina:["sair da rotina",(t,i)=>i%2?{f:"c0",x:.07+t*.85,y:0,s:.44}:{f:"m0",x:.07+t*.85,y:-60-(i%4)*30,s:.42,r:i%4?-22:16,l:i%4?-1:1}]};
const palco=$("[data-palco]"),g=$("[data-q]");let modo="zero",visto=calmo;
const cor=t=>{const a=[18,64,18],b=[0,255,0],k=t*t*.85+t*.15;return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*k))})`};
const roda=()=>{const p=innerWidth<861,L=p?620:1200,n=p?6:9,b=p?62:14;palco.setAttribute("viewBox",`0 0 ${L} 440`);g.innerHTML=visto?Array.from({length:n},(_,i)=>{const t=i/(n-1),q=M[modo][1](t,i);return`<g class="q" style="--i:${i}"><use href="#${q.f}" fill="${cor(t)}" transform="translate(${(b+q.x*(L-2*b)).toFixed(1)} ${(420+(q.y||0)).toFixed(1)}) rotate(${(q.r||0).toFixed(1)}) scale(${(q.s*(q.l||1)).toFixed(3)} ${q.s.toFixed(3)})"/></g>`}).join(""):""};
const escolhe=k=>{modo=k;$$("[data-k]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k==k));$("[data-diz]").textContent=`Eu quero ${M[k][0]}.`;liga($("[data-envia]"),`Olá! Vi o site da Corpo e Movimento e quero ${M[k][0]}. Como funciona?`);roda()};
$$("[data-k]").forEach(b=>b.onclick=()=>{visto=true;escolhe(b.dataset.k)});escolhe("zero");let lg=innerWidth;addEventListener("resize",()=>{if((lg<861)!=(innerWidth<861))roda();lg=innerWidth});
// horário de Lins
const H={0:null,1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,21],6:[9,13]},N=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),t=+p.hour+p.minute/60,h=H[d],on=!!h&&t>=h[0]&&t<h[1];let s;
if(on)s=`até as ${h[1]}h de hoje`;else if(h&&t<h[0])s=`abre hoje às ${h[0]}h`;else{let k=1;while(!H[(d+k)%7])k++;const o=(d+k)%7;s=`abre ${k==1?"amanhã":N[o]} às ${H[o][0]}h`}
$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=s[0].toUpperCase()+s.slice(1);$("[data-status2]").textContent=(on?"Aberta agora, ":"Fechada agora, ")+s;$$(".luz").forEach(l=>l.classList.toggle("sim",on));$$(".tira li").forEach(l=>l.classList.toggle("hoje",l.dataset.d==d))};hora();setInterval(hora,30000);
// entradas
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("vi");if(e.target==palco){visto=true;roda()}io.unobserve(e.target)}}),{threshold:.2,rootMargin:"0px 0px -6% 0px"});$$("[data-v],h2").forEach(e=>io.observe(e));io.observe(palco);
