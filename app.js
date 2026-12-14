{
const $=s=>document.querySelector(s);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const STATIC=true;
/* Tal's Google Apps Script web app (ends in /exec). Empty = the email form stays hidden. */
const SIGNUP_URL='';

/* ---------- dialog ---------- */
const dlg=$('#soon');
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-pre]');if(!b)return;
 $('#soon-p').textContent=b.dataset.pre+(typeof STATIC!=='undefined'&&STATIC?' מגיע בקרוב. ההזמנות המוקדמות עוד לא פתוחות, ואין כאן תשלום.':' מגיע בקרוב. ההזמנות המוקדמות עוד לא פתוחות ואין כאן תשלום, אבל אפשר להשאיר אימייל ולקבל הודעה כשנפתח.');
 try{dlg.showModal()}catch(_){dlg.setAttribute('open','')}
});
$('#soon-x').addEventListener('click',()=>{try{dlg.close()}catch(_){dlg.removeAttribute('open')}});

/* ---------- product data ---------- */
const COLORS={gry:['אפור','#74767c'],yel:['צהוב','#ffd400'],wh:['לבן','#f4f2ec'],tom:['אדום עגבנייה','#ff5a36'],blk:['שחור','#1c1c24'],cob:['אדום','#c8101b']};
const P=[
 {id:'doll',name:'בובת גל',desc:'בובה רכה בגובה 22 ס״מ, לפי התמונה של גל בפליז: השיער הגלי, החיוך והקפוצ\'ון. הצבע הוא של הקפוצ\'ון.',price:149,colors:['gry','blk','wh','yel']},
 {id:'hat',name:'כובע גל',desc:'כובע שש פאנלים מטוויל כותנה, רקמת GAL תפוחה בחזית ומצחייה מעוקלת עם שש שורות תפרים.',price:89,colors:['tom','yel','wh','blk','cob']},
 {id:'shirt',name:'חולצת גל',desc:'כותנה עבה, הדפס GAL גדול מלפנים וגל קטן על הגב, צווארון מצולע ותפר כפול בשוליים.',price:119,colors:['wh','yel','tom','blk'],sizes:['S','M','L','XL','XXL']},
 {id:'jacket',name:"ג'קט גל",desc:'בומבר מניילון מבריק, צווארון ושרוולים מצולעים עם פסים, רוכסן מתכת ו-GAL ענק על הגב.',price:249,colors:['blk','cob','tom'],sizes:['S','M','L','XL','XXL']},
 {id:'pants',name:'מכנסי גל',desc:'מכנסי טרנינג מפליז רך, שרוך במותן, גומי בקרסול ו-GAL קטן על הירך.',price:139,colors:['gry','blk','cob'],sizes:['S','M','L','XL']},
 {id:'shoes',name:'נעלי גל',desc:'סניקרס מעור, סוליית גומי לבנה עם פס צבעוני ו-GAL על שני הצדדים.',price:299,colors:['wh','blk','yel'],sizes:['38','39','40','41','42','43','44','45']},
 {id:'boxers',name:'בוקסר גל',desc:'בוקסר מכותנה נמתחת עם גומי GAL GAL GAL במותן.',price:49,colors:['blk','cob','tom'],sizes:['S','M','L','XL']},
 {id:'briefs',name:'תחתוני גל משולשים',desc:'תחתונים משולשים מכותנה, עם גומי GAL במותן ושוליים תואמים ברגליים.',price:39,colors:['wh','blk','yel'],sizes:['S','M','L','XL']}
];
const state={doll:'gry',hat:'cob',shirt:'wh',jacket:'blk',pants:'gry',shoes:'wh',boxers:'blk',briefs:'wh'};
const size={};P.forEach(p=>{if(p.sizes)size[p.id]=p.sizes[Math.floor(p.sizes.length/2)]});

$('#cards').innerHTML=P.map(p=>`
 <article class="card" id="card-${p.id}">
  <div class="pic"><b class="mono" aria-hidden="true">GAL</b><img id="img-${p.id}" alt="${p.name} בתלת מימד"></div>
  <div class="in">
   <h3>${p.name}</h3><p>${p.desc}</p>
   <div class="sw" role="group" aria-label="צבע">${p.colors.map(c=>`<button type="button" data-p="${p.id}" data-c="${c}" style="background:${COLORS[c][1]}" aria-label="${COLORS[c][0]}" aria-pressed="${state[p.id]===c}"></button>`).join('')}</div>
   ${p.sizes?`<div class="sizes" role="group" aria-label="מידה">${p.sizes.map(s=>`<button type="button" data-p="${p.id}" data-s="${s}" aria-pressed="${size[p.id]===s}">${s}</button>`).join('')}</div>`:''}
   <div class="buy"><strong>₪${p.price}</strong><button class="btn" type="button" data-pre="${p.name}">להזמנה מוקדמת</button></div>
  </div>
 </article>`).join('');

let onColor=null;
document.querySelectorAll('.sw button').forEach(b=>b.addEventListener('click',()=>{
 const k=b.dataset.p;state[k]=b.dataset.c;
 b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 if(onColor)onColor(k);
}));
document.querySelectorAll('.sizes button').forEach(b=>b.addEventListener('click',()=>{
 size[b.dataset.p]=b.dataset.s;b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
}));

/* ---------- early-access email list (kept in the page's database; only Tal and editors can read it) ---------- */
let pick='הקולקציה של גל';
document.addEventListener('click',e=>{const b=e.target.closest('[data-pre]');if(b)pick=b.dataset.pre});
$('#soon-go').addEventListener('click',()=>{try{dlg.close()}catch(_){dlg.removeAttribute('open')}$('#pre').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>$('#em').focus({preventScroll:true}),RM?0:600)});
const form=$('#join'),msg=$('#join-msg'),em=$('#em'),sendB=$('#join-b');
if(STATIC&&!SIGNUP_URL){form.hidden=true;$('#soon-go').hidden=true;$('.fine').textContent='רשימת ההמתנה באימייל תיפתח כאן בקרוב.';$('#soon-p').dataset.static='1'}
else if(STATIC){$('.fine').textContent='האימייל נשמר רק כדי לעדכן אתכם על ההזמנות של גל. מיד אחרי ההרשמה יגיע אליכם מייל עם המקום שלכם בתור.'}
let dbP=null;const getDb=()=>dbP||(dbP=(window.claude&&claude.use?Promise.race([claude.use('db'),new Promise(r=>setTimeout(()=>r(null),15000))]):Promise.resolve(null)).catch(()=>null));
form.addEventListener('submit',async e=>{
 e.preventDefault();const v=em.value.trim();
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||v.length>254){msg.textContent='האימייל לא נראה תקין. בדקו אותו ונסו שוב.';msg.dataset.s='err';em.focus();return}
 sendB.disabled=true;msg.dataset.s='';msg.textContent='שומר…';
 try{if(STATIC){
   const hp=$('#hp-site'),ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),20000);
   const r=await fetch(SIGNUP_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({email:v,item:pick.slice(0,60),website:hp?hp.value:''}),signal:ctl.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   clearTimeout(t);const j=await r.json();
   if(!j||!j.ok){if(j&&j.error==='bad_email'){msg.textContent='האימייל לא נראה תקין. בדקו אותו ונסו שוב.';msg.dataset.s='err';return}throw new Error('fail')}
   const n=Number(j.place)|0;form.reset();msg.dataset.s='ok';
   msg.textContent=j.again?('אתם כבר ברשימה'+(n?', במקום '+n:'')+'.'):('נרשמתם'+(n?'! המקום שלכם בתור: '+n:'!')+'. שלחנו לכם מייל, תבדקו גם בקידומי מכירות.');return}
  const db=await getDb();if(!db)throw new Error('nodb');
  const user=await claude.use('user');const id=user&&await user.id();if(!id)throw new Error('nouser');
  await db.doc('signups/'+id).set({email:v,item:pick.slice(0,60),at:Date.now()});
  form.reset();msg.dataset.s='ok';msg.textContent='נרשמת! כשההזמנות של גל ייפתחו, תקבלו מייל.'}
 catch(err){msg.dataset.s='err';msg.textContent='לא הצלחתי לשמור את האימייל כאן. שלחו אותו ישירות לטל, והוא יוסיף אתכם.'}
 finally{sendB.disabled=false}
});

