// Réalisations : agrandit la photo ou lit la vidéo. La vidéo n'est téléchargée qu'au clic.
(function(){
  var vue=document.getElementById('reaVue'); if(!vue) return;
  var scene=document.getElementById('reaScene'), fermer=document.getElementById('reaFermer'), retour=null;
  function close(){
    if(vue.hidden) return;
    var v=scene.querySelector('video'); if(v){v.pause();v.removeAttribute('src');v.load();}
    scene.innerHTML=''; vue.hidden=true; document.body.style.overflow='';
    if(retour) retour.focus();
  }
  function open(card){
    var video=card.getAttribute('data-video'), titre=card.querySelector('strong').textContent, el;
    scene.innerHTML='';
    if(video){
      el=document.createElement('video'); el.controls=true; el.muted=true; el.setAttribute('playsinline','');
      el.poster=card.getAttribute('data-poster'); el.src=video;
    }else{ el=document.createElement('img'); el.alt=titre; el.src=card.getAttribute('data-photo'); }
    scene.appendChild(el);
    document.getElementById('reaTitre').textContent=titre;
    document.getElementById('reaTexte').textContent=card.querySelector('.rea-desc').textContent;
    retour=card; vue.hidden=false; document.body.style.overflow='hidden'; fermer.focus();
    if(video){ var p=el.play(); if(p&&p.catch) p.catch(function(){}); }
  }
  var cards=document.querySelectorAll('.rea-card');
  for(var i=0;i<cards.length;i++) cards[i].addEventListener('click',function(){open(this);});
  fermer.addEventListener('click',close);
  vue.addEventListener('click',function(e){if(e.target===vue||e.target===scene) close();});
  document.addEventListener('keydown',function(e){
    if(vue.hidden) return;
    if(e.key==='Escape') close();
    else if(e.key==='Tab'&&!scene.querySelector('video')){e.preventDefault();fermer.focus();}
  });
})();
