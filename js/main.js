/* Render konten, navigasi, dan animasi. Data ada di config.js */
/* ===== RENDER ===== */
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const C=SISFO;
document.documentElement.classList.add("js");
// marquee
$("[data-mq]").innerHTML=Array(2).fill(C.marquee.map(t=>`<span>${t}</span>`).join("").repeat(3)).join("");
// register links
const toast=(()=>{const t=document.createElement("div");t.className="toast";t.setAttribute("role","status");document.body.appendChild(t);let h;return m=>{t.textContent=m;t.classList.add("on");clearTimeout(h);h=setTimeout(()=>t.classList.remove("on"),3400)}})();
// tautan halaman: kalau URL di config.js sudah diisi langsung aktif, kalau belum tampil pesan "segera hadir"
function bindLink(a,key){const u=C[key];if(u){a.href=u;if(/^https?:/.test(u)){a.target="_blank";a.rel="noopener"}}else a.addEventListener("click",e=>{e.preventDefault();toast("Halaman ini segera hadir. (Admin: isi "+key+" di js/config.js)")})}
document.querySelectorAll(".js-reg").forEach(a=>bindLink(a,"registerUrl"));
document.querySelectorAll("[data-link]").forEach(a=>bindLink(a,a.dataset.link));
// explore
$("#rows").innerHTML=C.explore.map((e,i)=>`<button class="row rv rv-l" aria-expanded="false"><span class="n">${String(i+1).padStart(2,"0")}</span><span class="t">${esc(e[0])}</span><p class="dsc">${esc(e[1])}</p></button>`).join("");
document.querySelectorAll(".row").forEach(b=>b.addEventListener("click",()=>{const o=b.getAttribute("aria-expanded")==="true";document.querySelectorAll(".row").forEach(x=>x.setAttribute("aria-expanded","false"));b.setAttribute("aria-expanded",String(!o))}));
// lecturers
const sil='<svg class="sil" viewBox="0 0 100 130" aria-hidden="true"><circle cx="50" cy="46" r="20"/><path d="M12 130c0-30 17-46 38-46s38 16 38 46z"/></svg>';
const LD=C.lecturers.length?C.lecturers:[null,null,null,null];
$("#dcount").textContent=String(C.lecturers.length).padStart(2,"0");
$("#dgrid").innerHTML=LD.map((d,i)=>{const tags=d?(d.expertise||"").split(",").map(s=>s.trim()).filter(Boolean):[];
 return `<article class="dc rv rv-s"><div class="frame">${(d?d.kaprodi:i===0)?'<span class="kp">KAPRODI</span>':""}<span class="idx">${String(i+1).padStart(2,"0")}</span><div class="ph">${d&&d.photo?`<img src="${esc(d.photo)}" alt="Foto ${esc(d.name)}" loading="lazy">`:sil+"<em>Foto menyusul</em>"}</div></div><h3 class="${d?"":"tbd"}">${d?esc(d.name)+(d.title?", "+esc(d.title):""):"Nama dosen, gelar"}</h3><ul class="tags">${(tags.length?tags:["Bidang keahlian"]).map(t=>`<li class="${d?"":"tbd"}">${esc(t)}</li>`).join("")}</ul>${d&&d.info?`<p>${esc(d.info)}</p>`:""}</article>`}).join("");