/* the owner (Tal) sees the waiting list right under the form */
(async()=>{try{if(!window.claude||!claude.use)return;const user=await claude.use('user');if(!user||!(await user.isOwner()))return;
 const db=await getDb();if(!db)return;const box=$('#owner-list'),ul=box.querySelector('ul'),cnt=box.querySelector('b');box.hidden=false;
 db.collection('signups').onSnapshot(snap=>{const rows=snap.docs.map(d=>d.data()).filter(r=>r&&typeof r.email==='string').sort((a,b)=>(b.at||0)-(a.at||0));
  cnt.textContent=rows.length;ul.replaceChildren(...rows.map(r=>{const li=document.createElement('li'),e=document.createElement('span'),i=document.createElement('small');
   e.textContent=r.email;i.textContent=(typeof r.item==='string'?r.item:'')+(r.at?' · '+new Date(r.at).toLocaleDateString('he-IL'):'');li.append(e,i);return li}))},()=>{})}catch(e){}})();

/* background edit video behind the 3D stage: muted, only while the stage is on screen; still frame for reduced motion */
const bgv=$('#bgv');
if(bgv){if(RM){bgv.removeAttribute('src');bgv.load()}else if('IntersectionObserver' in window){new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)bgv.play().catch(()=>{});else bgv.pause()}),{threshold:0}).observe($('.stage'))}else bgv.play().catch(()=>{})}
/* slow drift of the photo collage */
const tiles=$('#bg .tiles');
if(tiles&&!RM){let tk=false;addEventListener('scroll',()=>{if(tk)return;tk=true;requestAnimationFrame(()=>{tiles.style.transform='rotate(-4deg) translateY('+(-Math.min(scrollY*.02,innerHeight*.05))+'px)';tk=false})},{passive:true})}
/* autoplay the edits (muted) while they are on screen */
if(!RM&&'IntersectionObserver' in window){const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.play().catch(()=>{})}else v.pause()}),{threshold:.5});document.querySelectorAll('.vids video').forEach(v=>vio.observe(v))}

if(window.THREE){
const T=THREE,TAU=Math.PI*2;

/* ---------- colour helpers ---------- */
const lum=hex=>{const c=new T.Color(hex);return .2126*c.r+.7152*c.g+.0722*c.b};
const inkFor=hex=>{const c=new T.Color(hex);return (c.r>.45&&c.g<.4&&c.b<.4)?'#ffffff':'#e1121b'};
const shade=(hex,k)=>'#'+new T.Color(hex).multiplyScalar(k).getHexString();
const thread=hex=>lum(hex)>.45?shade(hex,.6):'#'+new T.Color(hex).lerp(new T.Color(0xffffff),.32).getHexString();

/* ---------- procedural texture kit ---------- */
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const fr=x=>x-Math.floor(x);
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
function vn(x,y,P){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),m=a=>((a%P)+P)%P;
 const a=hash(m(xi),m(yi)),b=hash(m(xi+1),m(yi)),c=hash(m(xi),m(yi+1)),d=hash(m(xi+1),m(yi+1));return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
function nrmFromH(H,w,h,str,wrap){
 const c=mk(w,h),g=c.getContext('2d'),img=g.createImageData(w,h),D=img.data;
 const at=(x,y)=>{if(wrap){x=(x+w)%w;y=(y+h)%h}else{x=x<0?0:x>w-1?w-1:x;y=y<0?0:y>h-1?h-1:y}return H[y*w+x]};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const nx=(at(x-1,y)-at(x+1,y))*str,ny=(at(x,y+1)-at(x,y-1))*str,L=Math.hypot(nx,ny,1),i=(y*w+x)*4;
  D[i]=(nx/L*.5+.5)*255;D[i+1]=(ny/L*.5+.5)*255;D[i+2]=(1/L*.5+.5)*255;D[i+3]=255}
 g.putImageData(img,0,0);const t=new T.CanvasTexture(c);if(wrap)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
function nrmTile(fn,str,S=256){const H=new Float32Array(S*S);for(let y=0;y<S;y++)for(let x=0;x<S;x++)H[y*S+x]=fn(x/S,y/S);return nrmFromH(H,S,S,str,true)}
const NT={
 knit:nrmTile((x,y)=>{const fx=fr(x*24),fy=fr(y*32+(fx<.5?fx:1-fx)*.9);return Math.pow(Math.sin(Math.PI*fx),.7)*(.6+.4*Math.sin(TAU*fy))+.25*vn(x*64,y*64,64)},2.2),
 twill:nrmTile((x,y)=>.5+.5*Math.sin(TAU*(x*28+y*28))+.3*vn(x*48,y*48,48),1.8),
 rib:nrmTile((x,y)=>Math.pow(Math.sin(Math.PI*fr(x*20)),1.5)+.1*vn(x*32,y*32,32),3.5),
 nylon:nrmTile((x,y)=>.35*vn(x*10,y*10,10)+((fr(x*14)<.05||fr(y*14)<.05)?.35:0)+.08*vn(x*90,y*90,90),2),
 leather:nrmTile((x,y)=>Math.pow(vn(x*22,y*22,22),2)*.8+.2*vn(x*60,y*60,60),2.4),
 fleece:nrmTile((x,y)=>.6*vn(x*40,y*40,40)+.4*vn(x*96,y*96,96),2.6),
 skin:nrmTile((x,y)=>.5*vn(x*30,y*30,30)+.5*vn(x*80,y*80,80),.8),
 hair:nrmTile((x,y)=>.6*Math.sin(TAU*(x*60+vn(x*4,y*4,4)*3))+.4*vn(x*120,y*6,120),2.6)
};
const nrm=(n,rx,ry=rx)=>{const t=NT[n].clone();t.repeat.set(rx,ry);t.needsUpdate=true;return t};
const HEATH=(()=>{const c=mk(256,256),g=c.getContext('2d'),im=g.createImageData(256,256);for(let i=0;i<im.data.length;i+=4){const v=Math.random()<.5?0:255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.random()*42}g.putImageData(im,0,0);return c})();
function speckle(g,w,h,a){g.globalAlpha=a;for(let y=0;y<h;y+=256)for(let x=0;x<w;x+=256)g.drawImage(HEATH,x,y);g.globalAlpha=1}
function base(g,w,h,hex,heather=1){g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle=hex;g.fillRect(0,0,w,h);speckle(g,w,h,heather)}
function txt(g,word,cx,cy,hPx,kx,color,o={}){
 const font=o.font||'"Rubik Mono One"',wt=o.wt||'400',maxW=o.maxW||1e9;
 g.save();g.translate(cx,cy);g.scale(kx,1);g.direction=o.dir||'ltr';g.textAlign='center';g.textBaseline='middle';g.fillStyle=color;
 let fs=hPx;g.font=`${wt} ${fs}px ${font},Rubik,sans-serif`;
 while(g.measureText(word).width*kx>maxW&&fs>8){fs-=4;g.font=`${wt} ${fs}px ${font},Rubik,sans-serif`}
 g.fillText(word,0,fs*.04);g.restore()}
function stitch(g,pts,color,w=2.5,dash=[7,5]){g.save();g.strokeStyle=color;g.lineWidth=w;g.setLineDash(dash);g.lineCap='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.restore()}
function cmap(w,h,draw){const c=mk(w,h),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=T.RepeatWrapping;t.userData.draw=hex=>{draw(c.getContext('2d'),w,h,hex);t.needsUpdate=true};return t}
function boxBlur(A,w,h,r){const B=new Float32Array(A.length),n=2*r+1,cl=(v,m)=>v<0?0:v>m?m:v;
 for(let y=0;y<h;y++){const o=y*w;let s=0;for(let x=-r;x<=r;x++)s+=A[o+cl(x,w-1)];for(let x=0;x<w;x++){B[o+x]=s/n;s+=A[o+cl(x+r+1,w-1)]-A[o+cl(x-r,w-1)]}}
 for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=B[cl(y,h-1)*w+x];for(let y=0;y<h;y++){A[y*w+x]=s/n;s+=B[cl(y+r+1,h-1)*w+x]-B[cl(y-r,h-1)*w+x]}}
 return A}

/* ---------- geometry kit ---------- */
function surf(nu,nv,fn,weld=true){
 const n=(nu+1)*(nv+1),pos=new Float32Array(n*3),uv=new Float32Array(n*2),idx=[],p=new T.Vector3();let k=0;
 for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){fn(i/nu,j/nv,p);pos[k*3]=p.x;pos[k*3+1]=p.y;pos[k*3+2]=p.z;uv[k*2]=i/nu;uv[k*2+1]=j/nv;k++}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;idx.push(a,b,c,b,d,c)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('uv',new T.BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
 if(weld){const N=geo.attributes.normal;for(let j=0;j<=nv;j++){const a=j*(nu+1),b=a+nu,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),L=Math.hypot(x,y,z)||1;N.setXYZ(a,x/L,y/L,z/L);N.setXYZ(b,x/L,y/L,z/L)}}
 return geo}
