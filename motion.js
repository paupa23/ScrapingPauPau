const main=document.querySelector('main');
const pick=(selector)=>main.querySelector(selector);
const productView=pick('.showcase'), receipt=pick('.receipt');
const stages=[];
function layer(id,content){
 const el=document.createElement('section');el.className='sceneCopy';el.dataset.anchor=id;
 for(const part of content) el.append(part);
 stages.push(el);
}
function label(text){const node=document.createElement('div');node.className='kicker';node.textContent=text;return node}
function children(selector){return [...pick(selector).children]}
layer('inicio',children('.heroText'));
layer('catalogo',children('#catalogo'));

function codeLayer(scene){
 const heading=document.createElement('h2');heading.textContent=scene.title;
 const explanation=document.createElement('p');explanation.textContent=scene.text;
 const chapterName={'01':'Cómo hicimos el scraping','02':'Cómo limpiamos los datos','03':'Qué descubrimos'}[scene.file.slice(0,2)];
 const content=[label(chapterName.toUpperCase()),heading,explanation];
 if(scene.id==='normalizacion')content.push(pick('#normalize'),pick('#normalized'));
 layer(scene.id,content);
}
function addCode(id){codeLayer(notebookScenes.find(scene=>scene.id===id))}
for(const id of ['paginacion','tablas','muestra','extraccion','revision','normalizacion','categorias','stock','validacion','distribucion']) addCode(id);
const findings=children('.findings');
layer('hallazgos',[label('HALLAZGOS / PRECIO'),findings[0]]);
addCode('cuartiles');
layer('tallas',[label('HALLAZGOS / DISPONIBILIDAD'),findings[1]]);
addCode('mapa');
layer('tejidos',[label('HALLAZGOS / COMPOSICIÓN'),findings[2]]);
layer('drops',[label('HALLAZGOS / LANZAMIENTOS'),findings[3]]);
addCode('rebajas');
addCode('calculo');
layer('outfit',children('#outfit > div'));
layer('cierre',children('#cierre'));
// Each question belongs to the scene that answers it.
const questions = {
 inicio: '¿Por qué elegimos Scuffers?',
 catalogo: '¿Cómo lo averiguamos?',
 paginacion: '¿Cómo descargamos toda la tienda?',
 tablas: '¿Cómo distinguimos una prenda de sus tallas?',
 muestra: '¿Por qué abrimos 400 fichas?',
 extraccion: '¿Cómo sacamos el texto de cada ficha?',
 revision: '¿Podíamos fiarnos de los datos tal como venían?',
 normalizacion: '¿Qué hicimos con las tallas M y MEDIUM?',
 categorias: '¿Y si un bolso aparecía entre los pantalones?',
 stock: '¿Cómo medimos cuánto quedaba de cada prenda?',
 validacion: '¿Qué hicimos si los materiales no sumaban el 100 %?',
 distribucion: 'Con los datos limpios, ¿qué precio era habitual?',
 hallazgos: '¿Cuánto cambiaba el precio según la prenda?',
 cuartiles: '¿Se agotaban más las prendas baratas?',
 tallas: '¿Qué talla costaba más encontrar?',
 mapa: '¿Pasaba lo mismo en todas las categorías?',
 tejidos: '¿Las prendas con más fibra natural costaban más?',
 drops: '¿Cuándo llegaban prendas nuevas a la tienda?',
 rebajas: '¿Cuántas prendas entraron en las rebajas de verano?',
 calculo: '¿Cómo calculamos el precio de un conjunto?',
 outfit: 'Entonces, ¿cuánto cuesta vestirse en Scuffers?',
 cierre: '¿Qué descubrimos y qué nos queda por saber?'
};
stages.forEach((stage,index)=>{
 const nextIndex=(index+1)%stages.length;
 const destination=stages[nextIndex];
 const button=document.createElement('button');
 button.type='button';
 button.className='storyQuestion';
 button.textContent=questions[destination.dataset.anchor];
 button.addEventListener('click',()=>{
  anchors[nextIndex].scrollIntoView({block:'start',behavior:'instant'});
  draw();
  destination.tabIndex=-1;
  destination.focus({preventScroll:true});
 });
 const original=stage.querySelector('a[href="#catalogo"]');
 if(original)original.replaceWith(button);
 else stage.append(button);
});
// Keep the speaker notes in presentation order, including shared scenes.
const noteList=document.getElementById('noteList');
const entries=[...noteList.children];
for(const stage of stages){
 for(const note of entries.filter(n=>n.dataset.scene===stage.dataset.anchor))noteList.append(note);
}
const frame=document.createElement('div');frame.className='fixedScene';
const words=document.createElement('div');words.className='narrative';words.append(...stages);
const visual=document.createElement('div');visual.className='visual';
const prop=document.createElement('div');prop.className='prop';
const garment=document.createElement('img');garment.className='garment';garment.src='prenda1.webp';garment.alt='Chaqueta Harper Dark Blue Denim';
const cap=document.createElement('img');cap.className='cap';cap.src='prenda2.webp';cap.alt='Gorra Sour Black';
const tag=document.createElement('div');tag.className='floatingTag';tag.setAttribute('aria-hidden','true');
const caption=document.createElement('div');caption.className='sceneCaption';caption.textContent='DESPLÁZATE PARA EXPLORAR';
const panel=document.createElement('section');panel.className='notebookPanel';
const fileLink=document.createElement('a');fileLink.target='_blank';fileLink.rel='noopener';
const snippet=document.createElement('pre');
const result=document.createElement('p');
const chartLink=document.createElement('a');chartLink.target='_blank';chartLink.rel='noopener';
const chart=document.createElement('img');chartLink.append(chart);
const example=document.createElement('strong');example.className='caseExample';
const details=document.createElement('details');
const summary=document.createElement('summary');summary.textContent='Ver el código del notebook';details.append(summary,snippet,fileLink);
panel.append(example,chartLink,result,details);prop.append(panel);
prop.append(productView,garment,cap,receipt,tag);visual.append(prop);frame.append(words,visual,caption);
const controls=document.createElement('div');
controls.className='sceneControls';
controls.setAttribute('role','group');
controls.setAttribute('aria-label','Recorrer la presentación');
function stepButton(label,delta){
 const button=document.createElement('button');
 button.type='button';
 button.textContent=label;
 button.addEventListener('click',()=>{
  const target=anchors[lastActive+delta];
  if(target) target.scrollIntoView({block:'start',behavior:'instant'});
  draw();
 });
 controls.append(button);
 return button;
}
const previous=stepButton('Atrás',-1);
const next=stepButton('Siguiente',1);
frame.append(controls);
const anchors=stages.map((s,i)=>{const a=document.createElement('div');a.className='scrollAnchor';a.id=s.dataset.anchor;a.style.top=(i*100/(stages.length-1))+'%';return a});
const track=document.createElement('div');track.className='anchorTrack';track.append(...anchors);
main.replaceChildren(track,frame);main.className='story';
const palette=[[19,18,28],[22,22,32],[17,28,28],[24,21,32],[18,26,38],[30,22,30],[20,30,27],[26,21,36],[19,20,27]];
const tags=['','1.698 PRODUCTOS','HTML / JSON','MEDIANA · 45 €','XS / XXL','FIBRAS','DROPS / SS26','','19 NOV 2026'];
const originalScenes=['inicio','catalogo','metodo','hallazgos','tallas','tejidos','drops','outfit','cierre'];
function visualIndex(i){
 const index=originalScenes.indexOf(stages[i].dataset.anchor);
 return index>=0?index:stages[i].dataset.anchor==='calculo'?6:2;
}
main.style.height='calc(var(--screen) + '+(stages.length-1)*92+'svh)';
const limit=x=>Math.max(0,Math.min(1,x));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let lastActive=-1,queued=false;
// Keep controls and captions outside the height available for scene content.
function fitBlock(block,container){
 block.style.zoom='1';
 const available=container.getBoundingClientRect().height-4;
 if(available<=0||block.getBoundingClientRect().height<=available)return;
 let low=0.1,high=1;
 for(let step=0;step<9;step++){
  const scale=(low+high)/2;
  block.style.zoom=String(scale);
  if(block.getBoundingClientRect().height<=available)low=scale;
  else high=scale;
 }
 block.style.zoom=String(low);
}
function fitScene(){
 if(lastActive<0)return;
 fitBlock(stages[lastActive],words);
 if(!panel.hidden)fitBlock(panel,visual);
 if(stages[lastActive].dataset.anchor==='outfit')fitBlock(receipt,visual);
}
new ResizeObserver(fitScene).observe(frame);
details.addEventListener('toggle',fitScene);
chart.addEventListener('load',fitScene);
words.addEventListener('click',()=>requestAnimationFrame(fitScene));
document.fonts.ready.then(fitScene);
function draw(){
 queued=false;
 const distance=main.offsetHeight-frame.offsetHeight;
 const t=limit(-((main.getBoundingClientRect().top-(root.classList.contains('expanded')?0:62))/Math.max(1,distance)))*(stages.length-1);
 const a=Math.floor(t),b=Math.min(a+1,stages.length-1),f=t-a;
 const active=Math.round(t), motion=reduced.matches?0:1;
 frame.style.backgroundColor='rgb('+palette[visualIndex(a)].map((n,i)=>Math.round(n+(palette[visualIndex(b)][i]-n)*f)).join(',')+')';
 const scene=notebookScenes.find(item=>item.id===stages[active].dataset.anchor);
 const view=scene?-1:visualIndex(active);
 const chapter=active<stages.findIndex(s=>s.dataset.anchor==='revision')?0:
   active<stages.findIndex(s=>s.dataset.anchor==='distribucion')?1:2;
 if(active!==lastActive){
  document.querySelectorAll('header nav a').forEach((a,i)=>{if(i===chapter)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')});
  if(lastActive>=0&&stages[lastActive].contains(document.activeElement))document.activeElement.blur();
  stages.forEach((s,i)=>{
   s.hidden=i!==active;
   s.inert=i!==active;
  });
  previous.disabled=active===0;
  next.disabled=active===stages.length-1;
  panel.hidden=!scene;
  if(scene){
   example.textContent=scene.example;example.hidden=!scene.example;details.open=false;summary.textContent=scene.code?'Ver el código del notebook':'Ver el notebook original';fileLink.textContent=scene.file+'.ipynb';
   fileLink.href='https://github.com/Puuaa7/scrapingPauPau/blob/main/notebook/'+scene.file+'.ipynb';
   chartLink.hidden=!scene.image;
   if(scene.image){chart.src=scene.image;chart.alt=scene.alt;chartLink.href=scene.image;chartLink.title='Ampliar gráfico'}
   snippet.hidden=!scene.code;snippet.textContent=scene.code;panel.scrollTop=0;snippet.scrollLeft=0;
   result.textContent=scene.result;
  }
  tag.textContent=tags[view]||'';
  productView.inert=active!==0;lastActive=active;fitScene();
 }
 $('progress').style.transform='scaleX('+t/(stages.length-1)+')';
 function pose(el,opacity,x,y,angle,scale){
   el.style.opacity=opacity;el.style.pointerEvents=opacity&&el===productView&&active===0?'auto':'none';
   el.style.transform='translate3d('+x*motion+'%,'+y*motion+'%,0) rotate('+angle*motion+'deg) scale('+(1+(scale-1)*motion)+')';
 }
 const hoodie=Number(view>=0&&view<2),jacket=Number(view>=2&&view<=4);
 const hat=Number(view===5||view===6),paper=Number(view===7),final=Number(view===8);
 pose(productView,Math.max(hoodie,final),-4*Math.sin(t),-4*Math.sin(t*1.1),Math.sin(t)*8,1+.12*Math.sin(t));
 pose(garment,jacket,8*Math.sin(t*1.6),Math.cos(t*1.4)*7,18*Math.sin(t*.95),.87+.12*Math.cos(t*1.4));
 pose(cap,hat,4*Math.sin(t),4*Math.cos(t),-8+5*Math.sin(t),.9);
 pose(receipt,paper,0,0,2,1);
 tag.style.opacity=tags[view]?1:0;
 tag.style.transform='translateY('+Math.sin(t*2)*16*motion+'px) rotate('+(-6+t)*motion+'deg)';
 productView.querySelector('.picker').style.opacity=1-limit(t*2);
 productView.querySelector('.priceTag').style.opacity=1-limit(t*1.7);
 caption.textContent=['01 / SCRAPING','02 / LIMPIEZA','03 / HALLAZGOS'][chapter]+' · '+(active+1)+' / '+stages.length;
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',()=>{
 if(lastActive>=0)anchors[lastActive].scrollIntoView({block:'start',behavior:'instant'});
 schedule();
});reduced.addEventListener('change',schedule);draw();
if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target?.classList.contains('scrollAnchor'))target.scrollIntoView({behavior:'instant'})}
