export const VERSIONS=Object.freeze([
{id:'one',version:'0.1',changes:[['feature','Create an empty proof card'],['feature','Choose a paper mark'],['improvement','Clarify the card title']]},
{id:'two',version:'0.2',changes:[['feature','Add numbered annotation marks'],['fix','Restore the visible index label'],['improvement','Increase caption spacing']]},
{id:'three',version:'0.3',changes:[['feature','Introduce a proof outline'],['feature','Compare two blank studies'],['fix','Keep a selected sample visible'],['improvement','Separate note and title'],['improvement','Simplify index wording']]},
{id:'four',version:'0.4',changes:[['feature','Add a review receipt'],['fix','Restore the clear state'],['fix','Keep the visible section number']]}
].map(v=>Object.freeze({...v,changes:Object.freeze(v.changes.map(Object.freeze))})));
export const CATEGORIES=Object.freeze(['feature','fix','improvement']);
const known=id=>VERSIONS.some(v=>v.id===id);
export function initial(){return {from:'one',to:'four',filter:'all'}}
export function edit(s,key,value){if((key==='from'||key==='to')&&known(value))return {...s,[key]:value};if(key==='filter'&&['all',...CATEGORIES].includes(value))return {...s,filter:value};return s}
export function swap(s){return {...s,from:s.to,to:s.from}}
export function compare(s){const from=VERSIONS.findIndex(v=>v.id===s.from),to=VERSIONS.findIndex(v=>v.id===s.to),direction=from<to?'forward':from>to?'reverse':'same';let traversed=VERSIONS.slice(Math.min(from,to)+1,Math.max(from,to)+1);if(direction==='reverse')traversed=[...traversed].reverse();
 const items=traversed.flatMap(v=>v.changes.map(([category,text],index)=>({id:v.id+'-'+index,version:v.version,edition:v.id,category,text}))),counts={feature:0,fix:0,improvement:0};for(const item of items)counts[item.category]++;const visible=items.filter(item=>s.filter==='all'||item.category===s.filter);
 return {direction,editions:traversed.map(v=>v.id),items,visible,counts,total:items.length};
}
