(()=>{const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
const wa=t=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=wa(SITE.generalMsg);a.target="_blank";a.rel="noopener"});
document.querySelectorAll("[data-tel]").forEach(a=>{a.href="tel:"+SITE.phone.replace(/\s/g,"");a.textContent=SITE.phone});
const b=document.querySelector(".burger"),n=document.querySelector(".nav nav");
b.onclick=()=>b.setAttribute("aria-expanded",n.classList.toggle("open"));
n.querySelectorAll("a").forEach(a=>a.onclick=()=>{n.classList.remove("open");b.setAttribute("aria-expanded","false")});
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;
 if(e.isIntersecting){if(!v.src){v.src=v.dataset.url;v.load()}if(!reduce)v.play().catch(()=>{})}else v.pause()}),{rootMargin:"150px"});
document.querySelectorAll("video[data-v]").forEach(v=>{const u=videoUrl(v.dataset.v);
 if(!u){v.remove();return}v.dataset.url=u;v.addEventListener("error",()=>v.remove());io.observe(v)});
if(!reduce&&matchMedia("(hover:hover)").matches)document.querySelectorAll(".vcard").forEach(c=>{
 c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*10}deg) rotateX(${-y*10}deg)`};
 c.onpointerleave=()=>c.style.transform=""});
})();
