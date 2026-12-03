import {ids,fields,init,advance,act,mood} from './state.js';
const names={pikachu:'Pikachu',bulbasaur:'Bulbasaur',charmander:'Charmander'};
const emoji={pikachu:'⚡',bulbasaur:'🌱',charmander:'🔥'};
const labels={fome:'Saciedade',energia:'Energia',saude:'Saúde',afeto:'Afeto'};
const $=(id)=>document.getElementById(id);
const key='tamai-alpha-v1';
let state={active:null,pets:{}};
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&saved.pets)state=saved}catch{}
const remember=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{}};
const stage=$('stage'), heart=$('heart');let drawing=null, modulePromise=null, timer=0;
for(const id of ids){
 const b=document.createElement('button');b.innerHTML='<span class="ball" aria-hidden="true"></span>'+names[id];b.onclick=()=>select(id,true);$('choices').append(b);
}
for(const f of fields){const l=document.createElement('label');l.innerHTML='<span>'+labels[f]+'</span><progress max="100" id="v-'+f+'"></progress>';$('meters').append(l)}
function select(id,focus=false){
 if(!ids.includes(id))return;
 state.active=id; state.pets[id]??=init(Date.now());remember();
 $('choose').hidden=true; $('game').hidden=$('controls').hidden=false;
 $('petName').textContent=names[id]; $('fallback').textContent=emoji[id];$('message').textContent='Cuide do seu amigo.';
 if(focus)stage.focus({preventScroll:true});
 render();drawing?.select(id);
 modulePromise??=import('./model.js').then(m=>{drawing=m.create(stage);if(state.active&&drawing){drawing.select(state.active);render()}}).catch(()=>{});
}
$('swap').onclick=()=>{state.active=null;remember();$('choose').hidden=false;$('game').hidden=$('controls').hidden=true;drawing?.select(null);$('choices').querySelector('button').focus()};
function render(){
 if(!state.active)return;
 const id=state.active,p=advance(state.pets[id],Date.now());state.pets[id]=p;remember();
 for(const f of fields){const bar=$('v-'+f);bar.value=p[f];bar.setAttribute('aria-valuetext',p[f]+'%')}
 const current=mood(p);$('mood').textContent=current;$('fallback').hidden=!!drawing;
 stage.setAttribute('aria-label','Fazer carinho em '+names[id]+'. No celular, deslize o dedo sobre o personagem.');
 drawing?.mood(current);
}
function action(a){
 if(!state.active)return;const id=state.active;state.pets[id]=act(state.pets[id],a,Date.now());render();
 $('message').textContent={feed:'Nhac! Mais saciedade.',sleep:'Soneca começando…',med:'Remédio tomado.',pet:'Carinho recebido!'}[a];drawing?.react(a);
 if(a==='pet'){clearTimeout(timer);heart.classList.remove('pop');void heart.offsetWidth;heart.textContent='♥';heart.classList.add('pop');timer=setTimeout(()=>heart.textContent='',770)}
}
for(const b of document.querySelectorAll('[data-action]'))b.onclick=()=>action(b.dataset.action);
stage.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action('pet')}});
let stroke=null;
stage.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;stroke={x:e.clientX,y:e.clientY,total:0,done:false};stage.setPointerCapture(e.pointerId)};
stage.onpointermove=e=>{if(!stroke||!e.isPrimary||stroke.done)return;stroke.total+=Math.hypot(e.clientX-stroke.x,e.clientY-stroke.y);stroke.x=e.clientX;stroke.y=e.clientY;if(stroke.total>24){stroke.done=true;action('pet')}};
stage.onpointerup=()=>{if(stroke&&!stroke.done)action('pet');stroke=null};stage.onpointercancel=()=>stroke=null;
const food=document.querySelector('[data-action=feed]');let drag=null,suppress=false;
const hit=(e)=>{const r=stage.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
food.onclick=()=>{if(!suppress)action('feed')};
food.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;suppress=false;drag={x:e.clientX,y:e.clientY,icon:null};food.setPointerCapture(e.pointerId)};
food.onpointermove=e=>{if(!drag)return;if(!drag.icon&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9){drag.icon=document.createElement('span');drag.icon.className='dragghost';drag.icon.textContent='🍓';document.body.append(drag.icon)}if(drag.icon){drag.icon.style.left=e.clientX+'px';drag.icon.style.top=e.clientY+'px';stage.classList.toggle('ready',hit(e))}};
function end(e,drop){if(!drag)return;if(drag.icon){suppress=true;if(drop&&hit(e))action('feed');drag.icon.remove();stage.classList.remove('ready');setTimeout(()=>suppress=false,300)}drag=null}
food.onpointerup=e=>end(e,true);food.onpointercancel=e=>end(e,false);
setInterval(render,650);
if(ids.includes(state.active))select(state.active);