function folds(n=7,kmax=7){const w=[];for(let i=0;i<n;i++)w.push([1+Math.floor(Math.random()*kmax),Math.random()*TAU,Math.random()*2-1,.4+Math.random()*.6,1+Math.random()*3]);
 return (u,v)=>{let s=0;for(const [k,p,t,a,f] of w)s+=a*Math.sin(k*u*TAU+p+t*v*f);return s/n*1.6}}
function cloth(map,nm,o={}){
 return new T.MeshPhysicalMaterial({color:0xffffff,map,normalMap:nm,normalScale:new T.Vector2(o.ns??.6,o.ns??.6),roughness:o.rough??.9,metalness:0,sheen:o.sheen??.8,sheenRoughness:o.sheenR??.55,sheenColor:new T.Color(0xffffff),clearcoat:o.clear||0,clearcoatRoughness:.45});
}
const innerMat=nm=>new T.MeshStandardMaterial({color:0x777777,roughness:1,normalMap:nm||null,side:T.BackSide});
function tint(mats,hex,inner){mats.forEach(m=>{if(m.sheenColor)m.sheenColor.set(hex).lerp(new T.Color(0xffffff),.35)});(inner||[]).forEach(m=>m.color.set(shade(hex,.5)))}
function piece(geo,outer,inner){const g=new T.Group(),a=new T.Mesh(geo,outer);a.castShadow=a.receiveShadow=true;g.add(a);if(inner){const b=new T.Mesh(geo,inner);b.receiveShadow=true;g.add(b)}return g}
function mesh(geo,m,x=0,y=0,z=0,parent){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;if(parent)parent.add(o);return o}
function bar(a,b,r,m,parent){const d=new T.Vector3().subVectors(b,a),L=d.length(),o=mesh(new T.CylinderGeometry(r,r,L,10),m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());parent.add(o);return o}
const metal=new T.MeshStandardMaterial({color:0xd5d8e0,metalness:1,roughness:.28});

/* ---------- T-shirt and bomber jacket ---------- */
function makeTop(o){
 const J=!!o.jacket,g=new T.Group();
 const hem=-1,yS=J?.62:.6,rxB=J?.78:.7,rzB=J?.46:.38,neck=J?.28:.25,vb=.8;
 const fb=folds(8,6),fw=folds(5,3);
 const tor=(u,v,p)=>{
  const th=(u-.5)*TAU,s=Math.sin(th),c=Math.cos(th),t=Math.min(v/vb,1);
  let rx=rxB*(1-.035*Math.sin(t*Math.PI)),rz=rzB*(1-.035*Math.sin(t*Math.PI)),y;
  if(J&&v<.09){const k=.93+.07*(v/.09);rx*=k;rz*=k}
  if(v<=vb)y=hem+(yS-hem)*t;
  else{const q=(v-vb)/(1-vb),a=Math.sin(q*Math.PI/2),b=1-Math.cos(q*Math.PI/2),ny=(J?.9:.88)-(J?.04:.11)*Math.pow(Math.max(0,c),2);
   y=yS+(ny-yS)*a;rx+=(neck-rx)*b;rz+=(neck*.8-rz)*b}
  const amp=(J?.028:.016)*(1-.5*v)+(J?.008:0);
  const f=fb(u,v)*amp+(!J&&v<.12?.004*Math.sin(v*120+u*30):0)+(J?.012*Math.sin(v*40+fw(u,v)*3)*(v<.3?1:.3):0);
  p.set(s*(rx+f),y+(J?0:.012*Math.sin(th*3+1)*(1-v)),c*(rz+f));
 };
 const W=1024,H=1024,uU=rxB*TAU,uV=(yS-hem)/vb,kx=(uV/H)/(uU/W),maxW=.9*W/uU;
 const bodyMap=cmap(W,H,(c,w,h,hex)=>{
  base(c,w,h,hex,J?.12:.6);const th=thread(hex),ink=inkFor(hex),sd=shade(hex,.8);
  [.25,.75].forEach(u=>{c.strokeStyle=sd;c.lineWidth=3;c.beginPath();c.moveTo(u*w,h);c.lineTo(u*w,0);c.stroke()});
  if(!J){
   txt(c,'GAL',w*.5,h*.4,190,kx,ink,{maxW});
   [0,1].forEach(x=>txt(c,'גל',x*w,h*.3,150,kx,ink,{font:'Rubik',wt:'900',dir:'rtl'}));
   speckle(c,w,h,.45);
   stitch(c,[[0,h*.988],[w,h*.988]],th);stitch(c,[[0,h*.975],[w,h*.975]],th);
  }else{
   const zx=w*.5;c.fillStyle=shade(hex,.7);c.fillRect(zx-14,0,28,h);
   for(let y=0;y<h;y+=7){c.fillStyle=y%14?'#d7d9e0':'#9a9eab';c.fillRect(zx-6,y,12,4)}
   stitch(c,[[zx-20,0],[zx-20,h]],th,2,[6,4]);stitch(c,[[zx+20,0],[zx+20,h]],th,2,[6,4]);
   [[.5-.17,1],[.5+.17,-1]].forEach(([u,s])=>{c.strokeStyle=shade(hex,.45);c.lineWidth=6;c.beginPath();c.moveTo(u*w-s*10,h*.78);c.lineTo(u*w+s*12,h*.64);c.stroke()});
   const px=w*.575,py=h*.34;c.fillStyle=ink;c.fillRect(px-26,py-32,52,64);txt(c,'GAL',px,py,34,kx,hex,{maxW:44});
   stitch(c,[[px-22,py-28],[px+22,py-28],[px+22,py+28],[px-22,py+28],[px-22,py-28]],thread(ink),1.6,[4,3]);
   [0,1].forEach(x=>{txt(c,'GAL',x*w,h*.44,230,kx,ink,{maxW:maxW*1.1});txt(c,'אגדה',x*w,h*.57,90,kx,ink,{font:'Rubik',wt:'900',dir:'rtl'})});
  }
 });
 const bodyMat=J?cloth(bodyMap,nrm('nylon',10),{rough:.42,sheen:.45,sheenR:.3,ns:.25,clear:.3}):cloth(bodyMap,nrm('knit',26),{rough:.92,sheen:.7,sheenR:.6,ns:.55});
 const bodyIn=innerMat(nrm(J?'nylon':'knit',J?10:26));
 g.add(piece(surf(144,96,tor),bodyMat,bodyIn));
 // neck rib / collar
 const bandMap=cmap(512,128,(c,w,h,hex)=>{base(c,w,h,hex,.3);if(J){c.fillStyle=inkFor(hex);c.fillRect(0,h*.3,w,h*.1);c.fillRect(0,h*.6,w,h*.1)}});
 const bandMat=cloth(bandMap,nrm('rib',40,1),{rough:.9,sheen:.6,ns:.8}),bandIn=innerMat(nrm('rib',40,1));
 g.add(piece(surf(144,8,(u,v,p)=>{tor(u,1,p);const k=1-.05*v;p.x*=k;p.z*=k;p.y+=v*(J?.12:.05)}),bandMat,bandIn));
 if(J){
  g.add(piece(surf(144,8,(u,v,p)=>{tor(u,0,p);p.x*=.965;p.z*=.965;p.y=hem-.13+v*.15}),bandMat,bandIn));
  const pp=new T.Vector3();tor(.5,.96,pp);
  const pull=mesh(new T.BoxGeometry(.035,.1,.012),metal,pp.x,pp.y-.03,pp.z+.03);g.add(pull);
 }
 // sleeves
 const L=J?1.18:.44,r0=J?.27:.24,r1=J?.19:.21,ff=folds(6,5);
 const slMap=cmap(512,256,(c,w,h,hex)=>{base(c,w,h,hex,J?.12:.6);if(!J){stitch(c,[[0,h*.06],[w,h*.06]],thread(hex));stitch(c,[[0,h*.08],[w,h*.08]],thread(hex))}});
 const slMat=J?cloth(slMap,nrm('nylon',6,8),{rough:.42,sheen:.45,sheenR:.3,ns:.25,clear:.3}):cloth(slMap,nrm('knit',12,6),{rough:.92,sheen:.7,sheenR:.6,ns:.55});
 const slIn=innerMat(nrm(J?'nylon':'knit',8));
 const slGeo=surf(64,J?60:20,(u,v,p)=>{const th=u*TAU,c=Math.cos(th),s=Math.sin(th),r=r0+(r1-r0)*v;
  const f=ff(u,v)*(J?.025:.012)+(J?.018*Math.sin(v*48+u*6)*Math.exp(-Math.pow((v-.55)/.18,2)):0);
  p.set(v*L,-c*(r+f),-s*(r+f)*.92)});
 const cuffGeo=J?surf(64,6,(u,v,p)=>{const th=u*TAU,r=r1*.9;p.set(L-.02+v*.15,-Math.cos(th)*r,-Math.sin(th)*r*.92)}):null;
 const ang=J?1.12:.62,rx0=J?.6:.55;
 [-1,1].forEach(k=>{const s=new T.Group();s.position.set(k*rx0,.5,0);s.rotation.z=-k*ang;s.scale.x=k;s.add(piece(slGeo,slMat,slIn));if(J)s.add(piece(cuffGeo,bandMat,bandIn));g.add(s)});
 return {g,set(hex){bodyMap.userData.draw(hex);bandMap.userData.draw(hex);slMap.userData.draw(hex);tint([bodyMat,bandMat,slMat],hex,[bodyIn,bandIn,slIn])}};
}

