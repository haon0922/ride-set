const $=s=>document.querySelector(s);let pending=false,scrollRange=1;const progress=$('.reading-progress');
function track(){progress.style.transform=`scaleX(${Math.max(0,Math.min(1,scrollY/scrollRange))})`;pending=false}
function measure(){scrollRange=Math.max(1,document.documentElement.scrollHeight-innerHeight);track()}
addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(track)}},{passive:true});addEventListener('resize',measure,{passive:true});new ResizeObserver(measure).observe($('#showcase'));measure();
$('#menu-toggle').addEventListener('click',()=>{const open=$('#contents').hidden;$('#contents').hidden=!open;$('#menu-toggle').setAttribute('aria-expanded',open)});document.querySelectorAll('#contents a').forEach(a=>a.addEventListener('click',()=>{$('#contents').hidden=true;$('#menu-toggle').setAttribute('aria-expanded','false')}));$('#top').addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));$('#zoom-toggle').addEventListener('click',()=>{const y=scrollY/document.documentElement.scrollHeight;const on=document.body.classList.toggle('zoomed');document.querySelectorAll('#showcase section img').forEach(im=>im.sizes=on?'1600px':'100vw');$('#zoom-toggle').setAttribute('aria-pressed',on);$('#zoom-toggle').textContent=on?'전체 맞춤':'확대';scrollTo({top:y*document.documentElement.scrollHeight,behavior:'instant'})});
const views=[{name:'Main Cluster',img:56,x:1030,y:16427,w:890,h:421},{name:'Main Centerfascia',img:56,x:0,y:17506,w:1700,h:401},{name:'Navigation',img:8,x:0,y:18437,w:1700,h:402},{name:'Music Centerfascia',img:28,x:0,y:19476,w:1700,h:402},{name:'Weather Center Fascia',img:12,x:0,y:20515,w:1700,h:402},{name:'Vehicle Information',img:32,x:0,y:21708,w:1700,h:402}];let current=0;const dialog=$('#screen-dialog');function update(){const v=views[current];$('#large-screen').src=`assets/img-${v.img}.webp`;$('#large-screen').alt=v.name+' 원본 전체 화면';$('#dialog-title').textContent=v.name;$('#dialog-position').textContent=`${current+1} / ${views.length}`}views.forEach((v,i)=>{const b=document.createElement('button');b.className='screen-hotspot';b.style.cssText=`left:${v.x/1920*100}%;top:${v.y/23906*100}%;width:${v.w/1920*100}%;height:${v.h/23906*100}%`;b.setAttribute('aria-label',v.name+' 크게 보기');const label=document.createElement('span');label.textContent='화면 크게 보기';b.append(label);b.addEventListener('click',()=>{current=i;update();dialog.showModal()});$('.hotspots').append(b)});$('#close-dialog').addEventListener('click',()=>dialog.close());$('#previous').addEventListener('click',()=>{current=(current+views.length-1)%views.length;update()});$('#next').addEventListener('click',()=>{current=(current+1)%views.length;update()});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('#next').click();if(e.key==='ArrowLeft')$('#previous').click()});
// All regions use the original 1920 × 23906 PDF coordinate system.
// Only temporary reveal masks animate; no source pixels, layout, or spacing change.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const motionStage=document.createElement('div');motionStage.className='motion-stage';motionStage.setAttribute('aria-hidden','true');$('#showcase').append(motionStage);
const regions=[
// Overview and research: separate the headline, supporting copy and chart rhythm.
[630,1610,670,120,'rise','#ffffff',0],[650,1780,630,95,'rise','#ffffff',120],
[95,3180,255,110,'rise','#191919',0],[1135,3185,590,100,'rise','#191919',140],
[0,3520,1144,116,'wipe','#191919',0],[0,3695,917,116,'wipe','#191919',100],[0,3870,578,116,'wipe','#191919',200],
// Personas: gentle focus rather than blank masks over photographic backgrounds.
[100,4700,470,305,'soft','transparent',0],[640,4730,1055,260,'soft','transparent',120],
[95,6595,390,300,'soft','transparent',0],[630,6635,1040,240,'soft','transparent',120],
[500,7690,925,100,'rise','#191919',0],
// Individual concept words appear in the source's existing positions.
[700,8650,560,240,'rise','#191919',0],[405,8885,1140,230,'rise','#191919',0],
[345,9115,1265,235,'rise','#191919',0],[605,9370,750,235,'rise','#191919',0],
[1015,10425,460,165,'rise','#191919',0],
[30,10730,600,820,'soft','transparent',0],[660,10730,600,820,'soft','transparent',100],[1290,10730,600,820,'soft','transparent',200],
[90,12030,520,165,'rise','#191919',0],
[0,12330,1920,110,'wipe','#191919',0],[0,12440,1920,110,'wipe','#191919',80],[0,12550,1920,110,'wipe','#191919',160],[0,12660,1920,110,'wipe','#191919',240],
[90,12960,560,210,'rise','#191919',0],[745,12960,680,210,'rise','#191919',100],[1520,12960,330,210,'rise','#191919',200],
[190,13825,1590,260,'wipe','#191919',0],
[0,14655,1920,1000,'soft','transparent',0],
// Screen titles and displays reveal independently, retaining source positions.
[1030,16235,760,155,'rise','#ffffff',0],
[1030,16420,890,430,'screen','#ffffff',120],
[90,17280,1070,150,'rise','#ffffff',0],[0,17500,1700,410,'screen','#ffffff',100],
[585,18240,650,155,'rise','#ffffff',0],[0,18430,1700,415,'screen','#ffffff',100],
[90,19280,1120,150,'rise','#ffffff',0],[0,19470,1700,415,'screen','#ffffff',100],
[335,20305,1330,155,'rise','#ffffff',0],[0,20510,1700,415,'screen','#ffffff',100],
[90,21510,1130,155,'rise','#ffffff',0],[0,21700,1700,415,'screen','#ffffff',100]
];
const motionNodes=regions.map(([x,y,w,h,effect,color,delay])=>{const el=document.createElement('div');el.className='motion-region';el.dataset.effect=effect;el.style.cssText=`left:${x/1920*100}%;top:${y/23906*100}%;width:${w/1920*100}%;height:${h/23906*100}%;--curtain-color:${color};--delay:${delay}ms`;const cover=document.createElement('div');cover.className='motion-curtain';el.append(cover);if(effect==='screen'){const sheen=document.createElement('div');sheen.className='screen-sheen';el.append(sheen)}motionStage.append(el);return el});
let motionEnabled=!reducedMotion.matches;try{if(localStorage.getItem('ride-set-motion')==='off')motionEnabled=false}catch{}
const motionButton=document.createElement('button');motionButton.id='motion-toggle';motionButton.textContent='모션';motionButton.setAttribute('aria-label','스크롤 모션');$('.tools').insertBefore(motionButton,$('#contents'));
function setMotion(){document.body.classList.toggle('motion-disabled',!motionEnabled);motionButton.setAttribute('aria-pressed',motionEnabled);motionNodes.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<0){el.classList.add('done');el.classList.remove('play')}})}
const revealObserver=new IntersectionObserver(entries=>{entries.forEach(({target:el,isIntersecting,boundingClientRect:r})=>{if(isIntersecting){el.classList.remove('done','settled');el.classList.add('play')}else if(r.top>innerHeight){el.classList.remove('play','done','settled')}else if(r.bottom<0){el.classList.remove('play');el.classList.add('done')}})},{threshold:0,rootMargin:'0px 0px -7% 0px'});
motionNodes.forEach(el=>{revealObserver.observe(el);el.addEventListener('animationend',()=>el.classList.add('settled'))});motionButton.addEventListener('click',()=>{motionEnabled=!motionEnabled;setMotion();try{localStorage.setItem('ride-set-motion',motionEnabled?'on':'off')}catch{}});reducedMotion.addEventListener('change',()=>{motionEnabled=!reducedMotion.matches;setMotion()});setMotion();
