(()=>{
const ZAP="5584998391009",IG="https://www.instagram.com/zordonfit/",H={"1":[[5,22]],"2":[[5,22]],"3":[[5,22]],"4":[[5,22]],"5":[[5,22]],"6":[[6,18]]},ABERTA="Aberta",FECHADA="Fechada",ABRE=3000,FUSO="America/Sao_Paulo";
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* WhatsApp com mensagem pronta; sem número, os botões levam ao Instagram */
$$("[data-wa]").forEach(a=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(a.dataset.msg)}`:IG});
$("[data-ano]").textContent=new Date().getFullYear();
/* abertura da logo; depois um movimento leve. Tocar na logo repete */
const bt=$(".topo__logo"),lg=$(".topo .logo");let tm;const vivo=()=>{bt.classList.remove("entra");bt.classList.add("vivo")};
if(PARADO)bt.classList.remove("entra");else tm=setTimeout(vivo,ABRE+200);
bt.addEventListener("click",()=>{if(PARADO)return;clearTimeout(tm);bt.classList.remove("vivo","entra");void bt.offsetWidth;bt.classList.add("entra");tm=setTimeout(vivo,ABRE+200)});
/* barra e menu do celular */
const nav=$(".nav"),ham=$(".ham"),menu=$("#menu"),barra=()=>nav.classList.toggle("cheia",lg.getBoundingClientRect().bottom<70||!menu.hidden);
addEventListener("scroll",barra,{passive:true});addEventListener("resize",barra);barra();
const abre=v=>{menu.hidden=!v;ham.setAttribute("aria-expanded",v);ham.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";barra();if(v)$("a",menu).focus()};
ham.addEventListener("click",()=>abre(menu.hidden));$$("a",menu).forEach(a=>a.addEventListener("click",()=>abre(false)));
addEventListener("keydown",e=>{if(e.key=="Escape"&&!menu.hidden){abre(false);ham.focus()}});
matchMedia("(min-width: 981px)").addEventListener("change",e=>{if(e.matches&&!menu.hidden)abre(false)});
/* entradas, uma vez só */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -5% 0px"});
$$("[data-v]").forEach(el=>PARADO?el.classList.add("v"):io.observe(el));
/* horário no fuso de lá. ?quando=2027-01-11T10:20 simula outra hora */
if(H){const NOME=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],hh=h=>{const m=Math.round((h%1)*60);return Math.floor(h)+"h"+(m?String(m).padStart(2,"0"):"")};
const agora=()=>{const q=new URLSearchParams(location.search).get("quando");if(q){const[d,t="12:00"]=q.split("T"),[Y,M,D]=d.split("-").map(Number),[h,m]=t.split(":").map(Number);return{dia:new Date(Date.UTC(Y,M-1,D)).getUTCDay(),h:h+m/60}}
 const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:FUSO,weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{dia:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h:+p.hour+ +p.minute/60}};
const status=()=>{const{dia,h}=agora(),el=$("[data-status]"),hoje=H[dia]||[],ab=hoje.find(([a,b])=>h>=a&&h<b);let t="";
 if(ab)t=`${ABERTA}, até as ${hh(ab[1])}`;else{const r=hoje.find(([a])=>a>h);if(r)t=`${FECHADA}, abre às ${hh(r[0])}`;else for(let i=1;i<=7;i++){const d=(dia+i)%7,x=H[d]||[];if(x.length){t=`${FECHADA}, abre ${i==1?"amanhã":NOME[d]} às ${hh(x[0][0])}`;break}}}
 if(el){el.innerHTML=`<span class="bola" aria-hidden="true"></span>${t}`;el.classList.toggle("aberto",!!ab)}$$(".dia").forEach(r=>r.classList.toggle("hoje",+r.dataset.d==dia))};
status();setInterval(status,60000)}
})();
