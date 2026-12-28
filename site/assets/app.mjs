import {VERSIONS,initial,edit,swap,compare} from './model.mjs?v=2a264ccbfa09b1061d58418901cb67bf588cd32cc386322266da6e008ea5443e';
const $=s=>document.querySelector(s),menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 let state=initial();const query=new URLSearchParams(location.search);for(const key of ['from','to'])if(query.has(key))state=edit(state,key,query.get(key));
 const fields=['from','to','filter'],inputs=fields.map(key=>$('#'+key)),status=$('[data-status]'),rows=[...document.querySelectorAll('[data-change]')],markers=[...document.querySelectorAll('[data-edition]')],list=$('[data-list]');
 const version=id=>VERSIONS.find(v=>v.id===id).version;
 function render(){
  const result=compare(state);for(const [i,key] of fields.entries())inputs[i].value=state[key];
  for(const marker of markers){const id=marker.dataset.edition;marker.dataset.traversed=String(result.editions.includes(id));marker.dataset.from=String(id===state.from);marker.dataset.to=String(id===state.to);marker.querySelector('[data-marker-state]').textContent=[id===state.from?'From':'',id===state.to?'To':'',result.editions.includes(id)?'Included':'Excluded'].filter(Boolean).join(' · ')}
  for(const row of rows){row.hidden=!result.visible.some(item=>item.id===row.dataset.change);}
  for(const item of result.visible)list.append(rows.find(row=>row.dataset.change===item.id));
  for(const [key,value] of Object.entries({total:result.total,feature:result.counts.feature,fix:result.counts.fix,improvement:result.counts.improvement,visible:result.visible.length}))$('.receipts strong[data-metric-'+key+']').textContent=String(value);
  $('[data-direction]').textContent=result.direction==='same'?'Equal endpoints · no intervening edition':result.direction==='reverse'?'Reverse reading · same interval, newest first':'Forward reading · earlier to later';
  $('[data-interval]').textContent=version(state.from)+' → '+version(state.to)+' · '+result.editions.length+' traversed edition'+(result.editions.length===1?'':'s');
  $('[data-summary]').textContent=result.total===0?'No changes between equal endpoints.':result.visible.length===0?'No changes match this category in the selected interval.':'Showing '+result.visible.length+' of '+result.total+' changes in the selected interval.';
 }
 function update(next,message){state=next;render();status.textContent=message}
 for(const [i,key] of fields.entries())inputs[i].addEventListener('input',()=>update(edit(state,key,inputs[i].value),'Comparison selection updated.'));
 $('[data-swap]').addEventListener('click',()=>update(swap(state),'Endpoints swapped; filter retained.'));
 $('[data-reset]').addEventListener('click',()=>update(initial(),'Original comparison restored.'));
 render();bench.hidden=false;
}
