(() => {
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

/* ---------- İçerik ---------- */
const P = [
  { id:"cyber-wave", title:"Cyber Wave", kind:"3D motion graphics · Animasyon", thumb:"img/kapak-cyber-wave.jpg", preview:"media/cyber-wave.mp4", half:true, badge:"Yeni",
    text:"\"3 Boyutlu Hareketli Grafikler\" başlığıyla açılan kısa bir motion graphic. Neon ızgaralı dairesel bir tünelin içinden ilerleyen kamera, süzülen çokgen parçalar ve sonda parlayan bir ışık noktası.",
    meta:[["Tür","3D hareketli grafik, kısa animasyon"],["Süre","10 sn"],["İsim","Cyber Wave, Muhammet Furkan Yılmaz"]],
    media:[{video:"media/cyber-wave.mp4",cap:"Cyber Wave",full:true}] },
  { id:"hot-anomaly", title:"Hot Anomaly", kind:"Unreal Engine 5 · Oyun · Arayüz", thumb:"img/kapak-hot-anomaly.jpg", preview:"media/hot-anomaly.mp4", half:true, badge:"Yeni",
    text:"FUGI GAMES imzalı gece vardiyası oyunu. Metro peronunda bir sosisli standı işletiyoruz: sipariş alınıyor, sos ekleniyor, para üstü veriliyor ve vardiya boyunca tünelde beliren anomalilere dikkat ediliyor. Video; ana menü, kurallar, ayarlar ve duraklatma arayüzlerini ve oyun içi tünel görüntülerini gösteriyor.",
    meta:[["Program","Unreal Engine 5"],["Kapsam","Oyun içi görüntü, menü ve HUD arayüzleri"],["Stüdyo","FUGI GAMES"],["Tür","Oyun projesi"]],
    media:[{video:"media/hot-anomaly.mp4",cap:"Oyun içi kayıt: arayüz ve tünel sahnesi (ilk 2 dakika)",full:true}] },
  { id:"kayalik-arazi", title:"Kayalık Arazi", kind:"Unreal Engine · Ortam · Karakter", thumb:"img/kapak-kayalik.jpg", preview:"media/kayalik-arazi.mp4", badge:"Yeni",
    text:"Deniz kıyısında, çam ve ağaçlarla kaplı kayalık bir arazi. Karakter tepelerde koşuyor ve dik kaya yüzeylerine tırmanıyor. Arazi, taş malzemeleri, bitki örtüsü ve gökyüzü ışığı Unreal Engine'de kuruldu.",
    meta:[["Program","Unreal Engine"],["Kapsam","Arazi, kaya malzemeleri, bitki örtüsü, ışık, karakter hareketi"],["Tür","Ders projesi"]],
    media:[{video:"media/kayalik-arazi.mp4",cap:"Oynanabilir sahne kaydı",full:true}] },
  { id:"orman-kampi", title:"Orman Kampı", kind:"Unreal Engine · Ortam tasarımı", thumb:"img/kapak-orman.jpg",
    text:"Gün batımında, çam ormanı ve kayalıklar arasında iki gözetleme kulübesi. Arazi, bitki örtüsü, kaya yerleşimi ve gün batımı ışığı Unreal Engine'de kuruldu. Sahne farklı kamera açılarından ve obje yakın planlarından incelenebilecek şekilde tasarlandı.",
    meta:[["Program","Unreal Engine"],["Kapsam","Arazi, bitki örtüsü, ışık, kamera"],["Tür","Ders projesi"]],
    media:[{img:"img/orman-1.jpg",cap:"Genel plan, gün batımı",full:true},{img:"img/orman-5.jpg",cap:"Kulübeler, alçak açı"},{img:"img/orman-4.jpg",cap:"Kulübe yakın plan"},{img:"img/orman-3.jpg",cap:"Kayalık yamaç"},{img:"img/orman-2.jpg",cap:"Kanyon geçidi"},{img:"img/orman-6.jpg",cap:"Ağaçların arasından kulübe",full:true}] },
  { id:"ficilar", title:"Fıçılar", kind:"3D sahne · Karakter animasyonu", thumb:"img/kapak-ficilar.jpg", preview:"media/ficilar-animasyon.mp4",
    text:"Taş bir mahzende yüzleri olan fıçılar. Ortam, malzemeler ve ışık kurulduktan sonra iki fıçı karakter olarak canlandırıldı: biri zıplayıp yaklaşıyor, diğeri devriliyor.",
    meta:[["Kapsam","Modelleme, malzeme, ışık, animasyon"],["Tür","Ders projesi"]],
    media:[{video:"media/ficilar-sahne.mp4",cap:"Sahne turu",full:true},{video:"media/ficilar-animasyon.mp4",cap:"Karakter animasyonu"},{img:"img/ficilar-render.jpg",cap:"Final render"}] },
  { id:"nezih", title:"Nezih ve Sabun Portalı", kind:"Konsept tasarım · Karakter ve evren", thumb:"img/kapak-nezih.jpg", wide:true,
    text:"Cleanua adlı temizlik evreninde geçen bir çocuk animasyonu konsepti. Sabun Purusu Nezih, Mikrobiklerin insan dünyasına kir ve plak yaymak için açtığı portalı kapatmak zorunda kalır. Dört karakter, dört mekân, logline, sinopsis ve 16 karelik storyboard hazırlandı. Puruslar açık, parlak ve koruyucu; Mikrobikler lekeli, organik ve mor-zeytin tonlarında.",
    meta:[["Kapsam","Hikâye, karakter tasarımı, model sheet, ifade varyasyonları, mekân"],["Araçlar","ChatGPT, Gemini (yapay zekâ destekli)"],["Tür","Yapay Zekâ Destekli Konsept Tasarım dersi finali"]],
    note:"Hikâye, karakterler ve tasarım kararları bana ait. Görseller yapay zekâ araçlarıyla, prompt revizyonları ve seçimlerle üretildi.",
    media:[{img:"img/nz-tum-karakterler.jpg",cap:"Nezih, Pırıl, Plaxi ve Lekeş, Portal Odası'nda",full:true},
      {img:"img/nz-nezih.jpg",cap:"Nezih, Sabun Purusu"},{img:"img/nz-piril.jpg",cap:"Pırıl, Ağız Bakım Purusu"},
      {img:"img/nz-lekes.jpg",cap:"Lekeş, Kir Mikrobiği"},{img:"img/nz-plaxi.jpg",cap:"Plaxi, Plak Mikrobiği"},
      {img:"img/nz-nezih-model.jpg",cap:"Nezih, model sheet"},{img:"img/nz-nezih-ifade.jpg",cap:"Nezih, ifade sayfası"},
      {img:"img/nz-piril-model.jpg",cap:"Pırıl, model sheet"},{img:"img/nz-piril-ifade.jpg",cap:"Pırıl, ifade sayfası"},
      {img:"img/nz-lekes-model.jpg",cap:"Lekeş, model sheet"},{img:"img/nz-lekes-ifade.jpg",cap:"Lekeş, ifade sayfası"},
      {img:"img/nz-plaxi-model.jpg",cap:"Plaxi, model sheet"},{img:"img/nz-plaxi-ifade.jpg",cap:"Plaxi, ifade sayfası"},
      {img:"img/nz-mekan-vadi.jpg",cap:"Cleanua Kristal Vadisi"},{img:"img/nz-mekan-atolye.jpg",cap:"Sabun Enerji Atölyesi"},
      {img:"img/nz-mekan-mikrobikya.jpg",cap:"Mikrobikya, bozulmuş bölge"},{img:"img/nz-mekan-portal.jpg",cap:"Portal Odası"}] },
  { id:"masa-ustu", title:"Masa Üstü", kind:"3D sahne · Animasyon", thumb:"img/kapak-masa.jpg", preview:"media/masa-ustu.mp4",
    text:"Ahşap bir masanın üzerinde kısa bir an: zıplayan top yerine oturuyor, solucan tabağın içinden başını kaldırıyor. Yansıtıcı yüzey ve ahşap doku üzerine kurulmuş küçük bir sahne.",
    meta:[["Kapsam","Modelleme, malzeme, animasyon"],["Tür","Ders projesi"]],
    media:[{video:"media/masa-ustu.mp4",cap:"Animasyon"},{img:"img/masa-ustu-render.jpg",cap:"Final render"}] },
  { id:"ofis", title:"Ofis", kind:"Layout · Kamera", thumb:"img/kapak-ofis.jpg", preview:"media/ofis-layout.mp4",
    text:"Masasında oturan bir karakter ve çevresindeki ofis. Bu çalışma layout aşamasıdır: mekân yerleşimi, karakterin konumu ve kamera hareketi planlandı.",
    meta:[["Kapsam","Layout, sahne yerleşimi, kamera"],["Tür","Ders projesi"]],
    media:[{video:"media/ofis-layout.mp4",cap:"Layout playblast",full:true}] },
  { id:"insan-modeli", title:"İnsan Modeli", kind:"Dijital heykel · Anatomi", thumb:"img/kapak-insan.jpg",
    text:"ZBrush'ta yontulmuş, ana kas gruplarının çalışıldığı A-poz bir insan figürü. Rig ve animasyon için temel model olarak hazırlandı.",
    meta:[["Program","ZBrush"],["Kapsam","Anatomi, form, topoloji hazırlığı"],["Tür","Ders projesi"]],
    media:[{img:"img/insan-modeli.jpg",cap:"ZBrush görünümü",full:true}] },
  { id:"animasyon", title:"Animasyon Denemeleri", kind:"Karakter animasyonu · Fizik", thumb:"img/kapak-animasyon.jpg", half:true, preview:"media/salincak.mp4",
    text:"Zamanlama ve ağırlık üzerine kısa çalışmalar. Salıncakta sallanan bir figür ivme kazanıp düşüyor; robot denemesinde halka ve top arasındaki ritim çalışıldı.",
    meta:[["Kapsam","Zamanlama, ağırlık, döngü"],["Tür","Ders çalışmaları"]],
    media:[{video:"media/salincak.mp4",cap:"Salıncak"},{video:"media/robot.mp4",cap:"Robot"}] },
  { id:"sosyal-medya", title:"Sosyal Medya Tasarımları", kind:"Grafik tasarım · Travelsup", thumb:"img/kapak-sosyal.jpg", half:true,
    text:"B2B turizm platformu Travelsup için hazırlanan Instagram gönderileri. Destinasyon, otel ve operasyon hizmetleri için ortak bir marka dilinde, her şehre kendi tipografik karakteri verilerek tasarlandı.",
    meta:[["Müşteri","Travelsup"],["Kapsam","Sosyal medya gönderi tasarımı"],["Format","4:5 Instagram gönderisi"]],
    posts:true,
    media:Array.from({length:12},(_,i)=>({img:`img/sosyal-${String(i+1).padStart(2,"0")}.jpg`,cap:""})) }
];

/* ---------- Kartlar ---------- */
$('#grid').innerHTML = P.map((p,i)=>`<a class="card ${p.wide?'wide':p.half?'half':''} reveal" href="#${p.id}" data-cursor="Aç" ${p.preview?`data-preview="${p.preview}"`:''}>
  <div class="thumb"><img src="${p.thumb}" alt="${p.title} kapak görseli" loading="lazy">${p.preview?'<video muted loop playsinline preload="none" tabindex="-1"></video>':''}
  <span class="no">${String(i+1).padStart(2,'0')}</span>${p.badge?`<span class="badge">${p.badge}</span>`:''}</div>
  <div><h3>${p.title}</h3><div class="meta">${p.kind}</div></div></a>`).join('');

/* üzerine gelince video önizleme */
$$('.card[data-preview]').forEach(c=>{
  const v=$('video',c);
  const on=()=>{ if(!v.src) v.src=c.dataset.preview; v.play().then(()=>c.classList.add('playing')).catch(()=>{}); };
  const off=()=>{ c.classList.remove('playing'); v.pause(); };
  c.addEventListener('pointerenter',on); c.addEventListener('pointerleave',off);
  c.addEventListener('focus',on); c.addEventListener('blur',off);
});

/* ---------- Proje sayfası + geçiş perdesi ---------- */
const body=$('#project-body'), curtain=$('#curtain');
function draw(){
  const id=location.hash.slice(1), i=P.findIndex(p=>p.id===id);
  if(i<0){
    document.body.classList.remove('viewing');
    if(id){const el=document.getElementById(id); if(el) el.scrollIntoView();} else scrollTo(0,0);
    observe(); return;
  }
  const p=P[i], n=P[(i+1)%P.length];
  body.innerHTML=`<a class="back" href="#isler">← Tüm işler</a>
   <div class="p-head"><div><div class="eyebrow">${p.kind}</div><h1>${p.title}</h1></div>
   <div><p>${p.text}</p><dl class="p-meta">${p.meta.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>${p.note?`<div class="note">${p.note}</div>`:''}</div></div>
   <div class="media${p.posts?' posts':''}">${p.media.map(m=>`<figure class="reveal ${m.full?'full':''}">${m.video
     ?`<video src="${m.video}" controls muted loop playsinline preload="metadata"></video>`
     :`<button type="button" data-src="${m.img}" aria-label="${m.cap||p.title} görselini büyüt"><img src="${m.img}" alt="${m.cap||p.title}" loading="lazy"></button>`}${m.cap?`<figcaption>${m.cap}</figcaption>`:''}</figure>`).join('')}</div>
   <div class="next"><a href="#isler"><span class="k">Geri</span><span class="t">Tüm işler</span></a>
   <a href="#${n.id}" style="text-align:right"><span class="k">Sonraki iş</span><span class="t">${n.title} →</span></a></div>`;
  document.body.classList.add('viewing');
  scrollTo(0,0); document.title=`${p.title} — Furkan Yılmaz`;
  observe();
}
let first=true, wasViewing=false;
function route(){
  const will=P.some(p=>p.id===location.hash.slice(1));
  if(first||reduce||(!will&&!wasViewing)){first=false; draw(); wasViewing=will; if(!will) document.title='Muhammet Furkan Yılmaz — 3D Artist & Motion Designer'; return;}
  curtain.className='curtain in';
  setTimeout(()=>{ draw(); wasViewing=will; if(!will) document.title='Muhammet Furkan Yılmaz — 3D Artist & Motion Designer'; curtain.className='curtain out'; },520);
}
addEventListener('hashchange',route);

/* ---------- Scroll reveal ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:.12});
function observe(){ $$('.reveal:not(.in)').forEach(el=>io.observe(el)); }

/* ---------- Yükleme sayacı ---------- */
let n=0; const num=$('#loaderNum'), bar=$('#loaderBar');
const t=setInterval(()=>{
  n=Math.min(100,n+Math.ceil(Math.random()*11)); num.textContent=n; bar.style.width=n+'%';
  if(n>=100){ clearInterval(t); setTimeout(()=>{ $('#loader').classList.add('done'); document.body.classList.add('ready'); startTyping(); },250); }
},reduce?1:45);

/* ---------- Daktilo ---------- */
function startTyping(){
  const el=$('#typed'), words=['3D Artist','Motion Designer','Animator','Ortam Tasarımcısı'];
  if(reduce){ el.textContent='3D Artist & Motion Designer'; return; }
  let w=0,c=0,del=false;
  (function step(){
    const word=words[w];
    el.textContent=word.slice(0,c);
    if(!del&&c===word.length){ del=true; return setTimeout(step,1500); }
    if(del&&c===0){ del=false; w=(w+1)%words.length; }
    c+=del?-1:1; setTimeout(step,del?35:75);
  })();
}

/* ---------- Scroll ilerleme + üst çubuk ---------- */
const prog=$('#progress'), top=$('header.top');
addEventListener('scroll',()=>{
  const h=document.documentElement;
  prog.style.transform=`scaleX(${scrollY/Math.max(1,h.scrollHeight-innerHeight)})`;
  top.classList.toggle('solid',scrollY>40);
},{passive:true});

/* ---------- İmleç, mıknatıs, eğim ---------- */
const cur=$('#cursor'), lab=$('#cursorLabel');
let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
if(fine&&!reduce){
  document.body.classList.add('has-cursor');
  addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;});
  (function loop(){cx+=(mx-cx)*.2;cy+=(my-cy)*.2;cur.style.left=cx+'px';cur.style.top=cy+'px';requestAnimationFrame(loop);})();
  document.addEventListener('pointerover',e=>{
    const card=e.target.closest('[data-cursor]');
    if(card){lab.textContent=card.dataset.cursor;cur.classList.add('big');cur.classList.remove('link');return;}
    cur.classList.remove('big');
    cur.classList.toggle('link',!!e.target.closest('a,button,video'));
  });
  $$('[data-magnetic]').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.28}px,${(e.clientY-r.top-r.height/2)*.4}px)`;});
    el.addEventListener('pointerleave',()=>{el.style.transform='';});
  });
  $$('[data-tilt]').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg)`;});
    el.addEventListener('pointerleave',()=>{el.style.transform='';});
  });
}

