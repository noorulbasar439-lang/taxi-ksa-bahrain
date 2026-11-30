(()=>{const f=document.getElementById("bf");if(!f)return;
const p=new URLSearchParams(location.search).get("vehicle");if(p)[...f.vehicle.options].forEach(o=>{if(o.text===p)o.selected=true});
f.date.min=new Date().toISOString().split("T")[0];
f.addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));
 const ok=["pickup","drop","date","time","pax","name","phone"].every(k=>d[k]&&d[k].trim());f.querySelector(".err").hidden=ok;if(!ok)return;
 const m=`Hello, I would like to book a transfer.\n\nPickup: ${d.pickup}\nDrop-off: ${d.drop}\nDate: ${d.date}\nTime: ${d.time}\nPassengers: ${d.pax}\nVehicle: ${d.vehicle}\nName: ${d.name}\nPhone: ${d.phone}\nNotes: ${d.notes||"-"}`;
 window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(m)}`,"_blank","noopener")})})();