/* ---------- 6-panel cap ---------- */
function makeHat(){
 const g=new T.Group(),R0=.6,cf=folds(5,4);
 const crown=(u,v,p,off=0)=>{const th=(u-.5)*TAU,ph=v*Math.PI/2,cp=Math.cos(ph),m=th/(TAU/6),ds=Math.abs(m-Math.round(m))*(TAU/6);
  const gr=.006*Math.exp(-Math.pow((ds*cp*R0)/.01,2)),r=R0-gr+off+cf(u,v)*.002*(1-v),front=Math.max(0,Math.cos(th));
  p.set(Math.sin(th)*cp*r,Math.sin(ph)*r*(.74+.1*front*cp)+.02,Math.cos(th)*cp*r*1.06)};
 const crownMap=cmap(1024,512,(c,w,h,hex)=>{base(c,w,h,hex,.35);const th=thread(hex);
  for(let k=0;k<=6;k++){const x=k/6*w;[-7,7].forEach(o=>stitch(c,[[x+o,h],[x+o*.3,h*.05]],th,2,[6,4]));
   if(k<6){const ex=(k+.5)/6*w,ey=h*.28;c.fillStyle=th;c.beginPath();c.arc(ex,ey,8,0,TAU);c.fill();c.fillStyle='#0b0b10';c.beginPath();c.arc(ex,ey,3.5,0,TAU);c.fill()}}
  stitch(c,[[0,h*.97],[w,h*.97]],th,2,[6,4]);stitch(c,[[0,h*.94],[w,h*.94]],th,2,[6,4])});
 const crownMat=cloth(crownMap,nrm('twill',18,6),{rough:.85,sheen:.6,ns:.5}),crownIn=innerMat(nrm('twill',18,6));
 g.add(piece(surf(144,48,crown),crownMat,crownIn));
 // raised embroidery on the front panels
 const EW=1024,EH=384,e0=-.8,e1=.8,v0=.12,v1=.55,em=mk(EW,EH),emT=new T.CanvasTexture(em);emT.colorSpace=T.SRGBColorSpace;emT.anisotropy=8;
 const emMat=new T.MeshPhysicalMaterial({map:emT,transparent:true,roughness:.5,sheen:1,sheenRoughness:.3,sheenColor:new T.Color(0xffffff),depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
 let emN=null;
 function drawEmb(hex){const c=em.getContext('2d');c.clearRect(0,0,EW,EH);txt(c,'GAL',EW/2,EH*.52,EH*.62,.98,inkFor(hex),{maxW:EW*.8});
  c.save();c.globalCompositeOperation='source-atop';c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=2;for(let x=-EH;x<EW;x+=7){c.beginPath();c.moveTo(x,EH);c.lineTo(x+EH*.6,0);c.stroke()}c.restore();emT.needsUpdate=true;
  const D=c.getImageData(0,0,EW,EH).data,Hh=new Float32Array(EW*EH);
  for(let i=0;i<EW*EH;i++){const a=D[i*4+3]/255,x=i%EW,y=(i/EW)|0;Hh[i]=a*(1+.12*Math.sin((x-y*.6)*.9))}
  boxBlur(Hh,EW,EH,2);if(emN)emN.dispose();emN=nrmFromH(Hh,EW,EH,4,false);emMat.normalMap=emN;emMat.needsUpdate=true}
 const patch=new T.Mesh(surf(64,24,(u,v,p)=>crown(.5+(e0+u*(e1-e0))/TAU,v0+v*(v1-v0),p,.005),false),emMat);g.add(patch);
 // curved brim built as surfaces (top, underside, edge)
 const brimP=(u,v,p,dy=0)=>{const ph=u*Math.PI,ix=Math.cos(ph)*R0*.99,iz=Math.sin(ph)*R0*1.06*.99,ox=Math.cos(ph)*.63,oz=Math.sin(ph)*1.02;
  const x=ix+(ox-ix)*v,z=iz+(oz-iz)*v;p.set(x,.02+dy-.32*x*x*Math.min(1,v*1.6)-.07*Math.max(0,z-.6),z)};
 const brimMap=cmap(512,256,(c,w,h,hex)=>{base(c,w,h,hex,.35);const th=thread(hex);[.96,.86,.76,.66,.56,.46].forEach(v=>stitch(c,[[0,(1-v)*h],[w,(1-v)*h]],th,2,[6,4]))});
 const brimMat=cloth(brimMap,nrm('twill',14,4),{rough:.85,sheen:.6,ns:.5}),underMat=cloth(brimMap,nrm('twill',14,4),{rough:.9,sheen:.5,ns:.5});underMat.color.set(0x9a9a9a);
 g.add(mesh(surf(64,12,(u,v,p)=>brimP(u,v,p),false),brimMat));
 g.add(mesh(surf(64,12,(u,v,p)=>brimP(1-u,v,p,-.024),false),underMat));
 g.add(mesh(surf(64,2,(u,v,p)=>brimP(u,1,p,-.024*v),false),brimMat));
 const btnMat=cloth(null,nrm('twill',2),{rough:.85,sheen:.6,ns:.5});
 const btn=mesh(new T.SphereGeometry(.055,20,12),btnMat,0,.47,0,g);btn.scale.y=.5;
 const sweat=mesh(new T.TorusGeometry(.592,.018,8,64),new T.MeshStandardMaterial({color:0x2a2a30,roughness:.95}),0,.035,0,g);sweat.rotation.x=Math.PI/2;sweat.scale.y=1.06;
 mesh(new T.BoxGeometry(.1,.045,.018),metal,0,.08,-.64,g);
 return {g,set(hex){crownMap.userData.draw(hex);brimMap.userData.draw(hex);btnMat.color.set(hex);drawEmb(hex);tint([crownMat,brimMat,underMat,btnMat],hex,[crownIn])}};
}

/* ---------- pants (joggers) and boxers ---------- */
function makePants(o){
 const B=o.kind==='boxers',g=new T.Group(),yW=.95,yHB=.28,legTop=.5,legBot=B?-.05:-1.35,hf=folds(6,5),lf=folds(7,5);
 const fab=B?'knit':'fleece',kHip=(.55/512)/(3.27/1024);
 const hipMap=cmap(1024,512,(c,w,h,hex)=>{base(c,w,h,hex,B?.4:.9);const th=thread(hex);
  if(!B){[[.5-.2,1],[.5+.2,-1]].forEach(([u,s])=>{c.strokeStyle=shade(hex,.5);c.lineWidth=5;c.beginPath();c.moveTo(u*w,h*.08);c.lineTo(u*w+s*44,h*.62);c.stroke()});
   txt(c,'GAL',w*.6,h*.66,96,kHip,inkFor(hex));speckle(c,w,h,.5)}
  stitch(c,[[w*.5,h*.02],[w*.5,h*.75]],th,2,[6,4]);stitch(c,[[0,h*.04],[w,h*.04]],th,2,[6,4])});
 const hipMat=cloth(hipMap,nrm(fab,22,10),{rough:.95,sheen:.9,sheenR:.6,ns:.6}),hipIn=innerMat(nrm(fab,22,10));
 g.add(piece(surf(128,40,(u,v,p)=>{const th=(u-.5)*TAU,s=Math.sin(th),c=Math.cos(th),y=yHB+(yW-.1-yHB)*v,b=Math.sin(v*Math.PI);
  const rx=.52+.03*b,rz=(c<0?.37:.33)*(1+.04*b),f=hf(u,v)*.012;p.set(s*(rx+f),y,c*(rz+f))}),hipMat,hipIn));
 const legMap=cmap(512,512,(c,w,h,hex)=>{base(c,w,h,hex,B?.4:.9);if(B){stitch(c,[[0,h*.95],[w,h*.95]],thread(hex));stitch(c,[[0,h*.92],[w,h*.92]],thread(hex))}else{c.strokeStyle=shade(hex,.82);c.lineWidth=3;c.beginPath();c.moveTo(w*.25,0);c.lineTo(w*.25,h);c.moveTo(w*.75,0);c.lineTo(w*.75,h);c.stroke()}});
 const legMat=cloth(legMap,nrm(fab,10,B?6:20),{rough:.95,sheen:.9,sheenR:.6,ns:.6}),legIn=innerMat(nrm(fab,10,10));
 const legGeo=surf(64,B?16:80,(u,v,p)=>{const th=(u-.5)*TAU,s=Math.sin(th),c=Math.cos(th),y=legBot+(legTop-legBot)*v,r=B?.27-.012*(1-v):.17+.1*Math.pow(v,.8);
  let f=lf(u,v)*(B?.01:.02);if(!B)f+=.016*Math.sin(v*70+u*4)*Math.exp(-v/.12)+.012*Math.sin(v*35)*Math.exp(-Math.pow((v-.55)/.1,2));
  p.set(s*(r+f),y,c*(r+f)*.95)});
 const ribMat=cloth(null,nrm('rib',24,1),{rough:.95,sheen:.7,ns:.8}),ribIn=innerMat(nrm('rib',24,1));
 const cuffGeo=B?null:surf(48,4,(u,v,p)=>{const th=(u-.5)*TAU;p.set(Math.sin(th)*.158,legBot-.11+v*.14,Math.cos(th)*.15)});
 [-1,1].forEach(k=>{const m=new T.Group();m.position.x=k*.245;m.scale.x=k;m.add(piece(legGeo,legMat,legIn));if(cuffGeo)m.add(piece(cuffGeo,ribMat,ribIn));g.add(m)});
 const crotch=mesh(new T.SphereGeometry(1,24,16),legMat,0,.33,0,g);crotch.scale.set(.22,.14,.3);
 // waistband
 const kWB=(.14/128)/(2.8/2048);
 const wbMap=cmap(2048,128,(c,w,h,hex)=>{
  if(B){const bb=hex==='#1c1c24'?'#c8101b':'#1c1c24';base(c,w,h,bb,.2);for(let x=100;x<w;x+=256)txt(c,'GAL',x,h*.52,74,kWB,hex==='#1c1c24'?'#ffffff':'#e1121b')}
  else{base(c,w,h,shade(hex,.95),.8);[w*.5-22,w*.5+22].forEach(x=>{c.fillStyle='#c9ccd6';c.beginPath();c.arc(x,h*.62,9,0,TAU);c.fill();c.fillStyle='#111';c.beginPath();c.arc(x,h*.62,4,0,TAU);c.fill()})}});
 const wbMat=cloth(wbMap,nrm('rib',60,1),{rough:.9,sheen:.6,ns:.7}),wbIn=innerMat(nrm('rib',60,1));
 g.add(piece(surf(144,8,(u,v,p)=>{const th=(u-.5)*TAU,c=Math.cos(th);p.set(Math.sin(th)*.53,yW-.14+.15*v,c*(c<0?.38:.345))}),wbMat,wbIn));
 let strM=null;
 if(!B){strM=new T.MeshStandardMaterial({color:0xf1efe8,roughness:.85});
  [-1,1].forEach(k=>{const crv=new T.CatmullRomCurve3([new T.Vector3(k*.022,yW-.06,.36),new T.Vector3(k*.06,yW-.2,.375),new T.Vector3(k*.075,yW-.36,.37),new T.Vector3(k*.1,yW-.48,.38)]);
   mesh(new T.TubeGeometry(crv,24,.013,8,false),strM,0,0,0,g);const e=crv.getPoint(1);mesh(new T.CylinderGeometry(.016,.016,.06,10),metal,e.x,e.y-.02,e.z,g)})}
 return {g,set(hex){hipMap.userData.draw(hex);legMap.userData.draw(hex);wbMap.userData.draw(hex);ribMat.color.set(shade(hex,.92));tint([hipMat,legMat,ribMat,wbMat],hex,[hipIn,legIn,ribIn,wbIn])}};
}

/* ---------- briefs ---------- */
function makeBriefs(){
 const g=new T.Group(),yW=.55,bf=folds(5,4),yb=th=>-.42+.5*Math.pow(Math.sin(th),2);
 const F=(u,v,p)=>{const th=(u-.5)*TAU,s=Math.sin(th),c=Math.cos(th),e=1-Math.pow(1-v,2);
  const rx=.14+.36*e,rz=.06+.27*e*(c<0?1.08:1),y=yb(th)+(yW-.08-yb(th))*v,f=bf(u,v)*.006;
  p.set(s*(rx+f),y,c*(rz+f))};
 const map=cmap(1024,512,(c,w,h,hex)=>{base(c,w,h,hex,.4);stitch(c,[[w*.5,h*.1],[w*.5,h*.98]],thread(hex),2,[6,4])});
 const mat=cloth(map,nrm('knit',22,10),{rough:.92,sheen:.8,ns:.55}),inn=innerMat(nrm('knit',22,10));
 g.add(piece(surf(128,40,F),mat,inn));
 const kWB=(.12/128)/(2.7/2048);
 const wbMap=cmap(2048,128,(c,w,h,hex)=>{const bb=lum(hex)>.45?'#1c1c24':(hex==='#1c1c24'?'#c8101b':'#1c1c24');base(c,w,h,bb,.2);for(let x=100;x<w;x+=256)txt(c,'GAL',x,h*.52,70,kWB,lum(hex)>.45?hex:(hex==='#1c1c24'?'#ffffff':'#e1121b'))});
 const wbMat=cloth(wbMap,nrm('rib',60,1),{rough:.9,sheen:.6,ns:.7}),wbIn=innerMat(nrm('rib',60,1));
 g.add(piece(surf(144,8,(u,v,p)=>{const th=(u-.5)*TAU,c=Math.cos(th);p.set(Math.sin(th)*.505,yW-.1+.13*v,c*(c<0?.36:.335))}),wbMat,wbIn));
 const pts=[];const q=new T.Vector3();for(let i=0;i<64;i++){F(i/64,0,q);pts.push(q.clone())}
 const legM=new T.MeshPhysicalMaterial({color:0x1c1c24,roughness:.9,sheen:.6,sheenColor:new T.Color(0xffffff),normalMap:nrm('rib',30,1)});
 mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),128,.017,8,true),legM,0,0,0,g);
 return {g,set(hex){map.userData.draw(hex);wbMap.userData.draw(hex);legM.color.set(lum(hex)>.45?'#1c1c24':(hex==='#1c1c24'?'#c8101b':'#1c1c24'));tint([mat,wbMat],hex,[inn,wbIn])}};
}