// activities
const A=C.activities.length?C.activities:["Kegiatan akademik","Seminar & workshop","Organisasi mahasiswa","Proyek teknologi","Kompetisi & prestasi"].map(t=>({title:t,category:"Segera hadir",date:"Informasi menyusul"}));
$("#rail").innerHTML=A.map(a=>`<article class="tile"${a.image?` style="background:url('${esc(a.image)}') center/cover"`:""}><span class="tag">${esc(a.category)}</span><div><h3>${esc(a.title)}</h3><small>${esc(a.date||"")}</small></div></article>`).join("");
// news
const N=C.news.length?C.news:[{featured:true,title:"Berita utama prodi akan tampil di sini",category:"Pengumuman",date:"Tanggal menyusul"},{title:"Berita terbaru kedua",category:"Akademik",date:"Menyusul"},{title:"Berita terbaru ketiga",category:"Kegiatan",date:"Menyusul"},{title:"Berita terbaru keempat",category:"Prestasi",date:"Menyusul"}];
const f=N.find(n=>n.featured)||N[0],rest=N.filter(n=>n!==f);
const th=n=>n.image?`<div class="ph"><img src="${esc(n.image)}" alt="" loading="lazy"></div>`:`<div class="ph">Thumbnail</div>`;
const lk=n=>n.url?`<a class="more" style="opacity:1" href="${esc(n.url)}">Baca selengkapnya</a>`:`<span class="more">Baca selengkapnya</span>`;
$("#news").innerHTML=`<article class="feat rv">${th(f)}<div class="meta" style="margin-top:16px"><b>${esc(f.category)}</b><span>${esc(f.date)}</span></div><h3>${esc(f.title)}</h3>${lk(f)}</article><div class="nl">${rest.map(n=>`<article class="ni rv">${th(n)}<div><div class="meta"><b>${esc(n.category)}</b><span>${esc(n.date)}</span></div><h3>${esc(n.title)}</h3>${lk(n)}</div></article>`).join("")}</div>`;
// sibehasi links
const S=C.sibehasi;
[["#dl",S.downloadUrl,"downloadUrl"],["#app",S.appUrl,"appUrl"]].forEach(([id,u,k])=>{const a=$(id);
 if(u){a.href=u;a.target="_blank";a.rel="noopener"}
 else a.addEventListener("click",e=>{e.preventDefault();const n=$("#sn");n.textContent="Tautan belum diatur "+k+" sabar yah";n.classList.remove("pop");void n.offsetWidth;n.classList.add("pop")})});
