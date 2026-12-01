const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const element=()=>({setAttribute(){},focus(){},querySelectorAll(){return []},querySelector(){return null},innerHTML:'',textContent:''});
const memory=new Map();
const context=vm.createContext({document:{getElementById:element,addEventListener(){}},localStorage:{getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)},window:{scrollTo(){}},Intl,console,setTimeout,URL,Blob});
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1]+`
render=()=>{};jump=()=>{};operationFiled=()=>{};validation=m=>{throw new Error(m)};
globalThis.qa={initial,restore,scoutPlans,candidates,roles,authorityPlans,schedulePlans,sponsorPlans,reforms,payModel,recap,investorOutcome,commit,save,
load:s=>{state=s},state:()=>state,draft:d=>{state.draft=d},views:[scoutView,rosterView,authorityView,scheduleView,sponsorView,investorView],intro,finale};`,context);
const q=context.qa;
function advance(s,d){q.load(structuredClone(s));q.draft(structuredClone(d));q.commit();const out=structuredClone(q.state());assert.ok(q.restore(JSON.stringify(out)),'saved state resumes');assert.ok(out.cash>=0&&out.hours>=0);return out}
const starters=()=>{const s=structuredClone(q.initial());s.started=true;return s};
test('every legal operating path completes, round-trips and reaches all four responses',()=>{
 let paths=0;const endings=new Set();
 for(const scout of q.scoutPlans){const a=advance(starters(),{scout:scout.id});
 for(const callback of (a.available.length<6?[false,true]:[false]))for(const drill of [false,true]){
 const available=callback?q.candidates.map(c=>c.id):a.available;
 const lists=q.roles.map(role=>q.candidates.filter(c=>c.role===role&&available.includes(c.id)));
 for(const c of lists[0])for(const i of lists[1])for(const f of lists[2]){
 const b=advance(a,{callback,drill,roster:{Controller:c.id,Initiator:i.id,Flex:f.id}});
 for(const authority of q.authorityPlans){const g=advance(b,{authority:authority.id});
 for(const broadcast of q.schedulePlans){const ns=broadcast.id==='legacy'?[1]:broadcast.id==='rotate'?[2,3]:[0,1,2,3,4,5];
 for(const featured of ns){const d=advance(g,{broadcast:broadcast.id,featured});
 for(const sponsor of q.sponsorPlans){const e=advance(d,{sponsor:sponsor.id});
 for(let mask=0;mask<16;mask++){const selected=q.reforms.filter(r=>r.cost>0).filter((_,i)=>mask&(1<<i));if(selected.reduce((n,r)=>n+r.cost,0)>8000)continue;
 const z=advance(e,{reforms:selected.map(r=>r.id)});assert.equal(z.results.length,6);assert.equal(z.finished,true);assert.equal(z.cash,e.cash-8000-selected.reduce((n,r)=>n+r.cost,0));
 q.load(z);endings.add(q.investorOutcome().title);assert.match(q.recap(),/1\. Scouting:[\s\S]*6\. Investor plan:/);paths++;
 }}}}}}}}
 assert.equal(endings.size,4);console.log(JSON.stringify({completePaths:paths,endings:[...endings]}));
});
test('validation prevents incomplete roles, unchosen actions and overspending',()=>{
 q.load(starters());assert.throws(()=>q.commit(),/scouting/);
 const a=advance(starters(),{scout:'network'});q.load(a);q.draft({roster:{Controller:'nova',Initiator:'ace',Flex:'vex'}});assert.throws(()=>q.commit(),/confirmed player/);
 for(const [mission,draft,pattern] of [[3,{broadcast:'rotate',featured:0},/valid featured/],[5,{reforms:['pipeline','authority','audit','sponsor']},/cap/]]){const s=starters();s.mission=mission;q.load(s);q.draft(draft);assert.throws(()=>q.commit(),pattern)}
});
test('pay allocation preserves payroll and exposes the gap',()=>{for(let n=0;n<=5;n++){const p=q.payModel(n);assert.equal(p.cp+p.sp,4500);assert.equal(p.gap,Math.abs(5-2*n)*100)}});
test('the equivalent text route retains evidence, teaching and every decision option',()=>{
 const route=fs.readFileSync(path.join(__dirname,'text-route.txt'),'utf8').replace(/\s+/g,' ');
 for(const id of ['A1','A2','A3','B1','B2','C1','C2','D1','D2','D3','E1','E2','E3','F1'])assert.ok(route.includes(id),id);
 for(const option of [...q.scoutPlans,...q.authorityPlans,...q.schedulePlans,...q.sponsorPlans,...q.reforms.filter(r=>r.cost>0)])assert.ok(route.includes(option.name),option.name);
 assert.doesNotMatch(route,/fictional|https?:\/\/|drive\.google|docs\.google/i);
 assert.match(route,/250–300/);assert.match(route,/Canvas Text Entry/);
});
test('reading pointers contain exact verified headings and student source has no private URLs or collection',()=>{
 const headings=JSON.parse(fs.readFileSync(path.join(__dirname,'chapter-headings.json')));
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 const sources=[...script.matchAll(/\+teach\([\s\S]*?,'([^']+)'\)\+card/g)].map(m=>m[1]);
 assert.equal(sources.length,6);for(const source of sources)for(const h of source.split('; '))assert.ok(headings.includes(h),h);
 assert.doesNotMatch(html,/fictional|drive\.google|docs\.google|sandbox:|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|id="reflection"|state\.reflection/i);
});
test('corrupt progress is rejected and unknown personal fields are excluded',()=>{
 const valid=advance(starters(),{scout:'open'});assert.equal(q.restore(JSON.stringify({...valid,available:['missing']})),null);assert.equal(q.restore(JSON.stringify({...valid,mission:2})),null);
 const clean=q.restore(JSON.stringify({...valid,email:'test@example.invalid',reflection:'PRIVATE',draft:{reflection:'PRIVATE',name:'PRIVATE',scout:'open'}}));
 assert.doesNotMatch(JSON.stringify(clean),/PRIVATE|email|reflection/);assert.throws(()=>q.restore('{broken'));
});
test('Supabase diagnostic rejects every write without reading a request body',async()=>{
 const {createHandler}=await import('./backend/handler.mjs');const handle=createHandler();
 const response=handle(new Request('https://example.invalid/functions/v1/vice-bay-preview/health'));assert.equal(response.status,200);assert.equal((await response.json()).collectsStudentData,false);
 for(const method of ['POST','PUT','PATCH','DELETE','OPTIONS']){const r=handle(new Request('https://example.invalid/functions/v1/vice-bay-preview/progress',{method}));assert.equal(r.status,405)}
 assert.equal(handle(new Request('https://example.invalid/other')).status,404);
 assert.equal(await handle(new Request('https://example.invalid/health',{method:'HEAD'})).text(),'');
});
module.exports={q,starters,advance,html};