/* ---------- sneakers ---------- */
function makeShoes(){
 const g=new T.Group(),shoe=new T.Group(),soleTop=.1;
 const spring=x=>x>.28?Math.pow(x-.28,2)*.7:0;
 const fp=(ph,s=1,dz=0)=>[.5*Math.cos(ph)*s,-((.17+.03*Math.cos(ph))*s+dz)*Math.sin(ph)];
 const top=ph=>[-.15+.2*Math.cos(ph),-.13*Math.sin(ph),.37-.05*Math.cos(ph)];
 const upF=(u,v,p)=>{const ph=u*TAU+Math.PI,[fx,fz]=fp(ph),[tx,tz,ty]=top(ph),w=Math.pow(Math.max(0,Math.cos(ph)),2);
  const a=Math.pow(Math.sin(v*Math.PI/2),1+.5*w),b=1-Math.cos(v*Math.PI/2),x=fx+(tx-fx)*b;
  p.set(x,soleTop+(ty-soleTop)*a+spring(x),fz+(tz-fz)*b)};
 const kx=(.27/512)/(2/1024);
 const upMap=cmap(1024,512,(c,w,h,hex)=>{base(c,w,h,hex,.12);const th=thread(hex),ac=inkFor(hex),sd=shade(hex,.9);
  c.fillStyle=sd;c.fillRect(w*.4,h*.35,w*.2,h*.65);
  [.4,.6].forEach(u=>stitch(c,[[u*w,h],[u*w,h*.35]],th,2,[6,4]));
  c.fillStyle=ac;c.fillRect(0,h*.25,w*.1,h*.75);c.fillRect(w*.9,h*.25,w*.1,h*.75);
  [.1,.9].forEach(u=>stitch(c,[[u*w,h],[u*w,h*.25]],th,2,[6,4]));
  [.27,.73].forEach(u=>txt(c,'GAL',u*w,h*.55,180,kx,ac,{maxW:w*.2}));
  stitch(c,[[0,h*.93],[w,h*.93]],th,2,[6,4]);
  for(let i=0;i<5;i++){const v=.6+i*.085;[.5-.045,.5+.045].forEach(u=>{c.fillStyle='#c9ccd6';c.beginPath();c.arc(u*w,(1-v)*h,6,0,TAU);c.fill();c.fillStyle='#111';c.beginPath();c.arc(u*w,(1-v)*h,2.6,0,TAU);c.fill()})}});
 const upMat=cloth(upMap,nrm('leather',8,4),{rough:.5,sheen:.2,sheenR:.5,ns:.35,clear:.12}),upIn=innerMat(null);upIn.color.set(0x2a2a32);
 shoe.add(piece(surf(128,40,upF),upMat,upIn));
 const shapeOf=(s,dz)=>{const sh=new T.Shape();for(let i=0;i<=64;i++){const [x,z]=fp(i/64*TAU,s,dz);i?sh.lineTo(x,-z):sh.moveTo(x,-z)}return sh};
 const bend=geo=>{const pa=geo.attributes.position;for(let i=0;i<pa.count;i++)pa.setY(i,pa.getY(i)+spring(pa.getX(i)));geo.computeVertexNormals();return geo};
 const soleGeo=new T.ExtrudeGeometry(shapeOf(1.05,.015),{depth:soleTop,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:3,curveSegments:8});soleGeo.rotateX(-Math.PI/2);bend(soleGeo);
 const soleMat=new T.MeshPhysicalMaterial({color:0xf4f4f2,roughness:.75,normalMap:nrm('leather',3),normalScale:new T.Vector2(.2,.2)});
 mesh(soleGeo,soleMat,0,0,0,shoe);
 const strGeo=new T.ExtrudeGeometry(shapeOf(1.07,.022),{depth:.016,bevelEnabled:false,curveSegments:8});strGeo.rotateX(-Math.PI/2);strGeo.translate(0,.042,0);bend(strGeo);
 const accM=new T.MeshPhysicalMaterial({color:0xe1121b,roughness:.5,clearcoat:.2});mesh(strGeo,accM,0,0,0,shoe);
 const cp=[];for(let i=0;i<48;i++){const [x,z,y]=top(i/48*TAU);cp.push(new T.Vector3(x,y+spring(x),z))}
 const colM=new T.MeshPhysicalMaterial({color:0xe1121b,roughness:.6,sheen:.4,sheenColor:new T.Color(0xffffff),normalMap:nrm('leather',6,1),normalScale:new T.Vector2(.3,.3)});
 mesh(new T.TubeGeometry(new T.CatmullRomCurve3(cp,true),96,.028,10,true),colM,0,0,0,shoe);
 const tongM=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.7,sheen:.5,sheenColor:new T.Color(0xffffff),side:T.DoubleSide,normalMap:nrm('knit',3),normalScale:new T.Vector2(.4,.4)});
 mesh(surf(12,12,(u,v,p)=>{const a=u*2-1;p.set(.16-v*.17+.03*a*a,.27+v*.18,a*.11*(1-.2*v))},false),tongM,0,0,0,shoe);
 mesh(new T.BoxGeometry(.05,.1,.08),colM,-.37,.43,0,shoe);
 const laceM=new T.MeshStandardMaterial({color:0xf7f7f4,roughness:.8});
 const pL=new T.Vector3(),pR=new T.Vector3();
 for(let i=0;i<5;i++){const v=.6+i*.085;upF(.5-.045,v,pL);upF(.5+.045,v,pR);pL.y+=.012;pR.y+=.012;bar(pL.clone(),pR.clone(),.012,laceM,shoe)}
 const L2=shoe.clone();L2.scale.z=-1;L2.position.set(-.08,0,-.27);shoe.position.set(.06,0,.27);g.add(shoe,L2);
 return {g,set(hex){upMap.userData.draw(hex);tongM.color.set(hex);const ac=inkFor(hex);accM.color.set(ac);colM.color.set(ac);tint([upMat,tongM],hex)}};
}

