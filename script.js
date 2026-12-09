const destinations = [
 {name:"Goa",country:"INDIA",type:"Beach",desc:"Sunlit shores and laid-back coastal days.",image:"photo-1512343879784-a960bf40e7f2"},
 {name:"Kerala",country:"INDIA",type:"Nature",desc:"Backwaters, green hills and slow living.",image:"photo-1602216056096-3b40cc0c9944"},
 {name:"Manali",country:"INDIA",type:"Adventure",desc:"Mountain air, pine forests and scenic trails.",image:"photo-1626621341517-bbf3d9990a23"},
 {name:"Jaipur",country:"INDIA",type:"Culture",desc:"Colourful bazaars and royal heritage.",image:"photo-1599661046827-dacff0c0f09a"},
 {name:"Maldives",country:"INDIAN OCEAN",type:"Beach",desc:"Turquoise water and peaceful island escapes.",image:"photo-1514282401047-d79a71a590e8"},
 {name:"Dubai",country:"UAE",type:"Family",desc:"Iconic architecture and desert adventures.",image:"photo-1512453979798-5ea266f8880c"},
 {name:"Thailand",country:"SOUTHEAST ASIA",type:"Culture",desc:"Vibrant street life, temples and beaches.",image:"photo-1528181304800-259b08848526"},
 {name:"Singapore",country:"SOUTHEAST ASIA",type:"Family",desc:"Garden attractions and a dynamic city.",image:"photo-1525625293386-3f8f99389edd"}
];
const packages = [
 {name:"Coastal Goa Escape",place:"Goa, India",days:"4 DAYS / 3 NIGHTS",type:"Beach",price:"₹18,999",desc:"Beach time, local flavours and relaxed coastal stays.",image:"photo-1512343879784-a960bf40e7f2"},
 {name:"Kerala Backwater Retreat",place:"Kerala, India",days:"5 DAYS / 4 NIGHTS",type:"Nature",price:"₹24,500",desc:"Houseboat moments, lush landscapes and cultural discoveries.",image:"photo-1602216056096-3b40cc0c9944"},
 {name:"Dubai City Discovery",place:"Dubai, UAE",days:"4 DAYS / 3 NIGHTS",type:"Family",price:"₹39,999",desc:"Explore city landmarks, markets and desert experiences.",image:"photo-1512453979798-5ea266f8880c"}
];
const reviews = [
 {quote:"The planning felt simple and personal. We could focus on enjoying the trip instead of worrying about every little detail.",name:"A HAPPY TRAVELLER",trip:"Sample review · Replace with a real customer review"},
 {quote:"A lovely way to turn a rough holiday idea into a trip plan that felt right for our family.",name:"A FAMILY EXPLORER",trip:"Sample review · Replace with a real customer review"},
 {quote:"We loved having a clear plan and room to make the journey our own.",name:"A WEEKEND WANDERER",trip:"Sample review · Replace with a real customer review"}
];
const faqs = [
 ["How do I book a trip?","Choose a package or complete the trip enquiry form. The LK Travels team can then contact you to discuss availability, options and a quote."],
 ["Can I customise a holiday package?","Yes. Use the enquiry form to share your preferred dates, destination, interests and budget so the itinerary can be discussed."],
 ["Are the prices shown final?","No. Prices shown are illustrative starting examples and must be confirmed with LK Travels. Final pricing depends on dates, availability, inclusions and traveller details."],
 ["Can you help with flights and hotels?","You can send a flight or hotel enquiry through the Services section. Actual reservations depend on confirmation through the relevant provider."],
 ["Can I pay online through this website?","Online payments are not enabled in this demo. A secure payment provider and server-side booking system must be integrated before accepting payments."]
];
const grid=document.getElementById("destinationGrid");
const packageGrid=document.getElementById("packageGrid");
const toastEl=document.getElementById("toast");
const dialog=document.getElementById("detailDialog");
const dialogContent=document.getElementById("dialogContent");
let activeFilter="All",reviewIndex=0;
const saved=new Set(JSON.parse(localStorage.getItem("lkSavedDestinations")||"[]"));
function imgUrl(id,w=800){return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;}
function toast(message){toastEl.textContent=message;toastEl.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>toastEl.classList.remove("show"),2600);}
function renderDestinations(query=""){
 const filtered=destinations.filter(d=>(activeFilter==="All"||d.type===activeFilter)&&(`${d.name} ${d.country} ${d.type}`.toLowerCase().includes(query.toLowerCase())));
 grid.innerHTML=filtered.map(d=>`<article class="destination-card"><img loading="lazy" src="${imgUrl(d.image)}" alt="${d.name} destination"><button class="heart ${saved.has(d.name)?"saved":""}" data-save="${d.name}" aria-label="Save ${d.name}">${saved.has(d.name)?"♥":"♡"}</button><div class="destination-info"><small>${d.country} · ${d.type.toUpperCase()}</small><h3>${d.name}</h3><p>${d.desc}</p></div></article>`).join("")||'<p>No destinations found. Try another search.</p>';
 document.getElementById("destinationCount").textContent=`${filtered.length} places`;
}
function renderPackages(){
 packageGrid.innerHTML=packages.map((p,i)=>`<article class="package-card"><div class="package-img"><img loading="lazy" src="${imgUrl(p.image)}" alt="${p.name}"><span class="tag">${p.type.toUpperCase()}</span></div><div class="package-body"><div class="package-meta"><span>${p.days}</span><span>${p.place.toUpperCase()}</span></div><h3>${p.name}</h3><p>${p.desc}</p><div class="package-foot"><span class="price">${p.price}<small>sample price · per person</small></span><button data-package="${i}">View details ↗</button></div></div></article>`).join("");
}
function openDetail(title,description,image,destination){
 dialogContent.innerHTML=`${image?`<img class="dialog-image" src="${imgUrl(image,1000)}" alt="${title}">`:""}<span class="eyebrow">LK TRAVELS · TRIP ENQUIRY</span><h3>${title}</h3><p>${description}</p><button class="btn" id="detailEnquire">Enquire about this trip →</button>`;
 dialog.showModal();
 document.getElementById("detailEnquire").addEventListener("click",()=>{dialog.close();document.getElementById("bookingDestination").value=destination||title;document.getElementById("booking").scrollIntoView({behavior:"smooth"});});
}
grid.addEventListener("click",e=>{const save=e.target.closest("[data-save]");if(save){const name=save.dataset.save;saved.has(name)?saved.delete(name):saved.add(name);localStorage.setItem("lkSavedDestinations",JSON.stringify([...saved]));renderDestinations(document.getElementById("searchDestination").value);toast(saved.has(name)?`${name} saved to your favourites`:`${name} removed from favourites`);return;}const card=e.target.closest(".destination-card");if(card){const name=card.querySelector("h3").textContent;const d=destinations.find(x=>x.name===name);openDetail(d.name,d.desc,d.image,d.name);}});
packageGrid.addEventListener("click",e=>{const btn=e.target.closest("[data-package]");if(!btn)return;const p=packages[Number(btn.dataset.package)];openDetail(p.name,`${p.days} · ${p.place}. ${p.desc} Illustrative price: ${p.price} per person. Final price and availability require confirmation.`,p.image,p.place);});
document.getElementById("destinationFilters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderDestinations(document.getElementById("searchDestination").value);});
document.getElementById("quickSearch").addEventListener("submit",e=>{e.preventDefault();const query=document.getElementById("searchDestination").value.trim();activeFilter=document.getElementById("searchType").value;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));renderDestinations(query);document.getElementById("destinations").scrollIntoView({behavior:"smooth"});if(!query&&activeFilter==="all")toast("Showing all destinations");});
document.querySelectorAll("[data-scroll]").forEach(b=>b.addEventListener("click",()=>document.querySelector(b.dataset.scroll)?.scrollIntoView({behavior:"smooth"})));
document.querySelectorAll("[data-service]").forEach(b=>b.addEventListener("click",()=>{document.getElementById("booking").scrollIntoView({behavior:"smooth"});document.querySelector('[name="message"]').value=`I'm interested in: ${b.dataset.service}. Please contact me with more information.`;}));
document.getElementById("bookingForm").addEventListener("submit",e=>{
 e.preventDefault();const form=e.currentTarget;const data=Object.fromEntries(new FormData(form).entries());
 const subject=encodeURIComponent(`LK Travels enquiry — ${data.destination}`);
 const body=encodeURIComponent(`New travel enquiry\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nDestination: ${data.destination}\nDeparture date: ${data.date}\nTravellers: ${data.travellers}\nTravel style: ${data.style}\nMessage: ${data.message}`);
 document.getElementById("bookingStatus").textContent="Your email app should open with the enquiry details. Please send the email to complete your enquiry.";
 window.location.href=`mailto:hello@lktravels.com?subject=${subject}&body=${body}`;
});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
function renderReview(){const r=reviews[reviewIndex];document.getElementById("reviewCard").innerHTML=`<div class="review-stars">★★★★★</div><p class="review-quote">“${r.quote}”</p><div class="review-author">${r.name}<small>${r.trip}</small></div>`;}
document.getElementById("prevReview").addEventListener("click",()=>{reviewIndex=(reviewIndex+reviews.length-1)%reviews.length;renderReview();});
document.getElementById("nextReview").addEventListener("click",()=>{reviewIndex=(reviewIndex+1)%reviews.length;renderReview();});
document.getElementById("faqList").innerHTML=faqs.map((f,i)=>`<div class="faq-item ${i===0?"open":""}"><button class="faq-question" aria-expanded="${i===0}">${f[0]} <span>＋</span></button><div class="faq-answer">${f[1]}</div></div>`).join("");
document.getElementById("faqList").addEventListener("click",e=>{const q=e.target.closest(".faq-question");if(!q)return;const item=q.parentElement;item.classList.toggle("open");q.setAttribute("aria-expanded",item.classList.contains("open"));});
const phone="910000000000";document.getElementById("whatsappLink").href=`https://wa.me/${phone}?text=${encodeURIComponent("Hello LK Travels, I would like to enquire about a trip.")}`;
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",nav.classList.contains("open"));});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
window.addEventListener("scroll",()=>document.getElementById("toTop").classList.toggle("visible",window.scrollY>500));
document.getElementById("toTop").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("travelDate").min=new Date().toISOString().split("T")[0];
renderDestinations();renderPackages();renderReview();
