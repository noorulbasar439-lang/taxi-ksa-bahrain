(()=>{if(typeof gsap==="undefined"||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
gsap.registerPlugin(ScrollTrigger);
gsap.from(".hero h1 .l,.hero h1",{yPercent:40,opacity:0,duration:1.4,stagger:.25,ease:"power4.out"});
gsap.from(".hero .sub,.hero .ctas",{y:30,opacity:0,delay:.9,duration:1,stagger:.2});
gsap.to(".hero video",{scale:1.12,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
gsap.utils.toArray(".rv").forEach(el=>gsap.from(el,{y:40,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%"}}));
const rl=document.getElementById("rl");if(rl){const L=rl.getTotalLength();gsap.set(rl,{strokeDasharray:L,strokeDashoffset:L});
 gsap.to(rl,{strokeDashoffset:0,ease:"none",scrollTrigger:{trigger:".route",start:"top 70%",end:"center 40%",scrub:true}})}
})();