/* ---------- doll, after the photo of Gal in the grey fleece ---------- */
function makeDoll(){
 const g=new T.Group();
 const skin=new T.MeshPhysicalMaterial({color:0xf0c2a0,roughness:.55,sheen:.5,sheenRoughness:.8,sheenColor:new T.Color(0xffd6c8),normalMap:nrm('skin',2),normalScale:new T.Vector2(.25,.25)});
 const hood=cloth(null,nrm('fleece',6),{rough:.96,sheen:1,sheenR:.6,ns:.8});
 const tee=new T.MeshPhysicalMaterial({color:0x17171c,roughness:.9,sheen:.5,sheenColor:new T.Color(0x666677),normalMap:nrm('knit',4),normalScale:new T.Vector2(.5,.5)});
 const jeans=cloth(null,nrm('twill',4),{rough:.85,sheen:.3,ns:.6});jeans.color.set(0x23304f);
 const shoeM=new T.MeshPhysicalMaterial({color:0xf6f6f6,roughness:.55,clearcoat:.15,normalMap:nrm('leather',2),normalScale:new T.Vector2(.3,.3)}),soleM=new T.MeshStandardMaterial({color:0xdedede,roughness:.8});
 const hair=new T.MeshPhysicalMaterial({color:0x2c170d,roughness:.5,sheen:1,sheenRoughness:.35,sheenColor:new T.Color(0x8a5634),normalMap:nrm('hair',2),normalScale:new T.Vector2(.6,.6)});
 [-1,1].forEach(k=>{mesh(new T.CapsuleGeometry(.155,.3,6,16),jeans,k*.19,-.32,0,g);
  const sh=mesh(new T.SphereGeometry(.18,24,16),shoeM,k*.2,-.58,.08,g);sh.scale.set(1,.55,1.4);
  const so=mesh(new T.CylinderGeometry(.19,.19,.05,24),soleM,k*.2,-.66,.08,g);so.scale.set(1,1,1.45)});
 const torso=mesh(new T.CapsuleGeometry(.45,.42,10,32),hood,0,.32,0,g);torso.scale.z=.86;
 const pocket=mesh(new T.CapsuleGeometry(.11,.32,6,16),hood,0,.17,.38,g);pocket.rotation.z=Math.PI/2;pocket.scale.set(1,1,.45);
 const hoodT=mesh(new T.TorusGeometry(.29,.1,14,32),hood,0,.86,-.06,g);hoodT.rotation.x=Math.PI/2.5;
 const teeV=mesh(new T.CircleGeometry(.13,28,0,Math.PI),tee,0,.735,.356,g);teeV.scale.y=.75;teeV.rotation.x=-.55;
 [-1,1].forEach(k=>{const e=mesh(new T.TorusGeometry(.02,.008,6,14),metal,k*.12,.69,.362,g);e.rotation.x=-.45});
 const tx=cmap(1024,512,(c,w,h,hex)=>{c.clearRect(0,0,w,h);txt(c,'GAL',w/2,h/2,h*.6,1,inkFor(hex),{maxW:w*.9});speckle(c,w,h,.3)});tx.wrapS=T.ClampToEdgeWrapping;
 const chest=mesh(new T.CylinderGeometry(.462,.462,.2,32,1,true,-.5,1),new T.MeshStandardMaterial({map:tx,transparent:true,roughness:.85,depthWrite:false}),0,.42,0,g);chest.scale.z=.86;chest.castShadow=false;
 const arms=[-1,1].map(k=>{const piv=new T.Group();piv.position.set(k*.44,.58,0);piv.name=k>0?'armR':'armL';g.add(piv);
  mesh(new T.CapsuleGeometry(.145,.36,6,14),hood,0,-.24,0,piv);
  const cuff=mesh(new T.CylinderGeometry(.12,.12,.06,16),hood,0,-.5,0,piv);
  mesh(new T.SphereGeometry(.115,16,12),skin,0,-.6,0,piv);piv.rotation.z=k*.42;return piv});
 const head=new T.Group();head.position.y=1.3;head.scale.setScalar(.94);head.name='head';g.add(head);
 const face=mesh(new T.SphereGeometry(.62,48,32),skin,0,0,0,head);face.scale.set(1.03,1,.95);
 [-1,1].forEach(k=>{const ear=mesh(new T.SphereGeometry(.12,16,12),skin,k*.62,-.04,-.02,head);ear.scale.set(.55,1,.8)});
 const cap=mesh(new T.SphereGeometry(.655,48,32,0,TAU,0,Math.PI*.55),hair,0,.02,-.02,head);cap.rotation.x=-.6;cap.scale.set(1.04,1,1.02);
 // voluminous top swept up and back, short sides, a soft wave falling to his right
 [[0,.5,.3,.26,.16,.2,-.6,0],[.2,.5,.24,.22,.15,.2,-.5,-.3],[-.19,.49,.25,.22,.15,.19,-.5,.3],[.08,.62,.08,.27,.16,.26,-.3,-.1],[-.12,.6,.1,.25,.16,.24,-.3,.2],
  [.3,.4,.15,.2,.15,.2,-.3,-.6],[-.3,.38,.17,.19,.14,.19,-.3,.6],[0,.62,-.2,.3,.17,.28,.2,0],[.26,.5,-.14,.24,.15,.24,.2,-.5],[-.26,.5,-.14,.24,.15,.24,.2,.5],
  [.1,.66,.2,.22,.14,.2,-.4,-.2],[-.05,.68,-.05,.24,.14,.24,-.1,.1],[.2,.42,.4,.12,.075,.1,-.9,-.5],[.06,.47,.42,.1,.07,.1,-1,-.2]].forEach(([x,y,z,sx,sy,sz,rx,rz])=>{
  const t=mesh(new T.SphereGeometry(1,24,16),hair,x,y,z,head);t.scale.set(sx,sy,sz);t.rotation.set(rx,0,rz)});
 head.userData.featFrom=head.children.length;
 [-1,1].forEach(k=>{
  const e=mesh(new T.SphereGeometry(.075,20,14),new T.MeshPhysicalMaterial({color:0x2a160c,roughness:.15,clearcoat:1}),k*.2,.02,.565,head);e.scale.set(1,.72,.5);
  mesh(new T.SphereGeometry(.022,10,8),new T.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:.7}),k*.2+.025,.045,.6,head);
  const lid=mesh(new T.TorusGeometry(.075,.012,6,16,Math.PI),new T.MeshStandardMaterial({color:0x3a2015,roughness:.8}),k*.2,.035,.57,head);lid.scale.set(1,.7,.5);
  const b=mesh(new T.SphereGeometry(.09,16,10),new T.MeshStandardMaterial({color:0xff8f80,roughness:.7,transparent:true,opacity:.45}),k*.34,-.13,.5,head);b.scale.set(1,.6,.3);b.castShadow=false;
  const brow=mesh(new T.CapsuleGeometry(.032,.13,4,8),hair,k*.2,.16,.57,head);brow.rotation.z=Math.PI/2+k*.12});
 const nose=mesh(new T.SphereGeometry(.07,16,12),skin,0,-.05,.6,head);nose.scale.set(.9,.8,.7);
 const mouth=mesh(new T.CircleGeometry(.15,32,Math.PI,Math.PI),new T.MeshStandardMaterial({color:0x5a1f22,roughness:.6}),0,-.19,.565,head);mouth.scale.set(1,.6,1);mouth.rotation.x=-.3;
 const teeth=mesh(new T.CircleGeometry(.13,32,Math.PI,Math.PI),new T.MeshStandardMaterial({color:0xfaf7f0,roughness:.3}),0,-.193,.572,head);teeth.scale.set(1,.24,1);teeth.rotation.x=-.3;
 return {g,head,arms,skin,set(hex){hood.color.set(hex);tx.userData.draw(hex);tint([hood],hex)}};
}

