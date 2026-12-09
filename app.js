'use strict';
document.querySelectorAll('[data-tex]').forEach(element => {
  katex.render(element.dataset.tex, element, {displayMode:!element.hasAttribute('data-inline'), throwOnError:true, trust:false, strict:'warn'});
});
const labels=['A','B','C','D'];
let targets=[0,0,1,2];
const neighbors=[...document.querySelectorAll('.neighbor')];
function updateDemo(){
  const counts=labels.map((_,i)=>targets.filter(v=>v===i).length);
  neighbors.forEach((button,i)=>{
    const label=labels[targets[i]];
    button.textContent=label;
    button.className='neighbor '+label.toLowerCase();
    button.setAttribute('aria-label',`Target at similar context ${i+1}: ${label}. Click to change to ${labels[(targets[i]+1)%4]}.`);
  });
  document.querySelectorAll('.dist-column').forEach((column,i)=>{
    column.querySelector('.prob').textContent=counts[i]*25+'%';
    column.querySelector('.dist-bar').style.height=counts[i]*25+'%';
  });
  document.querySelector('.distribution').setAttribute('aria-label',labels.map((label,i)=>`${label}: ${counts[i]*25} percent`).join(', '));
  document.querySelector('#score').textContent=(counts[0]/4).toFixed(2);
  document.querySelector('#score-text').textContent=`${counts[0]} of 4 neighbors share target A.`;
}
neighbors.forEach((button,i)=>button.addEventListener('click',()=>{targets[i]=(targets[i]+1)%4;updateDemo();}));
document.querySelector('#reset').addEventListener('click',()=>{targets=[0,0,1,2];updateDemo();});
const dialog=document.querySelector('#figure-dialog');
const enlarged=document.querySelector('#enlarged-figure');
const viewport=document.querySelector('.figure-viewport');
viewport.tabIndex=0;
let zoom=1;
function updateZoom(){
 enlarged.style.width=`${zoom*100}%`;
 document.querySelector('#zoom-level').textContent=Math.round(zoom*100)+'%';
 document.querySelector('#zoom-out').disabled=zoom<=1;
 document.querySelector('#zoom-in').disabled=zoom>=4;
}
document.querySelectorAll('[data-figure]').forEach(button=>button.addEventListener('click',()=>{
 const original=button.querySelector('img');
 enlarged.src=button.dataset.figure;
 enlarged.alt=original.alt;
 document.querySelector('#figure-title').textContent=button.closest('article').querySelector('h3').textContent;
 document.querySelector('#figure-description').textContent=original.alt;
 zoom=1;updateZoom();dialog.showModal();document.body.style.overflow='hidden';viewport.scrollTo(0,0);
}));
document.querySelector('#zoom-in').addEventListener('click',()=>{zoom=Math.min(4,zoom+.5);updateZoom();});
document.querySelector('#zoom-out').addEventListener('click',()=>{zoom=Math.max(1,zoom-.5);updateZoom();});
document.querySelector('#close-figure').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.style.overflow='';});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const navLinks=[...document.querySelectorAll('nav a')];
const sections=navLinks.map(a=>document.querySelector(a.getAttribute('href')));
let ticking=false;
function updateNav(){
 let current=sections[0];
 for(const section of sections)if(section.getBoundingClientRect().top<=150)current=section;
 navLinks.forEach(link=>{const active=link.hash==='#'+current.id;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
 ticking=false;
}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateNav);}},{passive:true});
updateNav();
