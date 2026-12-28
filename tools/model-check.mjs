import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {VERSIONS,CATEGORIES,initial,edit,swap,compare} from '../src/model.mjs';
const source=JSON.parse(readFileSync(new URL('../src/content.json',import.meta.url),'utf8')).studies;assert.deepEqual(VERSIONS,source.map(({id,version,changes})=>({id,version,changes})));
const ids=source.map(v=>v.id),filters=['all','feature','fix','improvement'];let cases=0,transitions=0;
for(const from of ids)for(const to of ids)for(const filter of filters){
 const s={from,to,filter},a=ids.indexOf(from),b=ids.indexOf(to),expected=[];
 if(a<b){for(let i=a+1;i<=b;i++)expected.push(source[i])}else if(a>b){for(let i=a;i>b;i--)expected.push(source[i])}
 const items=[];for(const ed of expected)for(const [i,[category,text]] of ed.changes.entries())items.push({id:ed.id+'-'+i,version:ed.version,edition:ed.id,category,text});
 const visible=items.filter(i=>filter==='all'||i.category===filter),counts=Object.fromEntries(CATEGORIES.map(c=>[c,items.filter(i=>i.category===c).length]));
 assert.deepEqual(compare(s),{direction:a<b?'forward':a>b?'reverse':'same',editions:expected.map(x=>x.id),items,visible,counts,total:items.length});
 assert.deepEqual(swap(s),{from:to,to:from,filter});assert.equal(compare(swap(s)).total,items.length);assert.deepEqual(compare(swap(s)).counts,counts);
 for(const id of ids)for(const key of ['from','to']){assert.deepEqual(edit(s,key,id),{...s,[key]:id});transitions++}for(const f of filters){assert.deepEqual(edit(s,'filter',f),{...s,filter:f});transitions++}cases++}
assert.deepEqual(initial(),{from:'one',to:'four',filter:'all'});assert.equal(compare(initial()).total,11);assert.deepEqual(compare(initial()).counts,{feature:4,fix:4,improvement:3});assert.equal(edit(initial(),'from','bad').from,'one');assert.equal(edit(initial(),'filter','bad').filter,'all');console.log('PASS '+cases+' exhaustive endpoint/filter oracle cases, '+transitions+' independent control transitions, exact source-data parity, swap/empty boundaries.');
