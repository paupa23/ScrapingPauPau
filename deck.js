const $=id=>document.getElementById(id);
const products=[['Warm Grey Melange Hoodie',79],['Harper Dark Blue Denim Jacket',119],['Sour Black Cap',35]];
function choices(id,labels,initial,update,images=false){
 const buttons=labels.map((label,i)=>{
  const button=document.createElement('button');button.type='button';
  if(images){const img=document.createElement('img');img.src='prenda'+i+'.webp';img.alt=label;button.append(img)}else button.textContent=label;
  $(id).append(button);return button;
 });
 function select(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));update(i)}
 buttons.forEach((b,i)=>b.onclick=()=>select(i));select(initial);
}
choices('thumbs',products.map(p=>p[0]),0,i=>{const [name,price]=products[i];$('heroImg').src='prenda'+i+'.webp';$('heroImg').alt=name;$('item').textContent=name;$('pricetag').textContent=price+' €'},true);
const prices=[['Ropa interior',22],['Camiseta',45],['Sudadera',79],['Pantalón',89],['Calzado',149]];
$('prices').innerHTML=prices.map(([label,value])=>'<div class="barRow"><span>'+label+'</span><b>'+value+' €</b></div><div class="rail"><b style="--w:'+value/150*100+'%"></b></div>').join('');
const sizes=['XS','S','M','L','XL','XXL'];
choices('sizes',sizes,0,i=>{$('size-stock-percent').textContent=[49,43,39,32,35,30][i]+' %';$('stocklabel').textContent='de las variantes '+sizes[i]+' estaban agotadas el día de la captura.'});
choices('modes',['Mínimo','Mediano','Máximo'],1,i=>{const values=[[59,29,69,35],[79,45,89,35],[82,65,89,45]][i];$('lines').innerHTML=['Sudadera','Camiseta','Pantalón','Gorra'].map((l,j)=>'<div class="line"><span>'+l+'</span><b>'+values[j]+' €</b></div>').join('');$('total').textContent=values.reduce((a,b)=>a+b,0)+' €'});
let normalized=false;$('normalize').onclick=()=>{normalized=!normalized;$('normalize').textContent=normalized?'Restaurar etiquetas':'Unificar MEDIUM y M';$('normalized').textContent=normalized?'M + M · un solo grupo':''};
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.pipeline article,.findings article').forEach(el=>observer.observe(el));
$('noteList').innerHTML=notes.map(([scene,title,speaker,body])=>
 '<section data-scene="'+scene+'"><small>'+speaker+'</small><h3>'+title+'</h3><p>'+body+'</p></section>'
).join('');
let currentNote=0;
function showNote(index){
 const entries=[...$('noteList').children];
 currentNote=index;
 entries.forEach((entry,i)=>entry.hidden=i!==index);
 $('prevNote').disabled=index===0;
 $('nextNote').disabled=index===entries.length-1;
}
function openNotes(){
 const scene=document.querySelector('.sceneCopy:not([hidden])')?.dataset.anchor;
 showNote(Math.max(0,[...$('noteList').children].findIndex(el=>el.dataset.scene===scene)));
 $('dialog').showModal();
}
$('prevNote').onclick=()=>showNote(currentNote-1);
$('nextNote').onclick=()=>showNote(currentNote+1);
$('notes').onclick=openNotes;
$('close').onclick=()=>$('dialog').close();
const root=document.documentElement;
const nativeFull=()=>document.fullscreenElement||document.webkitFullscreenElement;
function updateFull(){
 const active=Boolean(nativeFull()||root.classList.contains('expanded'));
 const label=active?'Salir de pantalla completa':'Pantalla completa';
 $('full').textContent=active?'Salir ⛶':'⛶';
 $('full').setAttribute('aria-label',label);
 $('full').setAttribute('aria-pressed',String(active));
 $('full').title=label;
 window.dispatchEvent(new Event('resize'));
}
$('full').onclick=async()=>{
 if(root.classList.contains('expanded'))root.classList.remove('expanded');
 else if(nativeFull()){
  await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
 }else{
  const request=root.requestFullscreen||root.webkitRequestFullscreen;
  try{
   if(!request||document.fullscreenEnabled===false)root.classList.add('expanded');
   else await request.call(root);
  }catch{root.classList.add('expanded')}
 }
 updateFull();
};
for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,updateFull);
document.addEventListener('keydown',e=>{
 if(e.key.toLowerCase()==='n'&&!e.ctrlKey&&!e.metaKey&&!$('dialog').open)openNotes();
 if(e.key==='Escape'&&!$('dialog').open&&root.classList.contains('expanded')){
  root.classList.remove('expanded');updateFull();
 }
});
