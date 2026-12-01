const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const root=__dirname,output=path.resolve(process.env.QA_OUTPUT||'vice-bay-qa-results');fs.mkdirSync(output,{recursive:true});
const server=http.createServer((req,res)=>{const f=req.url.split('?')[0]==='/text-route.txt'?'text-route.txt':'index.html';res.writeHead(200,{'Content-Type':f.endsWith('.html')?'text/html; charset=utf-8':'text/plain; charset=utf-8'});res.end(fs.readFileSync(path.join(root,f)))});
const key='spm370-vicebay-pressure-v5';
const paths=[
 {name:'conditional',scout:'network',drill:false,authority:'status',broadcast:'legacy',sponsor:'accept',reforms:[],ending:'Conditional term sheet'},
 {name:'expansion',scout:'open',drill:true,authority:'pilot',broadcast:'rotate',sponsor:'negotiate',reforms:['authority','audit'],ending:'Expansion term sheet'},
 {name:'bridge',scout:'open',drill:true,authority:'restructure',broadcast:'test',sponsor:'decline',reforms:['audit'],ending:'Bridge capital discussion'},
 {name:'pause',scout:'open',drill:false,authority:'restructure',broadcast:'test',sponsor:'decline',reforms:[],ending:'Pause and regroup'}
];
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}`;
 const browser=await chromium.launch({headless:true,...(process.env.QA_CHANNEL?{channel:process.env.QA_CHANNEL}:{})});const evidence=[];let completedSave;
 try{
 for(const width of [1280,390,320])for(const strategy of paths){
  const context=await browser.newContext({viewport:{width,height:900},permissions:['clipboard-read','clipboard-write']});const page=await context.newPage();const errors=[],remote=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))remote.push(r.url())});
  const check=async label=>{const body=await page.locator('body').innerText();assert.doesNotMatch(body,/fictional|drive\.google|docs\.google|Reading anchor|simulated outcomes/i);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width} overflow at ${label}`)};
  await page.goto(base);await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').innerText(),'Skip to game');await page.keyboard.press('Enter');await check('intro');
  assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'false');
  assert.equal(await page.evaluate(()=>soundState.ctx),null);
  if(strategy.name==='conditional'){
   await page.locator('#sound').click();assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'true');
   await page.locator('#sound').press('Space');assert.equal(await page.locator('#sound').getAttribute('aria-pressed'),'false');assert.deepEqual(await page.evaluate(()=>({timer:!!soundState.timer,state:soundState.ctx.state})),{timer:false,state:'suspended'});
   const peak=await page.evaluate(async()=>{const old={ctx:soundState.ctx,bus:soundState.bus,enabled:soundState.enabled};try{soundState.ctx=new OfflineAudioContext(1,88200,44100);soundState.bus=soundState.ctx.createGain();soundState.bus.gain.value=.24;soundState.bus.connect(soundState.ctx.destination);soundState.enabled=true;for(let i=0;i<7;i++)cityBeat(i,.05+i*60/soundState.bpm/4);const b=await soundState.ctx.startRendering();return b.getChannelData(0).reduce((m,v)=>Math.max(m,Math.abs(v)),0)}finally{Object.assign(soundState,old)}});assert.ok(peak>.001,'soundtrack synthesis produces a nonzero audio signal');
  }
  if(strategy.name==='conditional')await page.screenshot({path:path.join(output,`intro-${width}.png`),fullPage:true});
  await page.locator('#start').focus();await page.keyboard.press('Enter');
  await page.locator('input[value="'+strategy.scout+'"]').focus();await page.keyboard.press('Space');await page.locator('#commit').click();await check('roster');assert.match(await page.locator('#moment').innerText(),/Scouting filed/i);
  await page.locator('#commit').click();assert.match(await page.locator('#validation').innerText(),/Select one confirmed/);assert.equal(await page.locator(':focus').getAttribute('id'),'validation');
  if(strategy.drill)await page.locator('#drill').check();
  for(const [role,id] of [['Controller','ryder'],['Initiator','ace'],['Flex','vex']])await page.locator('#role-'+role).selectOption(id);
  const before=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);await page.reload();assert.equal(await page.locator('#role-Controller').inputValue(),'ryder');assert.equal(await page.locator('#drill').isChecked(),strategy.drill);
  assert.deepEqual(await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key),before);
  await page.locator('#commit').focus();await page.keyboard.press('Enter');await check('authority');
  await page.locator(`input[value="${strategy.authority}"]`).focus();await page.keyboard.press('Space');await page.locator('#commit').focus();await page.keyboard.press('Enter');await check('broadcast');
  await page.locator(`input[value="${strategy.broadcast}"]`).check();if(strategy.broadcast!=='legacy'){await page.locator('#featured').focus();await page.keyboard.press('Home');await page.keyboard.press('ArrowRight')}
  if(strategy.name==='expansion')await page.screenshot({path:path.join(output,`broadcast-${width}.png`),fullPage:true});
  await page.locator('#commit').click();await check('sponsor');await page.locator(`input[value="${strategy.sponsor}"]`).check();await page.locator('#commit').click();await check('investor');
  for(const r of strategy.reforms)await page.locator(`input[value="${r}"]`).check();await page.locator('#commit').click();await check('final');
  assert.equal(await page.locator('.ending h2').innerText(),strategy.ending);assert.equal(await page.locator('#reflection').count(),0);assert.match(await page.locator('#moment').innerText(),/Campaign filed/i);await page.locator('#celebrate').click();assert.equal(await page.locator('#confetti i').count(),24);
  await page.locator('#copy').click();const copied=await page.evaluate(()=>navigator.clipboard.readText());assert.match(copied,/6\. Investor plan:/);assert.match(copied,/Write your own reflection in Canvas/);assert.doesNotMatch(copied,/https?:\/\/|fictional/i);
  const downloadEvent=page.waitForEvent('download');await page.locator('#download').click();const download=await downloadEvent;assert.equal(fs.readFileSync(await download.path(),'utf8'),copied);
  await page.evaluate(()=>{navigator.clipboard.writeText=()=>Promise.reject(new Error('Blocked'))});await page.locator('#copy').click();assert.match(await page.locator('#copy-status').innerText(),/Copied using browser fallback/);
  await page.evaluate(()=>{document.execCommand=()=>false});await page.locator('#copy').click();assert.match(await page.locator('#copy-status').innerText(),/Clipboard unavailable/);assert.equal(await page.locator('#preview-details').getAttribute('open'),'');assert.equal(await page.locator('#submission').inputValue(),copied);assert.ok(await page.locator('#submission').evaluate(e=>e.selectionEnd===e.value.length));
  const saved=await page.evaluate(k=>localStorage.getItem(k),key);completedSave=saved;assert.doesNotMatch(saved,/reflection|email|student|name|PRIVATE/i);await page.reload();assert.equal(await page.locator('.ending h2').innerText(),strategy.ending);
  assert.deepEqual(errors,[]);assert.deepEqual(remote,[]);evidence.push({width,path:strategy.name,ending:strategy.ending,clipboard:'native and blocked fallback passed',resume:true,noRemoteRequests:true});await context.close();
 }
 const reduced=await browser.newContext({reducedMotion:'reduce'});await reduced.addInitScript(({k,v})=>{localStorage.setItem(k,v);window.AudioContext=undefined;window.webkitAudioContext=undefined},{k:key,v:completedSave});const rp=await reduced.newPage();await rp.goto(base);await rp.locator('#celebrate').click();assert.equal(await rp.locator('#confetti i').count(),0);assert.equal(await rp.locator('#confetti').evaluate(e=>getComputedStyle(e).display),'none');await rp.locator('#sound').click();assert.equal(await rp.locator('#sound').isDisabled(),true);assert.equal(await rp.locator('#sound-label').innerText(),'Sound unavailable');await reduced.close();
 // Callback removal invalidates selected players; invalid storage and denied saves remain playable.
 const ctx=await browser.newContext();const p=await ctx.newPage();await p.goto(base);await p.locator('#start').click();await p.locator('input[value="network"]').check();await p.locator('#commit').click();await p.locator('#view-drill').click();assert.match(await p.locator('#candidate-table').innerText(),/Not assessed/);await p.locator('#view-scrims').click();assert.match(await p.locator('#candidate-table').innerText(),/Recorded scrims/);await p.locator('#callback').check();await p.locator('#drill').check();assert.doesNotMatch(await p.locator('#candidate-table').innerText(),/Not assessed/);await p.locator('#role-Controller').selectOption('nova');await p.locator('#callback').uncheck();assert.equal(await p.locator('#role-Controller').inputValue(),'');assert.match(await p.locator('#candidate-table').innerText(),/Not assessed/);
 await p.evaluate(k=>localStorage.setItem(k,'{"version":5,"mission":99}'),key);await p.reload();assert.match(await p.locator('#save-status').innerText(),/could not be read/);
 await p.evaluate(()=>{localStorage.setItem('other-game','KEEP');localStorage.setItem('spm370-vicebay-pressure-v4','KEEP ORIGINAL')});p.on('dialog',d=>d.accept());await p.locator('#reset').click();assert.deepEqual(await p.evaluate(()=>[localStorage.getItem('other-game'),localStorage.getItem('spm370-vicebay-pressure-v4')]),['KEEP','KEEP ORIGINAL']);await ctx.close();
 const blocked=await browser.newContext();await blocked.addInitScript(()=>{Storage.prototype.getItem=()=>{throw new Error('blocked')};Storage.prototype.setItem=()=>{throw new Error('blocked')}});const bp=await blocked.newPage();await bp.goto(base);assert.match(await bp.locator('#save-status').innerText(),/unavailable/);await bp.locator('#start').click();await bp.locator('input[value="network"]').check();await bp.locator('#commit').click();assert.match(await bp.locator('h2').first().innerText(),/Invitation/);await blocked.close();
 fs.writeFileSync(path.join(output,'results.json'),JSON.stringify({journeys:evidence,callbackRemoval:true,corruptSave:true,blockedStorage:true,optionalSound:true,offlineAudioSignal:true,keyboardMute:true,reducedMotion:true,unavailableAudio:true},null,2));console.log(JSON.stringify({passed:true,journeys:evidence.length,widths:[1280,390,320],endings:4,callbackRemoval:true,corruptSave:true,blockedStorage:true,optionalSound:true,offlineAudioSignal:true,keyboardMute:true,reducedMotion:true,unavailableAudio:true}));
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