/* ---------- renderer, studio light, environment ---------- */
const canvas=$('#c'),stage=$('.stage');
let R=null;try{R=new T.WebGLRenderer({canvas,antialias:true,alpha:true})}catch(e){}
if(R){
const small=innerWidth<760;
R.setPixelRatio(Math.min(devicePixelRatio,small?1.75:2));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.0;
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
function envTex(){
 const s=new T.Scene(),box=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0x1c0a0c,side:T.BackSide}));box.scale.set(16,10,16);box.position.y=3;s.add(box);
 const panel=(hex,k,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(hex).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,1,0);s.add(m)};
 panel(0xffffff,5,6,3,0,7,4);panel(0xffffff,3,3,5,-7,3,2);panel(0xffc2c2,4,2,5,7,2,-3);panel(0xffffff,1.6,4,2,4,1,7);panel(0xb00d17,1.1,15,15,0,-1.9,0);
 const pm=new T.PMREMGenerator(R),t=pm.fromScene(s,.04).texture;pm.dispose();return t}
const ENV=envTex();
function lights(sc){
 sc.environment=ENV;
 sc.add(new T.HemisphereLight(0xffffff,0x4a0a10,.55));
 const k=new T.DirectionalLight(0xffffff,2.1);k.position.set(3,7,6);k.castShadow=true;const S=small?1024:2048;k.shadow.mapSize.set(S,S);
 const c=k.shadow.camera;c.left=c.bottom=-9;c.right=c.top=9;c.near=1;c.far=30;k.shadow.bias=-.0004;k.shadow.normalBias=.03;sc.add(k);
 const r=new T.DirectionalLight(0xff2632,1.6);r.position.set(-5,2,-4);sc.add(r);
 const f=new T.DirectionalLight(0xff4a40,.5);f.position.set(5,-2,2);sc.add(f);
}
const SHT=(()=>{const cv=mk(128,128),g=cv.getContext('2d'),r=g.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,'rgba(8,10,60,.6)');r.addColorStop(1,'rgba(8,10,60,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new T.CanvasTexture(cv)})();
function ground(w,d,y){const g=new T.Group(),b=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:SHT,transparent:true,depthWrite:false}));b.rotation.x=-Math.PI/2;b.position.y=y;g.add(b);
 const c=new T.Mesh(new T.PlaneGeometry(w*2.2,d*2.2),new T.ShadowMaterial({opacity:.22}));c.rotation.x=-Math.PI/2;c.position.y=y-.002;c.receiveShadow=true;g.add(c);return g}
function center(g){g.position.set(0,0,0);g.updateMatrixWorld(true);const b=new T.Box3().setFromObject(g),c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3());g.position.sub(c);return {floor:b.min.y-c.y,size:s}}

const scene=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,60);lights(scene);
const PROD={doll:makeDoll(),hat:makeHat(),shirt:makeTop({}),jacket:makeTop({jacket:true}),pants:makePants({}),shoes:makeShoes(),boxers:makePants({kind:'boxers'}),briefs:makeBriefs()};
PROD.hat.g.rotation.x=.22;
const paint=()=>{for(const k in PROD)PROD[k].set(COLORS[state[k]][1])};paint();

/* thumbnails: clones share geometry and materials with the scroll models */
const tscene=new T.Scene(),tcam=new T.PerspectiveCamera(30,1,.1,60);lights(tscene);
const TW={},TROT={doll:[0,-.35],hat:[.35,.7],shirt:[0,-.4],jacket:[0,-.5],pants:[0,-.35],shoes:[.15,.6],boxers:[0,-.4],briefs:[0,-.4]};
for(const k in PROD){const c=PROD[k].g.clone(),w=new T.Group();const r=TROT[k];
 if(k==='doll'){const a=c.getObjectByName('armR');if(a)a.rotation.z=2.5;const h=c.getObjectByName('head');if(h)h.rotation.set(.05,-.15,0)}
 const inf=center(c);w.add(c);w.add(ground(inf.size.x*1.4+.4,inf.size.z*1.6+.6,inf.floor));w.rotation.set(r[0],r[1],0);w.visible=false;tscene.add(w);TW[k]=w}

