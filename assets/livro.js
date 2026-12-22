(function(){
var s=document.getElementById('livro');if(!s)return;
var v=s.querySelector('.livro-volume'),b=s.querySelector('[data-virar]'),d=s.querySelector('.lupa'),
    folha=d.querySelector('.lupa-folha'),img=folha.querySelector('img'),bv=d.querySelector('[data-lupa-virar]');
var face={frente:s.querySelector('.frente'),verso:s.querySelector('.verso')};
function outro(l){return l==='frente'?'verso':'frente'}
function virar(l){
  v.dataset.lado=l;
  face[l].inert=false;face[outro(l)].inert=true;
  b.textContent=bv.textContent=b.dataset[outro(l)];
  if(d.open)mostrar(l);
}
function mostrar(l){
  img.src=face[l].href;img.alt=face[l].querySelector('img').alt;
  folha.classList.toggle('frente',l==='frente');folha.scrollTop=folha.scrollLeft=0;
}
b.hidden=false;virar('frente');
b.addEventListener('click',function(){virar(outro(v.dataset.lado))});
if(!d.showModal)return;
s.querySelector('.livro-dica').hidden=false;
['frente','verso'].forEach(function(l){face[l].addEventListener('click',function(e){
  if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();mostrar(l);d.showModal()})});
bv.addEventListener('click',function(){virar(outro(v.dataset.lado))});
d.querySelector('[data-lupa-fechar]').addEventListener('click',function(){d.close()});
folha.addEventListener('click',function(e){if(e.target===folha)d.close()});
})();