// footer
const ct=C.contact;$("#ct").innerHTML=["Fakultas Ilmu Komputer, Universitas Kartamulia"].map(t=>`<li>${t}</li>`).join("")+[["Alamat",ct.address],["Email",ct.email],["Telepon",ct.phone]].map(([k,v])=>`<li class="${v?"":"tbd"}">${v?`${k}: ${esc(v)}`:`${k}: menyusul`}</li>`).join("");
$("#so").innerHTML=C.socials.length?C.socials.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join(""):`<li class="tbd">Akun resmi menyusul</li>`;
$("#topbar").innerHTML=`<span class="${ct.address?"":"tbd"}">${esc(ct.address||"Alamat kampus menyusul")}</span><span class="${ct.phone?"":"tbd"}">${esc(ct.phone||"No. telepon menyusul")}</span>${ct.email?`<span>${esc(ct.email)}</span>`:""}<span class="sp">Fakultas Ilmu Komputer, Universitas Kartamulia</span>`;
$("#dinfo").textContent=[ct.address||"Alamat kampus menyusul",ct.phone||"No. telepon menyusul"].join("\n");
$("#yr").textContent=new Date().getFullYear();
// menu dari config (desktop dropdown + drawer mobile)
const at=i=>`href="${esc(i.href||"#")}"${i.link?` data-link="${i.link}"`:""}`;
$("#menu").innerHTML=C.nav.map(i=>{const k=i.children&&i.children.length;return `<li${k?' class="has-dd"':""}><a ${at(i)}${k?' aria-haspopup="true"':""}>${esc(i.label)}${k?'<span class="car"></span>':""}</a>${k?`<div class="dd"><ul>${i.children.map(c=>`<li><a ${at(c)}><b>${esc(c.label)}</b>${c.desc?`<small>${esc(c.desc)}</small>`:""}</a></li>`).join("")}</ul></div>`:""}</li>`}).join("");
$("#dnav").innerHTML=C.nav.map((i,n)=>{const k=i.children&&i.children.length;return `<div class="di" style="--i:${n}"><div class="dr"><a ${at(i)}><i>${String(n+1).padStart(2,"0")}</i><span>${esc(i.label)}</span></a>${k?`<button class="dtg" aria-expanded="false" aria-label="Submenu ${esc(i.label)}"></button>`:""}</div>${k?`<div class="dsub"><div>${i.children.map(c=>`<a ${at(c)}>${esc(c.label)}${c.desc?`<small>${esc(c.desc)}</small>`:""}</a>`).join("")}</div></div>`:""}</div>`}).join("");
document.querySelectorAll("#menu [data-link],#dnav [data-link]").forEach(a=>bindLink(a,a.dataset.link));
document.querySelectorAll(".dtg").forEach(b=>b.addEventListener("click",()=>{const o=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",o);b.closest(".di").querySelector(".dsub").classList.toggle("o",o)}));
// nav
const nav=$("#nav"),bg=$("#burger"),dr=$("#drawer");
const setSolid=()=>nav.classList.toggle("solid",scrollY>60||dr.classList.contains("open"));
let ly=scrollY,acc=0;
addEventListener("scroll",()=>{const y=scrollY,d=y-ly;ly=y;setSolid();if(dr.classList.contains("open"))return;
 if(d*acc<0)acc=0;acc+=d;
 if(acc>30&&y>160)nav.classList.add("hide");else if(acc<-12||y<160)nav.classList.remove("hide")},{passive:true});setSolid();
function tog(o){dr.classList.toggle("open",o);nav.classList.toggle("open",o);if(o)nav.classList.remove("hide");bg.setAttribute("aria-label",o?"Tutup menu":"Buka menu");bg.setAttribute("aria-expanded",o);dr.setAttribute("aria-hidden",!o);document.body.style.overflow=o?"hidden":"";setSolid()}
bg.onclick=()=>tog(!dr.classList.contains("open"));dr.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>tog(false)));
addEventListener("keydown",e=>{if(e.key==="Escape")tog(false)});
// judul hero: dipas otomatis agar selalu pas lebar layar
function fit(){const h=$(".ttl h1"),g=$(".gh"),box=$(".ttl");h.style.fontSize="100px";
 const m=innerWidth<=900?Math.max(...[...h.querySelectorAll(".ln>span")].map(s=>s.getBoundingClientRect().width)):h.getBoundingClientRect().width;
 const s=Math.min(box.clientWidth/m*100*(innerWidth<=900?.99:.96),innerWidth<=900?200:Math.max(innerHeight*.15,60),300);h.style.fontSize=s+"px";g.style.fontSize=s+"px"}
fit();document.fonts&&document.fonts.ready.then(fit);addEventListener("resize",fit);
addEventListener("resize",()=>{if(innerWidth>900&&dr.classList.contains("open"))tog(false)});
// penanda menu aktif
const ml=[...document.querySelectorAll(".menu>li>a")];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)ml.forEach(l=>l.classList.toggle("on",l.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-45% 0px -50% 0px"});
["beranda","tentang","akademik","dosen","berita","kontak"].forEach(id=>{const s=document.getElementById(id);s&&spy.observe(s)});
// motion
const calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
if(window.gsap&&window.ScrollTrigger&&!calm){
 gsap.registerPlugin(ScrollTrigger);
 gsap.from(".ln>span",{yPercent:110,duration:1.1,ease:"power4.out",stagger:.12,delay:.15});
 gsap.from(".gh",{opacity:0,duration:1.4,delay:.5});
 gsap.from("#mascot",{y:60,opacity:0,duration:1.1,ease:"power3.out",delay:.35});
 if(matchMedia("(min-width:901px)").matches){
  gsap.to("#mascot",{yPercent:-9,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:.6}});
  gsap.to(".emblem",{yPercent:12,rotate:12,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:.6}});
 }
 ScrollTrigger.batch(".rv",{start:"top 90%",once:true,interval:.1,batchMax:6,onEnter:b=>gsap.to(b,{opacity:1,x:0,y:0,scale:1,rotation:0,duration:.9,ease:"power3.out",stagger:.14,overwrite:true})});
 gsap.from(".tile",{scrollTrigger:{trigger:"#rail",start:"top 85%",once:true},x:140,opacity:0,duration:.9,ease:"power3.out",stagger:.13,clearProps:"transform,opacity"});
 gsap.to(".band.b1",{xPercent:-3,ease:"none",scrollTrigger:{trigger:".tape",scrub:true}});
}else{document.querySelectorAll(".rv").forEach(e=>{e.style.opacity=1;e.style.transform="none"})}
