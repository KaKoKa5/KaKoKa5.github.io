const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
let language='fr';
const nav=$('.goo-nav'),blob=$('.nav-blob');
function moveBlob(link){if(!link)return;const n=nav.getBoundingClientRect(),r=link.getBoundingClientRect();blob.style.width=r.width+'px';blob.style.transform=`translateX(${r.left-n.left-5}px)`}
window.addEventListener('resize',()=>moveBlob($('.nav-link.active')));moveBlob($('.nav-link.active'));

const pageIds=['projects','level-design'];
const album=$('#portfolioAlbum');
let currentPage=0;
function showPage(index, updateHash=true, scroll=false){
  if(index<0 || index>=pageIds.length)return;
  currentPage=index;
  pageIds.forEach((id,i)=>{
    const sheet=document.getElementById(id);
    const selected=i===index;
    sheet.hidden=!selected;
    sheet.classList.toggle('is-active',selected);
    if(!selected) $$('video',sheet).forEach(video=>video.pause());
  });
  $$('.folder-tab').forEach((tab,i)=>{
    const selected=i===index;
    tab.classList.toggle('is-active',selected);
    tab.setAttribute('aria-pressed',String(selected));
  });
  const active=$(`.nav-link[data-section="${pageIds[index]}"]`);
  $$('.nav-link').forEach(a=>a.classList.toggle('active',a===active));
  moveBlob(active);
  if(updateHash)history.replaceState(null,'','#'+pageIds[index]);
  if(scroll)album.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
}
function pageFromHash(){
  const index=pageIds.indexOf(location.hash.slice(1));
  if(index>=0)showPage(index,false,true);
}
$$('.folder-tab').forEach(tab=>tab.addEventListener('click',()=>showPage(Number(tab.dataset.page),true,true)));
document.addEventListener('click',e=>{
  const anchor=e.target.closest('a[href="#projects"],a[href="#level-design"]');
  if(anchor){e.preventDefault();showPage(pageIds.indexOf(anchor.hash.slice(1)),true,true);}
});
window.addEventListener('hashchange',pageFromHash);
if(location.hash==='#systems')history.replaceState(null,'','#projects');
const initialPage=pageIds.indexOf(location.hash.slice(1));
showPage(initialPage<0?0:initialPage,false);
if(initialPage>=0)requestAnimationFrame(()=>album.scrollIntoView({block:'start'}));
const langToggle=$('#langToggle');
function setLanguage(lang){language=lang;document.documentElement.lang=lang;langToggle.innerHTML=lang==='fr'?'EN <i>↗</i>':'FR <i>↗</i>';$$('[data-fr][data-en]').forEach(el=>{const value=el.dataset[lang];if(value!==undefined){if(el.tagName==='H2'&&value.includes('<'))el.innerHTML=value;else el.textContent=value;}});refreshFacts();}
langToggle.addEventListener('click',()=>setLanguage(language==='fr'?'en':'fr'));
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');$$('#projects .project-card').forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.type!==btn.dataset.filter;});}));
// Project details: a large, keyboard-accessible zoomed view.
const projectDialog=$('#projectDialog'),projectDialogBody=$('#projectDialogBody');
let projectTrigger=null;
function casaLeoneDetails(card) {
  const local=(fr,en)=>language==='fr'?fr:en;
  const section=document.createElement('article');
  section.className='casa';
  const itch=$('.project-link',card).href;
  const play='<a class="button button-hot" href="'+itch+'" target="_blank" rel="noopener noreferrer">'+local('JOUER','PLAY')+' ↗</a>';
  const demo=(file,label)=>`<video controls playsinline preload="none" aria-label="${label}" src="assets/casa-leone/${file}.mp4"></video>`;
  section.innerHTML=`
    <header class="casa-cover">
      <aside><h3 id="projectDialogTitle">LA CASA LEONE</h3>
        <strong>${local('MON RÔLE','MY ROLE')}</strong>
        <ul>${$('.role-line span',card).textContent.split(' · ').map(role=>'<li>'+role+'</li>').join('')}</ul>
      </aside>
    </header>
    <div class="casa-row">
      <div>
        <p>${local('Nous avons créé La Casa Leone en partenariat avec l’APEL du Rhône pour sensibiliser les enfants au harcèlement scolaire. Ici, un restaurant italien remplace l’école. Vos collègues, des animaux, incarnent différents profils de harceleurs.', 'We created La Casa Leone with APEL du Rhône to raise awareness of school bullying. An Italian restaurant takes the place of the school, and your animal coworkers portray different types of bullies.')}</p>
        <p>${local('Chaque fin invite les enfants à réfléchir, sans jugement, à une question. Comment réagir lorsqu’on est victime ou témoin de harcèlement ?', 'Each ending invites children to consider a question without fear of judgment. What can you do if you experience or witness bullying?')}</p>
        ${play}
      </div>
      ${demo('trailer',local('Bande-annonce de La Casa Leone','La Casa Leone trailer'))}
    </div>
    <div class="casa-row">
      ${demo('tables',local('Réservation des tables','Table reservations'))}
      <div><h4>${local('La gestion des tables','Managing tables')}</h4>
        <p>${local('Le restaurant est un système à part entière. Il connaît le nombre de tables, le menu proposé par la cuisine et les horaires d’ouverture.', 'The restaurant is a system in its own right. It tracks the number of tables, the kitchen’s menu and the opening hours.')}</p>
        <p>${local('Chaque table garde en mémoire le groupe qui s’y installe. Elle lui est réservée jusqu’à la fin du repas, puis se libère. Le joueur peut ainsi interagir avec toute la table en une seule fois, sans avoir à s’adresser à chaque client.', 'Each table keeps track of the group seated there. It stays reserved for that group until the meal ends, then becomes available again. This lets the player interact with the entire table in one go instead of addressing each customer individually.')}</p>
      </div>
    </div>
    <div class="casa-row">
      <div><h4>${local('La patience des clients','Customer patience')}</h4>
        <p>${local('Les PNJ utilisent le composant NavMeshAgent de Unity pour se déplacer. Pour leur IA, j’ai conçu une machine à états modulaire et évolutive. Chaque PNJ réagit aux événements selon sa propre logique.', 'NPCs use Unity’s NavMeshAgent to move around. I designed a modular, extensible state machine for their AI. Each NPC responds to events according to its own logic.')}</p>
        <p>${local('Dans cette démonstration, chaque état correspond à un niveau de patience du client.', 'In this demo, each state represents a different level of customer patience.')}</p>
      </div>
      ${demo('pnj',local('États de patience des PNJ','NPC patience states'))}
    </div>
    <nav class="casa-links" aria-label="La Casa Leone">
      ${play}
      <div><a href="https://github.com/KaKoKa5/CasaLeone" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a href="${itch}" target="_blank" rel="noopener noreferrer">itch.io ↗</a></div>
    </nav>`;
  const cover=$('.project-image img',card).cloneNode();
  $('.casa-cover',section).prepend(cover);
  return section;
}
function soulMachineDetails(card) {
  const local=(fr,en)=>language==='fr'?fr:en;
  const panel=document.createElement('article');
  panel.className='soul-detail';
  panel.innerHTML=`
    <header class="soul-cover">
      <img src="assets/soul-machine/banner.webp" width="1295" height="657" alt="Soul Machine">
      <div>
        <h3 id="projectDialogTitle">SOUL MACHINE</h3>
        <strong>${local('MON RÔLE','MY ROLE')}</strong>
        <p>Gameplay Programmer</p>
      </div>
    </header>
    <div class="soul-gameplay">
      <div>
        <p>${local('Pendant cette game jam d’une semaine sur le thème « Au-delà des limites », j’ai développé le gameplay de Soul Machine.', 'During this week-long game jam themed “Cranked to 11”, I developed the gameplay for Soul Machine.')}</p>
        <p>${local('J’ai programmé toute la logique du système de contrats. En remplissant les objectifs de ces contrats, le joueur pouvait gagner des billes supplémentaires.', 'I programmed the logic behind the contract system. Players could earn extra balls by completing contract objectives.')}</p>
        <p>${local('Je me suis aussi chargé du flipper et de son game feel.', 'I also worked on the pinball mechanics and how they felt to play.')}</p>
        <a class="button button-hot" href="${$('.project-link',card).href}" target="_blank" rel="noopener noreferrer">${local('JOUEZ','PLAY')}</a>
      </div>
      <video controls playsinline preload="none" aria-label="Soul Machine — Gameplay" src="assets/soul-machine/gameplay.mp4"></video>
    </div>
    <figure class="soul-reviews">
      <figcaption>${local('Retours des joueurs','Player feedback')}</figcaption>
      <a href="assets/soul-machine/feedback.webp" target="_blank" rel="noopener noreferrer">
        <img src="assets/soul-machine/feedback.webp" width="922" height="707" alt="${local('Agrandir les trois avis sur les graphismes, le gameplay et la physique','Enlarge three reviews about the art, gameplay and physics')}">
      </a>
    </figure>
    <div class="soul-actions">
      <a class="soul-source" href="https://github.com/KaKoKa5/GamblersJam" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a class="soul-source" href="${$('.project-link',card).href}" target="_blank" rel="noopener noreferrer">itch.io ↗</a>
    </div>`;
  return panel;
}
function casaLevelDetails(){
  const panel=document.createElement('article');
  panel.className='casa casa-ld';
  const project=$('#projects [data-project="casa-leone"]');
  const itch=$('.project-link',project).href;
  const shot=(n,fr,en)=>{
    const src='assets/casa-leone/ld/'+n+(n===7?'.png':'.webp');
    return `<figure><a href="${src}" target="_blank" rel="noopener noreferrer"><img loading="lazy" src="${src}" alt="${tr(fr,en)}"></a><figcaption>${tr(fr,en)} ↗</figcaption></figure>`;
  };
  panel.innerHTML=`
    <header class="casa-cover"><aside><h3 id="projectDialogTitle">La Casa Leone</h3></aside></header>
    <h4>${tr('Les plans du restaurant','Restaurant layouts')}</h4>
    <div class="casa-sketches">
      ${shot(1,'Volumes de départ','Initial layout')}
      ${shot(2,'Escaliers opposés','Opposing staircases')}
      ${shot(3,'Trois pièces en haut','Three rooms at the top')}
      ${shot(4,'Escaliers rapprochés','Closer staircases')}
    </div>
    <p>${tr('Ces quatre croquis montrent comment j’ai testé différentes formes pour le restaurant. Dans ce jeu coopératif en vue de côté, chaque détour prend du temps sur le service. Ma priorité était de permettre aux joueurs de passer rapidement de la cuisine aux tables, même quand ils travaillent à des étages différents.','These four sketches show how I explored different restaurant layouts. In a side-view co-op game, every detour costs time during service. I wanted players to move quickly between the kitchen and the tables, even when working on different floors.')}</p>
    <div class="casa-row">
      ${shot(5,'Les trajets entre les étages','Routes between floors')}
      <div><h4>${tr('Un raccourci par l’extérieur','An outdoor shortcut')}</h4>
      <p>${tr('J’ai retenu deux escaliers proches l’un de l’autre pour que les joueurs puissent enchaîner les montées jusqu’au dernier étage. Pour redescendre, ils ont le choix. Ils peuvent reprendre les escaliers ou emprunter l’échelle extérieure pour rejoindre directement le rez-de-chaussée.','I placed the staircases close together so players can climb to the top floor in quick succession. On the way down, they can retrace their steps or take the outdoor ladder straight to the ground floor.')}</p></div>
    </div>
    <div class="casa-row">
      <div><h4>${tr('Le coût d’une pause','The cost of a break')}</h4>
      <p>${tr('Dans La Casa Leone, passer aux toilettes fait légèrement baisser la jauge de stress. Leur emplacement détermine donc combien de temps un joueur doit laisser son coéquipier gérer seul le service.','In La Casa Leone, using the restroom lowers the stress meter slightly. Its location determines how long a player leaves their teammate to handle service alone.')}</p></div>
      ${shot(6,'Emplacement retenu entre les deux salles de service','Final position between the two dining rooms')}
    </div>
    <div class="casa-row">
      ${shot(7,'Premier essai au dernier étage','Initial placement on the top floor')}
      <div><h4>${tr('Réduire le détour','Shortening the detour')}</h4>
      <p>${tr('Au départ, nous avions placé les toilettes tout en haut, à droite. Nous voulions que prendre une pause ait un prix. Mais avec le rythme soutenu en cuisine, le trajet aller-retour pénalisait trop les joueurs.','We originally put the restroom in the top-right corner. We wanted taking a break to come at a cost. But with the kitchen moving so fast, the round trip was too punishing.')}</p>
      <p>${tr('Nous les avons donc déplacées entre les deux salles de service. Le trajet est plus court et les joueurs peuvent faire baisser leur stress sans s’absenter aussi longtemps.','We moved the restroom between the two dining rooms. The shorter trip lets players manage stress without leaving their teammate alone for as long.')}</p></div>
    </div>
    <div class="casa-links"><a class="button button-hot" href="${itch}" target="_blank" rel="noopener noreferrer">${tr('Jouez','Play')} ↗</a></div>`;
  $('.casa-cover',panel).prepend($('.project-image img',project).cloneNode());
  return panel;
}
// The filtered cards are also the source of the reading order.
const projectBar=$('.project-dialog-bar',projectDialog);
const pager=document.createElement('nav');
pager.className='zoom-pager';
projectBar.insertBefore(pager,$('.project-dialog-close',projectBar));
let selectedProject=null;
const tr=(fr,en)=>language==='fr'?fr:en;
const getText=value=>Array.isArray(value)?value[language==='fr'?0:1]:value;
function availableCards(card){
  return $$('.project-card',card.closest('.project-grid')).filter(c=>!c.hidden);
}
function advance(step){
  if(!projectDialog.open||!selectedProject)return;
  const items=availableCards(selectedProject);
  if(items.length<2)return;
  const next=items[(items.indexOf(selectedProject)+step+items.length)%items.length];
  openProject(next,projectTrigger,step);
}
function renderNavigation(card,step){
  selectedProject=card;
  const items=availableCards(card), n=items.length, pos=items.indexOf(card);
  pager.hidden=n<2;
  pager.replaceChildren();
  if(n<2)return;
  const at=d=>items[(pos+d+n)%n];
  const title=c=>$('h3',c).textContent;
  const prev=tr('Précédent','Previous'),next=tr('Suivant','Next');
  pager.setAttribute('aria-label',tr('Navigation des projets','Project navigation'));
  function arrow(d,caption,full){
    const button=document.createElement('button');
    button.type='button';
    button.dataset.step=d;
    const label=caption+' · '+title(at(d));
    button.title=label;
    button.setAttribute('aria-label',label);
    button.innerHTML=d<0?'← <span>'+caption+'</span>':'<span>'+caption+'</span> →';
    if(full){
      const name=document.createElement('b');
      name.textContent=title(at(d));button.append(name);
    }
    button.onclick=()=>advance(d);
    return button;
  }
  const index=document.createElement('span');
  index.textContent=(pos+1)+' / '+n;
  pager.append(arrow(-1,prev), index, arrow(1,next));
  const footer=document.createElement('nav');
  footer.className='zoom-browse';
  footer.setAttribute('aria-label',tr('Parcourir les projets','Browse projects'));
  const deck=document.createElement('div');
  deck.className='zoom-fan';
  deck.setAttribute('aria-hidden','true');
  // Local frames keep the navigation usable offline.
  const art={gobflin:'gobflin/1','industrial-site':'level-design/overview','casa-leone':'casa-leone/trailer','soul-machine':'soul-machine/banner'};
  for(let i=Math.min(4,n)-1;i>=0;i--){
    const c=at(i), face=document.createElement('div');
    face.className='zoom-face';
    face.style.setProperty('--order',i);
    const picture=art[c.dataset.project||c.dataset.study];
    if(picture){
      const img=document.createElement('img');img.draggable=false;img.alt='';img.src='assets/'+picture+'.webp';face.append(img);
    }else face.classList.add('zoom-silver');
    const text=document.createElement('span');text.textContent=title(c);face.append(text);deck.append(face);
  }
  footer.append(arrow(-1,prev,true),deck,arrow(1,next,true));
  const note=document.createElement('div');note.className='zoom-swipe-hint';
  note.textContent=tr('Faites glisser la carte ou utilisez les flèches','Drag the card or use the arrows');
  footer.append(note); projectDialogBody.append(footer);
  const front=deck.lastElementChild;
  let drag=null;
  deck.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    deck.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,dx:0};
    front.style.transition='none';
  };
  deck.onpointermove=e=>{
    if(!drag||e.pointerId!==drag.id)return;
    drag.dx=e.clientX-drag.x;
    const x=Math.min(155,Math.max(-155,drag.dx));
    front.style.transform='translateX('+x+'px) rotate('+x/6+'deg)';
  };
  function finish(e){
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x; drag=null;
    front.style.transition='';front.style.transform='';
    if(e.type==='pointerup'&&Math.abs(dx)>=Math.min(90,deck.clientWidth*.55))advance(dx<0?1:-1);
  }
  deck.onpointerup=deck.onpointercancel=deck.onlostpointercapture=finish;
  if(step&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&projectDialogBody.animate){
    projectDialogBody.animate([{opacity:.35,transform:'translateX('+step*30+'px) rotate('+step*.45+'deg)'},{opacity:1,transform:'none'}],{duration:245,easing:'ease-out'});
  }
}
projectDialog.addEventListener('keydown',e=>{
  if(e.target.closest('video,input,textarea,select,[contenteditable]')||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||e.repeat||pager.hidden)return;
  if(['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault();advance(e.key==='ArrowRight'?1:-1);
  }
});

// Fields without a confirmed value are omitted on the page.
// Values can be plain strings or [French, English].
const projectFacts={
 'gobflin':{duration:['En cours','In development'],genre:['Infiltration · Énigmes','Stealth · Puzzles'],roles:'Level Designer · Gameplay Programmer'},
 'casa-leone':{duration:['2 mois','2 months'],team:6,year:'2026',engine:'Unity',genre:['Gestion coopérative · Sensibilisation au harcèlement','Co-op management · Bullying awareness'],roles:'Producer · Lead Dev · Game Designer'},
 'soul-machine':{duration:['1 semaine','1 week'],team:7,year:'2026',engine:'Unity',genre:['Flipper arcade','Arcade pinball'],roles:'Gameplay Programmer'},
 'knightfight':{duration:['2 semaines','2 weeks'],team:1,year:'2026',engine:'Roblox Studio',genre:['Tower defense médiéval','Medieval tower defense'],roles:['Développement complet en solo','Sole developer — full project']},
 'industrial-site':{duration:['1 semaine','1 week'],team:1,year:'2026',engine:'Unity',genre:['Infiltration · Action-aventure','Stealth · Action-adventure'],roles:'Level Designer · Gameplay Programmer'}
};
function factsFor(card){return projectFacts[card.dataset.project||card.dataset.study];}
function factList(card,full){
  const data=factsFor(card);
  const fields=[
    ['duration','Production','Production'],['team','Équipe','Team'],['year','Année','Year'],
    ['engine','Moteur','Engine'],['genre','Genre','Genre'],['roles','Mes rôles','My roles']
  ];
  const list=document.createElement('dl');
  list.className=full?'key-facts full-facts':'key-facts card-facts';
  for(const [key,fr,en] of fields){
    if(!data[key]||(!full&&!card.dataset.study&&key==='roles'))continue;
    const pair=document.createElement('div'), label=document.createElement('dt'), value=document.createElement('dd');
    pair.className='fact-'+key;
    label.textContent=tr(fr,en);
    if(key==='roles'&&!getText(data[key]).includes('·'))label.textContent=tr('Mon rôle','My role');
    value.textContent=key==='team'?(data.team===1?'Solo':data.team+tr(' personnes',' people')):getText(data[key]);
    pair.append(label,value);list.append(pair);
  }
  return list;
}
function refreshFacts(){
  for(const card of $$('.project-card')){
    const data=factsFor(card); if(!data)continue;
    const roles=$('.role-line',card);
    if(!card.dataset.study)$('span',roles).textContent=getText(data.roles);
    $('.card-facts',card)?.remove();
    roles.before(factList(card,false));
  }
}
function addDetailFacts(card){
  if(!factsFor(card))return;
  const facts=factList(card,true);
  const header=$('.gob-cover,.casa-cover,.soul-cover',projectDialogBody);
  if(header){
    const title=$('h3',header);
    title.parentElement.replaceChildren(title,facts);
  }else if(card.dataset.study){
    $('.ld-intro',projectDialogBody).append(facts);
  }else{
    $('.card-facts',projectDialogBody)?.remove();
    $('.role-line',projectDialogBody).replaceWith(facts);
  }
}

refreshFacts();
function openProject(card,trigger,step=0){
  $$('video',projectDialog).forEach(v=>v.pause());
  projectTrigger=trigger;
  if(card.dataset.study){
    const study=document.getElementById(card.dataset.study).content.firstElementChild.cloneNode(true);
    $('.ld-intro h2',study).id='projectDialogTitle';
    $$('[data-fr][data-en]',study).forEach(el=>{el.textContent=el.dataset[language];});
    projectDialogBody.replaceChildren(study);
  } else if(card.dataset.project==='gobflin'){
    projectDialogBody.replaceChildren(gobDetails(!!card.closest('#projects')));
  } else if(card.dataset.project==='casa-leone'){
    projectDialogBody.replaceChildren(card.closest('#level-design') ? casaLevelDetails() : casaLeoneDetails(card));
  } else if(card.dataset.project==='soul-machine'){
    projectDialogBody.replaceChildren(soulMachineDetails(card));
  } else {
    const image=$('.project-image',card).cloneNode(true);
    $('.image-open',image)?.remove();
    const info=$('.project-info',card).cloneNode(true);
    $('.project-expand',info)?.remove();
    $('h3',info).id='projectDialogTitle';
    projectDialogBody.replaceChildren(image,info);
  }
  const themedPanel=$('.casa',projectDialogBody);
  if(themedPanel) themedPanel.style.setProperty('--banner','url("'+$('.casa-cover img',themedPanel).src+'")');
  const bar=$('.project-dialog-bar span',projectDialog);
  bar.textContent=card.closest('#level-design')?'LEVEL DESIGN':bar.dataset[language];
  $('.project-dialog-close',projectDialog).setAttribute('aria-label',language==='fr'?'Fermer la fiche':'Close details');
  addDetailFacts(card);
  $$('video[src]',projectDialogBody).forEach(video=>{
    video.poster=video.getAttribute('src').replace(/\.mp4$/,'.webp');
  });
  renderNavigation(card,step);
  if(!projectDialog.open)projectDialog.showModal();
  projectDialog.scrollTop=0;
  const focusTarget=step?$('button[data-step=\"'+step+'\"]',pager):null;
  (focusTarget||$('.project-dialog-close')).focus({preventScroll:true});
}
$$('.project-card').forEach(card=>{
  const image=$('.project-image',card);
  const title=$('h3',card).textContent;
  const button=document.createElement('button');
  button.type='button';button.className='project-expand';
  button.dataset.fr='AGRANDIR LA FICHE ↗';button.dataset.en='EXPAND PROJECT ↗';
  button.textContent=button.dataset.fr;
  button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click',()=>openProject(card,button));
  $('.project-info',card).append(button);
  image.addEventListener('click',e=>{e.preventDefault();openProject(card,image);});
  image.setAttribute('aria-haspopup','dialog');
  const label=$('.image-open',image);
  if(label){label.dataset.fr='AGRANDIR ↗';label.dataset.en='EXPAND ↗';label.textContent=label.dataset.fr;}
  card.addEventListener('click',e=>{if(!e.target.closest('a,button'))openProject(card,button);});
});
$('.project-dialog-close').addEventListener('click',()=>projectDialog.close());
projectDialog.addEventListener('click',e=>{if(e.target===projectDialog){const r=projectDialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)projectDialog.close();}});
projectDialog.addEventListener('close',()=>{ $$('video',projectDialog).forEach(v=>v.pause());projectTrigger?.focus({preventScroll:true});selectedProject=null;projectDialogBody.replaceChildren(); });
document.addEventListener('play',e=>{
  if(e.target.tagName==='VIDEO')$$('video').forEach(v=>{if(v!==e.target&&!v.paused)v.pause();});
},true);
$('#year').textContent=new Date().getFullYear();
// Interactive pixel-dot ember field: pointer proximity warms nearby dots.
const canvas=$('#embers'),ctx=canvas.getContext('2d');let w,h,dots=[],pointer={x:-1000,y:-1000};
function resize(){w=canvas.width=innerWidth;h=canvas.height=innerHeight;dots=[];const step=19;for(let y=8;y<h;y+=step)for(let x=8;x<w;x+=step)dots.push({x,y,p:Math.random()*Math.PI*2,r:1.05+Math.random()*.55});}function draw(t=0){ctx.clearRect(0,0,w,h);for(const d of dots){const dx=d.x-pointer.x,dy=d.y-pointer.y,dist=Math.hypot(dx,dy),heat=Math.max(0,1-dist/175),wave=(Math.sin(t*.0012+d.p)+1)*.5;const alpha=.07+wave*.12+heat*.62;ctx.beginPath();ctx.arc(d.x,d.y,d.r+heat*1.5,0,Math.PI*2);ctx.fillStyle=heat>.55?`rgba(255,${Math.floor(85+wave*90)},${Math.floor(15+wave*20)},${alpha})`:`rgba(210,${Math.floor(125+wave*55)},${Math.floor(85+wave*35)},${alpha})`;ctx.fill();}requestAnimationFrame(draw)}addEventListener('resize',resize);addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY});addEventListener('pointerleave',()=>{pointer.x=-1000;pointer.y=-1000});resize();requestAnimationFrame(draw);

