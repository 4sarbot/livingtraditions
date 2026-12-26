const menu = document.getElementById('menu');
const viewer = document.getElementById('zoom');
document.getElementById('regions').addEventListener('click',()=>menu.showModal());
for(const d of [menu,viewer]){
 d.querySelector('.close').addEventListener('click',()=>d.close());
 d.addEventListener('click',e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)d.close();
 });
}
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>menu.close()));
for(const btn of document.querySelectorAll('.picture')){
 btn.addEventListener('click',()=>{
  const from=btn.querySelector('img'),to=viewer.querySelector('img');
  viewer.classList.toggle('detail',!!from.closest('.frame-detail'));
  to.src=from.src;to.alt=from.alt;
  const caption=btn.nextElementSibling.cloneNode(true);
  for(const link of caption.querySelectorAll('a.cite')){
    link.replaceWith(document.createTextNode(link.textContent));
  }
  viewer.querySelector('p').replaceChildren(...caption.childNodes);
  viewer.showModal();
 });
}

// Reveal the local source before the browser follows the citation link.
function revealSource() {
  const entry=document.getElementById(location.hash.slice(1));
  const group=entry?.closest('details.sources');
  if (group && entry!==group && !group.open) {
    group.open=true;
    entry.scrollIntoView({block:'nearest'});
  }
}
for(const link of document.querySelectorAll('a.cite')){
  link.addEventListener('click',event=>{
    if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)return;
    const group=document.getElementById(link.hash.slice(1))?.closest('details.sources');
    if(group)group.open=true;
  });
}
window.addEventListener('hashchange',revealSource);
revealSource();
