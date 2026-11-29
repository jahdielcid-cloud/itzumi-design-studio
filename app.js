const W=5126,H=5500,$=s=>document.querySelector(s);
const S={v:'white',side:'front',sel:null,text:'CHILLÁN - CHILE',L:{}},R={};
const FILES={itzumi:'assets/logo_oficial.PNG',conquis:'assets/logo_conquis.png',bandera:'assets/Bandera_de_Chile.png'};
const SV={fondo:.5,brujula:1,montanas:.3,franja_azul:.8,franja_blanca:.8,franja_roja:.8,texto:.1375,grunge:1};
const P=[[1500,300],[2000,520],[2563,600],[3126,520],[3626,300],[4700,900],[5100,2300],[4200,2700],[3900,2300],[3900,5400],[1226,5400],[1226,2300],[926,2700],[26,2300],[426,900]];
const SIL='M'+P.map(p=>p.join(',')).join('L')+'Z';
const SLL='M1500,300L426,900L26,2300L926,2700L1226,2300Q1300,1100 1500,300Z',SLR='M3626,300L4700,900L5100,2300L4200,2700L3900,2300Q3826,1100 3626,300Z';
const svgOf=k=>typeof A[k]=='function'?A[k](S.text):A[k];
const dl=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click()};
const toCanvas=(svg,w,h)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(i,0,0,w,h);ok(c)};i.onerror=no;i.src=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}))});
async function load(){for(const[k,f]of Object.entries(FILES)){const b=await(await fetch(f)).blob();const uri=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)});const d=await new Promise(r=>{const i=new Image();i.onload=()=>r([i.naturalWidth,i.naturalHeight]);i.src=uri});R[k]={uri,w:d[0],h:d[1],ratio:d[1]/d[0]}}}
function mk(id,name,k,x,y,w,op=1){const q=R[k]?R[k].ratio:SV[k];return{id,name,k,x,y,w,q,h:w*q,r:0,op,vis:true}}
function reset(){const fr=()=>[mk('f1','Franja azul','franja_azul',1100,2800,2900),mk('f2','Franja blanca','franja_blanca',1100,2800,2900),mk('f3','Franja roja','franja_roja',1100,2800,2900)],mt=()=>mk('mont','Montañas inferiores','montanas',1226,4600,2674);
const gr=()=>{const l=mk('grunge','Textura grunge (azul)','grunge',-237,0,5600,.55);l.vis=S.v=='blue';return l};S.L={front:[mk('fondo','Montañas de fondo','fondo',0,400,W,.6),gr(),mk('brujula','Brújula','brujula',250,2350,1900,.5),...fr(),mt(),mk('logo','Logo ITZUMI','itzumi',2500,900,1300),mk('conq','Insignia Conquistadores','conquis',330,1500,520),mk('band','Bandera de Chile','bandera',4150,1500,560)],
back:[mk('fondo','Montañas de fondo','fondo',0,400,W,.6),gr(),mk('logo','Logo ITZUMI (marca de agua)','itzumi',1150,800,2800,.22),...fr(),mt(),mk('txt','Texto CHILLÁN - CHILE','texto',1563,5030,2000),mk('band','Bandera de Chile','bandera',430,1500,560)]};S.sel=null}
const inner=l=>R[l.k]?`<image href="${R[l.k].uri}" width="${l.w}" height="${l.h}" preserveAspectRatio="none"/>`:svgOf(l.k).replace('<svg ',`<svg width="${l.w}" height="${l.h}" `);
function build(side,o={}){const bc=S.v=='white'?'#fff':'#12379c',sc=S.v=='white'?'#0b1f5c':'#0a2270',L=S.L[side];
const g=L.map(l=>l.vis?`<g data-id="${l.id}" transform="translate(${l.x} ${l.y}) rotate(${l.r} ${l.w/2} ${l.h/2})" opacity="${l.op}">${inner(l)}</g>`:'').join('');
const s=L.find(l=>l.id==S.sel);const sel=o.ui&&s?`<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" transform="rotate(${s.r} ${s.x+s.w/2} ${s.y+s.h/2})" fill="none" stroke="#ff2d3d" stroke-width="16" stroke-dasharray="50 30" pointer-events="none"/>`:'';
const base=o.noBase?'':`<rect width="${W}" height="${H}" fill="${bc}"/><path d="${SLL}" fill="${sc}"/><path d="${SLR}" fill="${sc}"/>`;
const col=o.noBase?'':`<ellipse cx="2563" cy="330" rx="640" ry="${side=='front'?330:200}" fill="#e9edf6" stroke="${sc}" stroke-width="130"/>`;
return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs><pattern id="wv" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="22" height="22" fill="none"/><path d="M0 0H22" stroke="#000" stroke-opacity=".07" stroke-width="7"/><path d="M0 11H22" stroke="#fff" stroke-opacity=".08" stroke-width="7"/></pattern><clipPath id="sh"><path d="${SIL}"/></clipPath></defs><g clip-path="url(#sh)">${base}${g}${o.noBase?'':`<rect width="${W}" height="${H}" fill="url(#wv)"/>`}</g>${col}${sel}</svg>`}
const cur=()=>S.L[S.side].find(l=>l.id==S.sel);
function draw(){$('#cv').innerHTML=build(S.side,{ui:1});const L=S.L[S.side];
$('#layers').innerHTML=[...L].reverse().map(l=>`<div class="ly ${l.id==S.sel?'on':''}" data-id="${l.id}"><button data-eye="${l.id}">${l.vis?'👁':'✕'}</button><span>${l.name}</span></div>`).join('');
const l=cur();['x','y','w','r','op'].forEach(k=>$('#p_'+k).value=l?l[k]:0)}
function pt(e){const s=$('#cv svg'),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse())}
let drag=null;
$('#cv').addEventListener('pointerdown',e=>{const g=e.target.closest('[data-id]');if(!g)return;S.sel=g.dataset.id;const l=cur(),p=pt(e);drag={dx:p.x-l.x,dy:p.y-l.y};draw()});
addEventListener('pointermove',e=>{if(!drag)return;const l=cur(),p=pt(e);l.x=Math.round(p.x-drag.dx);l.y=Math.round(p.y-drag.dy);draw()});
addEventListener('pointerup',()=>drag=null);
$('#layers').onclick=e=>{const b=e.target.closest('[data-eye]');if(b){const l=S.L[S.side].find(x=>x.id==b.dataset.eye);l.vis=!l.vis}else{const d=e.target.closest('[data-id]');if(d)S.sel=d.dataset.id}draw()};
['x','y','w','r','op'].forEach(k=>$('#p_'+k).oninput=e=>{const l=cur();if(!l)return;l[k]=+e.target.value;if(k=='w')l.h=l.w*l.q;draw()});
function move(d){const L=S.L[S.side],i=L.findIndex(l=>l.id==S.sel),j=i+d;if(i<0||j<0||j>=L.length)return;[L[i],L[j]]=[L[j],L[i]];draw()}
$('#up').onclick=()=>move(1);$('#down').onclick=()=>move(-1);
$('#reset').onclick=()=>{reset();draw()};
$('#variant').onchange=e=>{S.v=e.target.value;['front','back'].forEach(s=>S.L[s].forEach(l=>{if(l.id=='grunge')l.vis=S.v=='blue'}));draw()};
$('#side').onchange=e=>{S.side=e.target.value;S.sel=null;draw()};
$('#txt').oninput=e=>{S.text=e.target.value.toUpperCase().replace(/[<&]/g,'');draw()};
// Navegación
function nav(){const h=(location.hash||'#inicio').slice(1);document.querySelectorAll('section').forEach(s=>s.hidden=s.id!=h);if(h=='visor')init3d()}
addEventListener('hashchange',nav);
// Biblioteca
const LIB=[['Logotipos oficiales',[['Logo oficial ITZUMI','itzumi']]],['Insignias',[['Club de Conquistadores','conquis']]],['Bandera',[['Bandera de Chile','bandera']]],['Brújula',[['Brújula rosa de los vientos','brujula']]],['Montañas inferiores',[['Cordillera inferior','montanas']]],['Montañas de fondo',[['Cordillera panorámica','fondo']]],['Franjas deportivas',[['Franja azul marino','franja_azul'],['Franja blanca','franja_blanca'],['Franja roja','franja_roja'],['Composición de franjas','franjas']]],['Textos',[['CHILLÁN - CHILE','texto']]],['Texturas',[['Textura de montañas (fondo)','fondo'],['Textura grunge azul','grunge']]]];
function lib(){$('#lib').innerHTML=LIB.map(([c,it])=>`<h3>${c}</h3><div class="grid">${it.map(([n,k])=>{const r=R[k],vb=r?null:svgOf(k).match(/viewBox="0 0 (\d+) (\d+)"/);return`<div class="card"><div class="pv">${r?`<img src="${FILES[k]}">`:svgOf(k)}</div><b>${n}</b><small>${r?'PNG original':'SVG vectorial'} · ${r?r.w+' × '+r.h:vb[1]+' × '+vb[2]} px</small><button data-dl="${k}" data-n="${n}">Descargar</button></div>`}).join('')}</div>`).join('')}
$('#lib').onclick=async e=>{const k=e.target.dataset.dl;if(!k)return;const n=e.target.dataset.n.replace(/\W+/g,'_');if(R[k])dl(await(await fetch(FILES[k])).blob(),FILES[k].split('/').pop());else dl(new Blob([svgOf(k)],{type:'image/svg+xml'}),n+'.svg')};
// Exportación
const opt=()=>({noBase:$('#transp').checked});
async function png(side){$('#st').textContent='Renderizando 5126 × 5500…';const c=await toCanvas(build(side,opt()),W,H);c.toBlob(b=>{dl(b,`itzumi-${side}-${W}x${H}.png`);$('#st').textContent='Listo: '+c.width+' × '+c.height+' px'})}
$('#png_f').onclick=()=>png('front');$('#png_b').onclick=()=>png('back');
$('#svg_f').onclick=()=>dl(new Blob([build('front',opt())],{type:'image/svg+xml'}),'itzumi-frontal.svg');
$('#svg_b').onclick=()=>dl(new Blob([build('back',opt())],{type:'image/svg+xml'}),'itzumi-posterior.svg');
$('#pdf').onclick=async()=>{$('#st').textContent='Generando PDF…';const{jsPDF}=window.jspdf,d=new jsPDF({orientation:'p',unit:'px',format:[W,H],compress:true});
const f=await toCanvas(build('front',{}),W,H);d.addImage(f.toDataURL('image/png'),'PNG',0,0,W,H);d.addPage([W,H],'p');const b=await toCanvas(build('back',{}),W,H);d.addImage(b.toDataURL('image/png'),'PNG',0,0,W,H);d.save('itzumi-diseno.pdf');$('#st').textContent='PDF listo (frontal + posterior)'};
// Visor 3D
let T=null;
async function tex3d(){const m=T.mats;for(const[s,mat]of[['front',m[0]],['back',m[1]]]){const c=await toCanvas(build(s,{}),2048,2200),t=new THREE.CanvasTexture(c);t.anisotropy=8;mat.map=t;mat.needsUpdate=true}}
function init3d(){const el=$('#v3');if(T){tex3d();return}
const sc=new THREE.Scene(),w=el.clientWidth,h=el.clientHeight,cam=new THREE.PerspectiveCamera(35,w/h,.1,100);cam.position.set(0,0,13);
const rd=new THREE.WebGLRenderer({antialias:true,alpha:true});rd.setSize(w,h);rd.setPixelRatio(devicePixelRatio);el.appendChild(rd.domElement);
const ct=new THREE.OrbitControls(cam,rd.domElement);ct.enableDamping=true;ct.minDistance=5;ct.maxDistance=25;
sc.add(new THREE.HemisphereLight(0xffffff,0x8899bb,.75));const d1=new THREE.DirectionalLight(0xffffff,.8);d1.position.set(4,6,9);sc.add(d1);const d2=new THREE.DirectionalLight(0xffffff,.6);d2.position.set(-4,3,-9);sc.add(d2);
const mc=document.createElement('canvas');mc.width=1024;mc.height=1100;const mx=mc.getContext('2d');mx.fillStyle='#000';mx.fillRect(0,0,1024,1100);mx.fillStyle='#fff';mx.beginPath();P.forEach((q,i)=>mx[i?'lineTo':'moveTo'](q[0]/W*1024,q[1]/H*1100));mx.fill();const mask=new THREE.CanvasTexture(mc);
const n=document.createElement('canvas');n.width=n.height=32;const x=n.getContext('2d');for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#ddd':'#555';x.fillRect(i*4,j*4,4,4);x.globalAlpha=.35;x.fillStyle='#000';x.fillRect(i*4,j*4,4,1);x.globalAlpha=1}
const bump=new THREE.CanvasTexture(n);bump.wrapS=bump.wrapT=THREE.RepeatWrapping;bump.repeat.set(320,340);bump.anisotropy=8;
const mats=[0,1].map(()=>new THREE.MeshStandardMaterial({roughness:.93,bumpMap:bump,bumpScale:1.5,alphaMap:mask,alphaTest:.5,side:THREE.DoubleSide}));
const mkg=()=>{const g=new THREE.PlaneGeometry(5.126,5.5,170,180),a=g.attributes.position;for(let i=0;i<a.count;i++){const X=a.getX(i),Y=a.getY(i),t=Math.max(0,1-(X/1.34)**2),f=.035*Math.sin(Y*7+X*2.5)*Math.sin(X*4+1)+.02*Math.sin(Y*17-X*5);a.setZ(i,Math.max(.05,.1+.42*t+f*(.4+t)-.12*Math.max(0,Math.abs(X)-1.34)))}g.computeVertexNormals();return g};
const mf=new THREE.Mesh(mkg(),mats[0]);const mb=new THREE.Mesh(mkg(),mats[1]);mb.rotation.y=Math.PI;
const grp=new THREE.Group();grp.add(mf,mb);sc.add(grp);T={mats,cam,ct};
document.querySelectorAll('[data-cam]').forEach(b=>b.onclick=()=>{const[a,z]=b.dataset.cam.split(',').map(Number);cam.position.set(Math.sin(a)*13,0,Math.cos(a)*13);ct.update()});
(function loop(){requestAnimationFrame(loop);ct.update();rd.render(sc,cam)})();tex3d()}
$('#variant3').onchange=e=>{S.v=e.target.value;$('#variant').value=S.v;['front','back'].forEach(s=>S.L[s].forEach(l=>{if(l.id=='grunge')l.vis=S.v=='blue'}));draw();T&&tex3d()};
load().then(()=>{reset();draw();lib();nav()}).catch(e=>{document.body.insertAdjacentHTML('afterbegin','<p class="err">No se pudieron cargar los logos. Abre el proyecto desde un servidor (GitHub Pages, Netlify, Vercel o <code>python -m http.server</code>), no con doble clic.</p>')});