function gobDetails(isProject=false){
  const root=document.createElement('article');
  root.className='gob-detail';
  const fig=(n,fr,en,showCaption=true)=>{
    const src='assets/gobflin/'+n+'.webp', caption=tr(fr,en);
    return `<figure><a href="${src}" target="_blank" rel="noopener" aria-label="${tr('Agrandir','Enlarge')} · ${caption}"><img src="${src}" loading="lazy" alt="${caption}"></a>${showCaption ? `<figcaption>${caption} ↗</figcaption>` : ''}</figure>`;
  };
  const p=(fr,en)=>'<p>'+tr(fr,en)+'</p>';
  const chapter=(n,fr,en)=>'<h4><span>'+n+'</span>'+tr(fr,en)+'</h4>';
  const intro=`
    <div class="gob-cover"><img src="assets/gobflin/1.webp" alt=""><div><h3 id="projectDialogTitle">Gobflin — Le super plan</h3></div></div>
    ${p('Les humains ont volé le château des Gobflins. Bon, les Gobflins le leur avaient volé en premier… Dans ce jeu d’infiltration, vous menez une armée de Gobflins jusqu’au roi, un soldat à la fois. Vos recrues sont fragiles, mais même mortes, elles restent utiles. Le Gobflin suivant peut se servir du cadavre de son prédécesseur pour résoudre une énigme.','The humans stole the Gobflins’ castle. To be fair, the Gobflins stole it from them first… In this stealth game, you lead an army of Gobflins to the king, one soldier at a time. Your recruits are fragile, but even in death they can help. Each new Gobflin can use the previous one’s corpse to solve a puzzle.')}
`;
  const architecture=`${p('Pour ancrer cet univers fantastique dans une architecture familière, je me suis inspiré des intérieurs des châteaux de la Renaissance, avec quelques touches d’architecture romaine.','To ground this fantasy world in familiar architecture, I drew on Renaissance castle interiors with a few touches of Roman architecture.')}`;
  if(isProject){
    root.classList.add('gob-gameplay');
    root.innerHTML=intro+fig(13,'La salle des fêtes du château','The castle banquet hall',false)+gobGameplay(p,chapter);
    return root;
  }
  root.innerHTML=intro+architecture+`
    ${fig(2,'La salle des fêtes vue depuis la charpente','The banquet hall from the rafters')}
    ${chapter('01','Difficulté rencontrée','Design challenge')}
    ${p('Comment montrer au joueur ce qu’il peut faire sans couvrir le château de grandes flèches ? Je voulais le laisser libre de choisir son chemin et sa façon d’aborder chaque mission. Pour que les options se lisent dans l’architecture, j’ai testé plusieurs agencements, dès la première pièce.','How do you show players what they can do without plastering the castle with arrows? I wanted them to choose their own route and how to tackle each mission. I tested different layouts to let the architecture suggest the options, starting in the very first room.')}
    ${chapter('02','La cuisine','The kitchen')}
    <div class="gob-pair">
      <div>${fig(5,'Premier essai de la cuisine','First kitchen prototype')}
      ${p('Vous commencez dans la cuisine. J’en ai fait un tutoriel où vous apprenez à déplacer votre Gobflin et à repérer les premiers pièges. Les premiers personnages que vous croisez vous donnent ensuite une raison de vous faire discret.','You start in the kitchen. I designed it as a tutorial where you learn to move your Gobflin and spot the first traps. The first NPCs you encounter then give you a reason to sneak around.')}</div>
      <div>${fig(3,'Plan de la cuisine remaniée','Revised kitchen layout')}
      ${p('Dans mon premier essai, la pièce était trop petite. Le mobilier encombrait le passage alors que le joueur découvrait à peine la physique du jeu. J’ai donc élargi les espaces autour des tables pour dégager la vue et laisser plus de place aux déplacements.','My first version was too small. Furniture got in the way while players were still getting used to the game’s physics. I widened the gaps around the tables to clear sightlines and give players more room to move.')}</div>
    </div>
    ${fig(4,'Blockout de la cuisine après les tests','Kitchen blockout after testing')}
    ${chapter('03','Le couloir','The corridor')}
    ${fig(6,'Première version du couloir','First corridor layout')}
    ${p('En tant que programmeur, j’avais besoin d’une zone de transition pour charger la scène suivante et décharger la précédente afin de limiter la mémoire utilisée. Le couloir s’y prêtait bien, mais dans sa première version, il manquait un peu de la malice des Gobflins.','As a programmer, I needed a transition area to load the next scene and unload the previous one to keep memory usage down. The corridor was a good fit, but the first version lacked that Gobflin mischief.')}
    <div class="gob-secret">
      ${fig(7,'Plan du couloir','Corridor floor plan')}
      <div>${fig(8,'Premier tracé en vert, en haut du mur','First route in green along the upper wall')}
      ${p('Et puis, que serait un château sans passage secret ? J’ai ajouté un raccourci vers le premier étage de la salle suivante. En l’explorant, vous pouvez aussi découvrir un fragment de l’histoire du château.','And what’s a castle without a secret passage? I added a shortcut to the floor above ground level in the next room. Exploring it also reveals a piece of the castle’s history.')}
      ${p('Le passage en vert, tout en haut du mur, semblait suspendu dans le vide. Je l’ai intégré à la charpente pour le dissimuler et lui donner une place crédible dans le décor.','The green passage high on the wall looked like it was floating. I worked it into the timber frame to conceal it and give it a plausible place in the structure.')}</div>
    </div>
    ${fig(9,'Blockout du couloir avec la nouvelle charpente','Corridor blockout with the revised timber frame')}
    ${chapter('04','Salle des fêtes','The banquet hall')}
    <div class="gob-plans">
      ${fig(10,'Rez-de-chaussée','Ground floor')}
      ${fig(11,'Étage 1','First floor')}
      ${fig(12,'Charpente','Rafters')}
    </div>
    ${p('Sur ces trois niveaux, une question se pose. Avez-vous appris à penser comme un Gobflin ? Votre mission est de faire fuir les invités en plein banquet. Plusieurs systèmes vous permettent de semer la panique, mais vous pouvez aussi laisser tout le monde finir son repas et poursuivre votre chemin.','Across these three levels, one question remains. Have you learned to think like a Gobflin? Your mission is to scare the guests away mid-feast. Several systems let you cause a panic, but you can also let everyone finish dinner and move on.')}
    <div class="gob-pair">${fig(13,'Test visuel 1','Visual test 1')}${fig(14,'Test visuel 2','Visual test 2')}</div>
    ${p('Comme dans la cuisine, j’ai testé plusieurs agencements pour éviter de surcharger le champ de vision. Depuis l’entrée, je voulais que le joueur puisse observer le banquet, puis lever les yeux et repérer les chemins qui passent au-dessus de la table.','As in the kitchen, I tested several layouts to avoid visual clutter. I wanted players to be able to watch the feast from the entrance, then look up and spot the routes above the table.')}
    ${fig(2,'Blockout de la salle des fêtes sur trois niveaux','Blockout of the three-level banquet hall')}`;
  return root;
}