/* ---------- Gal's real face from the fleece photo, printed on the doll's head ---------- */
function faceTex(img){
 const W=640,H=800,c=mk(W,H),x=c.getContext('2d');x.drawImage(img,0,0,W,H);
 let skinRGB=null;
 try{const a=x.getImageData(326,250,30,30).data,b=x.getImageData(462,250,30,30).data;let r=0,g=0,bl=0,n=0;
  [a,b].forEach(d=>{for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];bl+=d[i+2];n++}});skinRGB=[r/n/255,g/n/255,bl/n/255]}catch(e){}
 // keep only the face: soft oval, harder at the chin so the hood shadow stays out
 x.globalCompositeOperation='destination-in';x.save();x.translate(412,238);x.scale(1,1.02);
 const gr=x.createRadialGradient(0,0,0,0,0,122);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.74,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');
 x.fillStyle=gr;x.beginPath();x.arc(0,0,122,0,TAU);x.fill();x.restore();
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return {t,skinRGB};
}
function addFace(head,ft){
 if(!head||head.userData.hasFace)return;head.userData.hasFace=true;
 const from=head.userData.featFrom||0;head.children.slice(from).forEach(o=>o.visible=false);
 const geo=new T.SphereGeometry(.623,72,56,Math.PI/2-1.25,2.5,.5,2.55),p=geo.attributes.position,uv=geo.attributes.uv;
 for(let i=0;i<p.count;i++){const wx=p.getX(i)*1.03,wy=p.getY(i),px=412+wx*237.5,py=205-(wy-.02)*237.5;uv.setXY(i,px/640,1-py/800)}
 uv.needsUpdate=true;
 const m=new T.MeshStandardMaterial({map:ft.t,transparent:true,roughness:.6,emissive:0xffffff,emissiveMap:ft.t,emissiveIntensity:.32,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
 const f=new T.Mesh(geo,m);f.scale.set(1.03,1,.95);f.renderOrder=2;f.castShadow=false;head.add(f);
}
if(typeof Image!=='undefined'){const fimg=new Image();fimg.onload=()=>{try{const ft=faceTex(fimg);
 if(ft.skinRGB){const sc=new T.Color().setRGB(ft.skinRGB[0],ft.skinRGB[1],ft.skinRGB[2],T.SRGBColorSpace).multiplyScalar(1.08);PROD.doll.skin.color.copy(sc);PROD.doll.skin.sheenColor.copy(sc).lerp(new T.Color(0xffffff),.3)}
 addFace(PROD.doll.head,ft);addFace(TW.doll.getObjectByName('head'),ft);tq.add('doll')}catch(e){}};fimg.src='g4.jpg'}

/* scroll models */
const undies=new T.Group();
const SCN={doll:PROD.doll,hat:PROD.hat,shirt:PROD.shirt,jacket:PROD.jacket,pants:PROD.pants,shoes:PROD.shoes,undies:{g:undies}};
{const a=center(PROD.boxers.g),b=center(PROD.briefs.g);PROD.boxers.g.position.x-=.68;PROD.briefs.g.position.x+=.68;PROD.briefs.g.position.y+=a.floor-b.floor;undies.add(PROD.boxers.g,PROD.briefs.g)}
const ORDER=['doll','hat','shirt','jacket','pants','shoes','undies'],NO=ORDER.length-1;
const SC={doll:.92,hat:1.4,shirt:1.1,jacket:.92,pants:1,shoes:1.55,undies:1.2};
const BASE={doll:.15,hat:.6,shirt:-.35,jacket:-.45,pants:-.3,shoes:.55,undies:-.3};
for(const k of ORDER){const o=SCN[k],w=new T.Group(),inner=new T.Group(),inf=center(o.g);inner.add(o.g);w.add(inner);w.add(ground(inf.size.x*1.3+.4,inf.size.z*1.6+.5,inf.floor-.01));scene.add(w);Object.assign(o,{w,inner,rot:0,vel:0,jump:0})}

// confetti
const conf=new T.Group();scene.add(conf);
const cg=[new T.TorusGeometry(.12,.045,10,24),new T.SphereGeometry(.09,16,12),new T.BoxGeometry(.16,.16,.16),new T.OctahedronGeometry(.12)];
const cm=[0xe1121b,0x9c0a13,0xffffff,0x111114].map(c=>new T.MeshPhysicalMaterial({color:c,roughness:.3,clearcoat:.6}));
const bits=[];
for(let i=0;i<40;i++){const m=new T.Mesh(cg[i%4],cm[(i*7)%4]);m.position.set((Math.random()-.5)*14,(Math.random()-.5)*8,-2-Math.random()*6);m.rotation.set(Math.random()*6,Math.random()*6,0);m.userData={s:.2+Math.random()*.6,p:Math.random()*6,y:m.position.y};conf.add(m);bits.push(m)}

let vw=1,vh=1,mobile=false;
function size(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;mobile=cam.aspect<.9;cam.position.set(0,0,mobile?9.5:7.2);cam.updateProjectionMatrix();
 vh=2*cam.position.z*Math.tan(T.MathUtils.degToRad(cam.fov/2));vw=vh*cam.aspect}
new ResizeObserver(size).observe(stage);size();

const story=$('#story'),big=$('#bigw');
let prog=0,sm=0,mx=0,my=0,smx=0,smy=0;
function onScroll(){const r=story.getBoundingClientRect();prog=T.MathUtils.clamp(-r.top/innerHeight,0,NO)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
const active=()=>ORDER[Math.max(0,Math.min(NO,Math.round(sm)))];
let drag=null;
canvas.addEventListener('pointerdown',e=>{drag={last:e.clientX,moved:0,id:e.pointerId}});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.last;drag.last=e.clientX;drag.moved+=Math.abs(dx);const o=SCN[active()];o.rot+=dx*.012;o.vel=dx*.012});
const ray=new T.Raycaster(),v2=new T.Vector2();
addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;if(d.moved>6)return;
 const r=canvas.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(v2,cam);
 for(const k of ORDER){const o=SCN[k];if(o.w.visible&&ray.intersectObject(o.g,true).length){o.jump=1;break}}});
addEventListener('pointercancel',()=>drag=null);
let vis=true;new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(stage);

const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function lay(k,p){const d=ORDER.indexOf(k)-p,f=ease(Math.min(Math.abs(d),1)),E=d>=0?[1.7,-2.8,-2.5]:[-1.7,3,-2.5],ax=mobile?0:-.45,ay=mobile?.95:0;
 return [(ax+(E[0]-ax)*f)*vw/2,ay+(E[1]-ay)*f,E[2]*f,SC[k]*(1-.35*f)*(mobile?.92:1),d]}

/* thumbnails render into the main canvas between frames */
const tq=new Set(Object.keys(PROD));
function doThumbs(){
 if(!tq.size)return;const pr=R.getPixelRatio();R.setPixelRatio(1);R.setSize(760,760,false);
 for(const k of tq){for(const n in TW)TW[n].visible=n===k;
  const b=new T.Box3().setFromObject(TW[k]),c=b.getCenter(new T.Vector3()),s=b.getSize(new T.Vector3()),dist=Math.max(s.x,s.y)/(2*Math.tan(T.MathUtils.degToRad(15)))*1.18+s.z*.5;
  tcam.position.set(c.x+dist*.16,c.y+dist*.16,c.z+dist);tcam.lookAt(c);tcam.updateProjectionMatrix();
  R.render(tscene,tcam);try{$('#img-'+k).src=R.domElement.toDataURL('image/png')}catch(e){}}
 tq.clear();R.setPixelRatio(pr);size()}

const clock=new T.Clock();
function frame(){
 const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime;
 doThumbs();
 if(!vis)return;
 sm+=(prog-sm)*Math.min(1,dt*6);smx+=(mx-smx)*Math.min(1,dt*4);smy+=(my-smy)*Math.min(1,dt*4);
 cam.position.x=smx*.35;cam.position.y=-smy*.22;cam.lookAt(0,0,0);
 const q=sm/NO;big.style.transform=`translateX(${(q*2-1)*-18}vw) scale(${1+q*.1})`;
 for(const k of ORDER){
  const o=SCN[k],[x,y,z,s,d]=lay(k,sm);o.w.visible=Math.abs(d)<1.05;if(!o.w.visible)continue;
  o.w.position.set(x,y,z);o.w.scale.setScalar(s);
  if(!drag||active()!==k){o.rot+=o.vel;o.vel*=.94}
  const idle=RM?0:Math.sin(t*.6)*.35;
  o.inner.rotation.y=o.rot+idle-d*Math.PI*.9+BASE[k];
  if(o.jump>0){o.jump=Math.max(0,o.jump-dt*1.25);const j=1-o.jump;o.inner.position.y=Math.sin(j*Math.PI)*.8;
   if(k==='hat')o.inner.rotation.x=j*TAU;else o.inner.rotation.y+=j*TAU}
  else{o.inner.position.y=RM?0:Math.sin(t*1.6+k.length)*.06;o.inner.rotation.x=0}
 }
 const D=PROD.doll;
 if(!RM){D.head.rotation.y=T.MathUtils.lerp(D.head.rotation.y,smx*.55,.1);D.head.rotation.x=T.MathUtils.lerp(D.head.rotation.x,smy*.25,.1);
  D.arms[1].rotation.z=2.5+Math.sin(t*7)*.35;D.arms[0].rotation.z=-.42+Math.sin(t*1.6)*.05;
  for(const b of bits){b.rotation.x+=dt*b.userData.s;b.rotation.y+=dt*b.userData.s*.7;b.position.y=b.userData.y+Math.sin(t*b.userData.s+b.userData.p)*.3}}
 else D.arms[1].rotation.z=.42;
 conf.position.y=q*2.4;conf.rotation.y=q*.4;
 R.render(scene,cam);
}
R.setAnimationLoop(frame);

const owner=k=>k==='boxers'||k==='briefs'?'undies':k;
onColor=k=>{PROD[k].set(COLORS[state[k]][1]);tq.add(k);SCN[owner(k)].jump=1};
if(document.fonts&&document.fonts.load){
 Promise.all([document.fonts.load('200px "Rubik Mono One"'),document.fonts.load('900 200px Rubik','גל אגדה')]).then(()=>{paint();Object.keys(PROD).forEach(k=>tq.add(k))}).catch(()=>{});
}
}
}
}
