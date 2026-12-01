const words=["data & cloud","AI & machine learning","TinyML & embedded systems","problem solving"];
let w=0,c=0,del=false;const el=document.getElementById("typed");
(function type(){const t=words[w];el.textContent=t.slice(0,c);
if(!del&&c++===t.length){del=true;return setTimeout(type,1400)}
if(del&&c--===0){del=false;w=(w+1)%words.length}
setTimeout(type,del?40:80)})();
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("show")),{threshold:.12});
document.querySelectorAll(".reveal").forEach(s=>io.observe(s));
document.getElementById("yr").textContent=new Date().getFullYear();
