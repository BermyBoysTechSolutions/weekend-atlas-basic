const places = [
  {name:'Alpine Lake', type:'Mountains', art:'alpine', text:'Pine trails and still water beneath a jagged mountain skyline.', plan:'Walk the lakeside loop at sunrise, then stop for a picnic by the water.'},
  {name:'Copper Canyon', type:'Desert', art:'canyon', text:'Warm sandstone ridges and long views across the desert.', plan:'Follow the marked rim trail in the morning and watch the rock change color at dusk.'},
  {name:'Coastal Bluff', type:'Coast', art:'coast', text:'Wind swept cliffs and a bright stretch of open ocean.', plan:'Take the coastal path to the overlook and spend the afternoon by the cove.'}
];
const categories = ['All places','Mountains','Desert','Coast'];
let current = 'All places';
let selected = null;
let saved = [];
try { saved = JSON.parse(localStorage.getItem('atlas-saved-basic') || '[]'); } catch {}
const filters = document.querySelector('#filters');
const cards = document.querySelector('#cards');
const dialog = document.querySelector('#details');
const status = document.querySelector('#status');
function renderFilters(){
  filters.innerHTML='<label>Filter <select>'+categories.map(c=>'<option>'+c+'</option>').join('')+'</select></label>';
  filters.querySelector('select').onchange=e=>{current=e.target.value;renderCards()};
}
function renderCards(){
  const visible=places.filter(p=>current==='All places'||p.type===current);
  cards.innerHTML=visible.map(p=>'<article class="card"><img src="art/'+p.art+'.svg" alt=""><div class="card-body"><span class="tag">'+p.type+'</span><h3>'+p.name+'</h3><p>'+p.text+'</p><button data-place="'+p.art+'">View guide →</button></div></article>').join('');
  cards.querySelectorAll('button').forEach(b=>b.onclick=()=>openGuide(places.find(p=>p.art===b.dataset.place),b));
  status.textContent=visible.length+' '+(visible.length===1?'place':'places')+' shown';
}
let opener=null;
function openGuide(p,button){
  selected=p;opener=button;
  document.querySelector('#detail-content').innerHTML='<img class="detail-art" src="art/'+p.art+'.svg" alt=""><p class="tag">'+p.type+'</p><h2>'+p.name+'</h2><p>'+p.text+'</p><p>'+p.plan+'</p><button class="save" aria-pressed="'+saved.includes(p.art)+'">'+(saved.includes(p.art)?'Saved ✓':'Save for later')+'</button>';
  const save=dialog.querySelector('.save');
  save.onclick=()=>{saved=saved.includes(p.art)?saved.filter(x=>x!==p.art):[...saved,p.art];try{localStorage.setItem('atlas-saved-basic',JSON.stringify(saved))}catch{}save.textContent=saved.includes(p.art)?'Saved ✓':'Save for later';save.setAttribute('aria-pressed',saved.includes(p.art))};
  dialog.showModal();

}
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{if(opener)opener.focus()});
renderFilters();renderCards();