/* ---------- Arka plan: fareye tepki veren ışık parçacıkları ---------- */
const cv=$('#bg'), g=cv.getContext('2d'); let W,H,pts=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;pts=Array.from({length:Math.min(70,Math.floor(W*H/20000))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.3,vy:-Math.random()*.35-.05,r:Math.random()*1.8+.6}));}
size(); addEventListener('resize',size);
function frame(){
  g.clearRect(0,0,W,H);
  const sy=scrollY*.05;
  for(const p of pts){
    p.x+=p.vx;p.y+=p.vy; if(p.y<-10){p.y=H+10;p.x=Math.random()*W;} if(p.x<0||p.x>W)p.vx*=-1;
    const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);
    if(d<150&&d>0){p.x+=dx/d*1.4;p.y+=dy/d*1.4;}
    g.fillStyle=`rgba(233,162,78,${d<150?.8:.35})`; g.beginPath(); g.arc(p.x,(p.y+sy)%H,p.r,0,6.3); g.fill();
  }
  if(!reduce) requestAnimationFrame(frame);
}
frame();

/* ---------- Lightbox + e-posta kopyala ---------- */
const lb=$('#lightbox'), lbi=$('#lb-img');
body.addEventListener('click',e=>{const b=e.target.closest('button[data-src]'); if(!b)return; lbi.src=b.dataset.src; lbi.alt=b.getAttribute('aria-label'); try{lb.showModal()}catch(_){}});
$('#lb-close').onclick=()=>lb.close();
lb.addEventListener('click',e=>{if(e.target===lb)lb.close();});
$('#copy').addEventListener('click',async()=>{
  const s=$('#copied');
  try{await navigator.clipboard.writeText('designed.furkan@gmail.com');s.textContent='E-posta adresi kopyalandı.';}
  catch(_){s.textContent='Kopyalanamadı. Adresi seçip kopyalayabilirsiniz.';}
});

route();
})();