function gobGameplay(p,chapter){
  const repo=(name,fr,en)=>`<a class="button gob-repo" href="https://github.com/KaKoKa5/${name}" target="_blank" rel="noopener noreferrer">GitHub · ${tr(fr,en)} ↗</a>`;
  const clip=(src,fr,en)=>{
    const label=tr(fr,en);
    return `<figure><video controls playsinline preload="none" src="assets/videos/${src}.mp4" aria-label="${label}"></video><figcaption>${label}</figcaption></figure>`;
  };
  return `
    ${chapter('01','Le feu, l’eau et le gel','Fire, water and ice')}
    <div class="gob-demo">
      ${clip('thermal-simulation-01','Le feu et l’eau en interaction','Fire and water in action')}
      <div>
        ${p('Dans Gobflin, arroser un arbre avant ou après le départ d’un feu change le résultat. Si l’arbre brûle déjà, l’eau peut l’éteindre. Si vous l’imbibez à l’avance, il mettra plus longtemps à prendre feu.','In Gobflin, the timing of a splash of water matters. Water can put out a burning tree. Soak it before the fire reaches it and it takes longer to catch fire.')}
        ${p('J’ai aussi prévu trois façons de détruire un arbre. Il peut brûler, se briser sous l’effet d’un choc lorsqu’il est gelé ou être cassé à l’état normal. Chaque cas a son propre prefab, son matériau et ses effets visuels.','I implemented three ways a tree can be destroyed. It can burn down, shatter on impact while frozen, or break in its normal state. Each outcome has its own prefab, material and visual effects.')}
      </div>
    </div>
    ${chapter('02','Quand un garde repère un incendie','When a guard spots a fire')}
    <div class="gob-demo">
      <div>
        ${p('Un arbre qui brûle peut aussi modifier la ronde d’un garde. J’ai relié les réactions des PNJ à ce qu’ils perçoivent. Si un garde voit un départ de feu, il peut interrompre sa patrouille pour s’en occuper. Un bruit à proximité peut aussi l’amener à quitter son itinéraire pour enquêter.','A burning tree can also change a guard’s route. I tied NPC reactions to what they perceive. A guard who sees a fire can break off patrol to deal with it. A nearby noise can also draw them off their route to investigate.')}
        ${p('Chaque PNJ possède un cerveau central, BrainPnj. Il reçoit les alertes des modules de vision et d’audition et décide quand passer d’un comportement à l’autre. Je peux ainsi modifier la façon dont un garde détecte un danger sans réécrire sa patrouille.','Each NPC has a central controller, BrainPnj. It receives alerts from the vision and hearing modules and decides when to switch behaviours. This lets me change how a guard detects danger without rewriting the patrol routine.')}
      </div>
      ${clip('ai-emergency-state','Réaction à un incendie','Responding to a fire')}
    </div>
    ${chapter('03','De la patrouille à la recherche','From patrol to search')}
    ${p('J’ai décomposé la routine des gardes en états. En patrouille, le garde suit des points de passage, marque des pauses et se tourne pour observer les alentours. Son champ de vision et sa portée d’écoute déterminent ce qu’il peut détecter.','I split guard behaviour into states. On patrol, a guard follows waypoints, pauses and turns to scan the area. The guard’s field of view and hearing range determine what they can detect.')}
    <div class="gob-clips">
      ${clip('ai-patrol','Patrouille et points d’arrêt','Patrol and stopping points')}
      ${clip('ai-noise-investigation','Enquête après un bruit','Investigating a noise')}
    </div>
    ${p('Si le garde perd le Gobflin de vue pendant une poursuite, il mémorise sa dernière position connue. Il inspecte plusieurs points autour de cet endroit avant de reprendre sa ronde. Le joueur peut donc profiter d’un angle mort pour s’échapper, à condition de quitter la zone de recherche.','If the guard loses sight of a Gobflin during a chase, they remember its last known position. They check several nearby points before resuming patrol. Players can use a blind spot to escape if they get clear of the search area.')}
    <div class="gob-clips gob-three">
      ${clip('ai-chase-search','Poursuite et recherche','Chase and search')}
      ${clip('ai-door-block','Porte bloquée','Blocked door')}
      ${clip('ai-ko-state','Mise K.O.','Knockout')}
    </div>
    ${repo('Unity-PnjGuardSystem','IA des PNJ','NPC AI')}
    ${chapter('04','La simulation des éléments','Element simulation')}
    ${p('Pour que ces réactions puissent se combiner, j’ai donné à chaque objet trois valeurs indépendantes, comprises entre 0 et 100. La chaleur et l’humidité diminuent ensemble lors de l’évaporation, tandis que la charge électrique se dissipe progressivement. Le composant ElementSimulation met ces valeurs à jour à chaque image.','To let these reactions interact, I gave each object three independent values between 0 and 100. Evaporation reduces both heat and moisture, while electrical charge gradually dissipates. The ElementSimulation component updates these values every frame.')}
    ${p('Quand un objet franchit un seuil, il peut changer d’état. En brûlant, il subit des dégâts et transmet de la chaleur à ses voisins. Si sa température redescend suffisamment, la combustion s’arrête. C’est ce qui permet à l’eau de freiner la propagation du feu.','Crossing a threshold can change an object’s state. A burning object takes damage and transfers heat to its neighbours. When it cools enough, combustion stops. That’s how water can slow the spread of fire.')}
    <div class="gob-clips">
      ${clip('thermal-simulation-02','Simulation des éléments · 02','Element simulation · 02')}
      ${clip('thermal-simulation-03','Simulation des éléments · 03','Element simulation · 03')}
    </div>
    ${chapter('05','Réutiliser les objets','Object pooling')}
    ${p('Quand plusieurs arbres sont détruits à la suite, les créations et suppressions d’objets peuvent s’accumuler. J’ai mis en place un système de pooling. Au chargement, PoolManager estime les besoins à partir des éléments de la scène. PrefabPool prépare les instances, puis les récupère et les réinitialise pour la prochaine destruction.','When several trees are destroyed in quick succession, repeated object creation and destruction can add up. I implemented object pooling. At load time, PoolManager estimates demand from the elements in the scene. PrefabPool prepares instances, then reclaims and resets them for the next destruction event.')}
    ${repo('Unity-ElementSimulation','Système élémentaire','Element system')}`;
}
