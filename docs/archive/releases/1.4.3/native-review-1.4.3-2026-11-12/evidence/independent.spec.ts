import {test,expect} from '@playwright/test';
import fs from 'node:fs';
const android='Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36';
const tasks=Array.from({length:13},(_,i)=>({id:'ind-'+i,name:i===0?'学习日语并整理今天的新单词':'Activity '+i,description:'Continue from page 12',requirements:{}}));
const fixture=(language='zh-CN',theme='light')=>({version:2,goals:[],tasks,completed:tasks.flatMap((t,i)=>Array.from({length:i?1:9},(_,j)=>({recordId:`r${i}-${j}`,completionId:`r${i}-${j}`,taskId:t.id,taskName:t.name,completedAt:new Date().toISOString(),startedAt:Date.now()-600000,endedAt:Date.now(),actualDurationMs:600000,plannedDuration:10,pausedDurationMs:0,extensionDurationMs:0}))),preferences:{language,time:10,conditions:{},reminders:{sound:false,vibration:false}},theme});
for(const language of ['zh-CN','en','ja'])for(const theme of ['light','dark'])for(const [width,height]of [[360,752],[320,592],[800,360]]){
test(`matrix ${language} ${theme} ${width}x${height}`,async({browser},info)=>{
 const context=await browser.newContext({viewport:{width,height},userAgent:android,isMobile:true,hasTouch:true});const page=await context.newPage();const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(data=>{localStorage.setItem('whatToDoData',JSON.stringify(data));(window as any).keyboardDismissed=0;(window as any).nativeApp={supportsVibration:true,syncReminder(){},reminderStatus(){return 'ready'},dismissKeyboard(){(window as any).keyboardDismissed++}}},fixture(language,theme));
 await page.goto('/');await expect(page.locator('html')).toHaveAttribute('data-app-ready','true');await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.screenshot({path:info.outputPath('home.png')});
 for(const id of ['timePicker','conditionsPicker']){await page.locator('#'+id+'>summary').click();expect(await page.evaluate(()=>(window as any).nativeNavigateBack())).toBe(true);await expect(page.locator('#'+id)).not.toHaveAttribute('open');}
 await page.locator('[data-page=tasks]').click();const ids:string[]=[];
 do{const visible=await page.locator('#taskList .task-strip').evaluateAll(rows=>rows.map(r=>({id:(r as HTMLElement).dataset.taskId!,bottom:r.getBoundingClientRect().bottom})));const pager=(await page.locator('#tasks .book-pager').boundingBox())!;expect(visible.every(r=>r.bottom<=pager.y+1)).toBe(true);ids.push(...visible.map(r=>r.id));if(await page.locator('#tasks-next').isDisabled())break;await page.locator('#tasks-next').click();}while(ids.length<30);
 expect(ids).toEqual(tasks.map(t=>t.id));
 await page.locator('.task-pin').last().click();await expect(page.locator('#taskList .task-strip').first()).toHaveAttribute('data-task-id','ind-12');
 await page.locator('.task-edit').first().click();await page.locator('#name').fill('Saved independent edit');await page.locator('#saveActivity').click();await expect(page.locator('.task-title').first()).toHaveText('Saved independent edit');
 await page.locator('#tasks-next').click();const anchor=await page.locator('#taskList .task-strip').first().getAttribute('data-task-id');const count=await page.locator('#tasks .book-pager').innerText();
 await page.locator('.small-action').click();await page.locator('#name').fill('Unsaved IME draft');await page.setViewportSize({width,height:Math.min(height,320)});await expect(page.locator('#cancelActivity')).toBeInViewport();await page.screenshot({path:info.outputPath('editor.png')});
 expect(await page.evaluate(()=>(window as any).nativeNavigateBack())).toBe(true);await expect(page.locator('#modal')).toBeHidden();expect(await page.evaluate(()=>(window as any).keyboardDismissed)).toBeGreaterThan(0);expect(await page.locator('#name').evaluate(el=>el===document.activeElement)).toBe(false);
 for(const h of [height-80,height-40,height])await page.setViewportSize({width,height:Math.max(320,h)});
 await expect(page.locator(`.task-strip[data-task-id="${anchor}"]`)).toBeVisible();expect(await page.locator('#tasks .book-pager').innerText()).toBe(count);await page.screenshot({path:info.outputPath('tasks.png')});
 await page.locator('[data-page=today]').click();await page.locator('#directory-next').click();const group=await page.locator('.calendar-group').first().getAttribute('data-group-id');await page.locator(`[data-group-id="${group}"]`).click();
 const bounds=()=>page.locator('.record-row').evaluateAll(rows=>rows.map(r=>{const x=r.getBoundingClientRect();return [x.x,x.y,x.width,x.height]}));const before=await bounds();await page.locator('.record-toggle').first().click();expect(await bounds()).toEqual(before);await expect(page.locator('#calendarBack')).toBeInViewport();await expect(page.locator('#records-next')).toBeInViewport();await page.screenshot({path:info.outputPath('calendar-detail.png')});
 expect(await page.evaluate(()=>(window as any).nativeNavigateBack())).toBe(true);await expect(page.locator(`[data-group-id="${group}"]`)).toBeFocused();
 await page.locator('[data-page=settings]').click();await expect(page.locator('#reminderSound')).toHaveCount(0);await expect(page.locator('#reminderVibrationRow')).toBeVisible();expect(errors).toEqual([]);await context.close();
});}
test('production timer hidden/resume, timely one chord and no replay',async({page})=>{
 await page.clock.install({time:new Date('2026-11-12T12:00:00Z')});
 await page.addInitScript(data=>{localStorage.setItem('whatToDoData',JSON.stringify(data));(window as any).notes=0;(window as any).reminders=[];(window as any).nativeApp={syncReminder(p:any){(window as any).reminders.push(p)},reminderStatus(){return 'ready'}};(window as any).AudioContext=class{state='running';currentTime=0;destination={};createGain(){return{gain:{setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},disconnect(){}}}createOscillator(){return{frequency:{},connect(){},start(){(window as any).notes++},stop(){}}}}},fixture());
 await page.goto('/');await page.locator('#start').click();const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('activeTimer')!));const first=await state();expect(await page.evaluate(()=>(window as any).reminders.at(-1).sound)).toBe(true);
 await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'))});await page.clock.fastForward(60000);await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:false});document.dispatchEvent(new Event('visibilitychange'))});
 expect((await state()).paused).toBe(false);expect((await state()).completionId).toBe(first.completionId);await page.clock.fastForward(540000);await expect(page.locator('#timerStatus')).toHaveText('时间到了');expect(await page.evaluate(()=>(window as any).notes)).toBe(3);expect((await state()).elapsed).toBe(600000);
 await page.clock.fastForward(86400000);await page.evaluate(()=>(window as any).nativeTimerLifecycle('notification'));expect((await state()).elapsed).toBe(600000);expect(await page.evaluate(()=>(window as any).notes)).toBe(3);
});
test('exact Android cold notification script waits for ready and returns current round',async({page})=>{
 const java=fs.readFileSync('apps/android/src/io/github/taouyh/nowwhat/MainActivity.java','utf8');const script=java.match(/private void openTimer\(\).*?evaluateJavascript\("(.*?)",null\)/)![1];
 await page.addInitScript(data=>{localStorage.setItem('whatToDoData',JSON.stringify(data));const now=Date.now();localStorage.setItem('activeTimer',JSON.stringify({timerVersion:2,reminderVersion:1,completionId:'cold-current',taskId:data.tasks[0].id,task:data.tasks[0],taskName:data.tasks[0].name,startedAt:now-600000,lastStarted:now,elapsed:600000,durationMs:600000,plannedDurationMs:600000,extensionDurationMs:0,paused:false,finished:true,soundPlayed:false,timeUpAt:now,checkpointAt:now}))},fixture());
 let release!:()=>void;const gate=new Promise<void>(r=>release=r);const bundleRequest=/\/app\.js(?:\?|$)/;
 await page.route(bundleRequest,async route=>{await gate;await route.continue()});
 const requested=page.waitForRequest(bundleRequest);
 const navigation=page.goto('/#tasks');await requested;await page.evaluate(script);release();await navigation;await expect(page.locator('html')).toHaveAttribute('data-app-ready','true');await expect(page.locator('#timerStatus')).toHaveText('时间到了');await expect(page).toHaveURL(/#home$/);expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('activeTimer')!).completionId)).toBe('cold-current');
});
test('mobile pointer drag persists and keeps edit/start separate',async({browser})=>{
 const context=await browser.newContext({viewport:{width:360,height:752},userAgent:android,isMobile:true,hasTouch:true});const page=await context.newPage();await page.addInitScript(data=>{if(!localStorage.getItem('whatToDoData'))localStorage.setItem('whatToDoData',JSON.stringify(data))},fixture());await page.goto('/#tasks');
 await page.locator('[data-task-id="ind-0"] .task-pin').click();
 const handle=(await page.locator('[data-task-id="ind-1"] .task-drag-handle').boundingBox())!;const target=(await page.locator('[data-task-id="ind-3"]').boundingBox())!;
 const cdp=await context.newCDPSession(page);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:handle.x+handle.width/2,y:handle.y+handle.height/2}]});
 for(let i=1;i<=12;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:handle.x+handle.width/2+12*i/12,y:handle.y+handle.height/2+(target.y+target.height*.8-handle.y-handle.height/2)*i/12}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await expect.poll(()=>page.locator('#taskList .task-strip').evaluateAll(rows=>rows.slice(0,4).map(r=>(r as HTMLElement).dataset.taskId))).toEqual(['ind-0','ind-2','ind-3','ind-1']);await expect(page.locator('#modal')).toBeHidden();await expect(page.locator('#timer')).toBeHidden();await page.reload();await expect(page.locator('[data-task-id="ind-1"]')).toBeVisible();expect(await page.locator('#taskList .task-strip').evaluateAll(rows=>rows.slice(0,4).map(r=>(r as HTMLElement).dataset.taskId))).toEqual(['ind-0','ind-2','ind-3','ind-1']);await context.close();
});
test('calendar return focus survives pending editor viewport release',async({browser},info)=>{
 const context=await browser.newContext({viewport:{width:320,height:592},userAgent:android,isMobile:true,hasTouch:true});const page=await context.newPage();await page.addInitScript(data=>localStorage.setItem('whatToDoData',JSON.stringify(data)),fixture());await page.goto('/#tasks');await expect(page.locator('html')).toHaveAttribute('data-app-ready','true');await page.clock.install();await page.clock.pauseAt(new Date(Date.now()+1000));
 await page.locator('.small-action').click();await page.locator('#name').fill('temporary draft');await page.setViewportSize({width:320,height:320});await page.evaluate(()=>(window as any).nativeNavigateBack());await page.setViewportSize({width:320,height:592});
 const result=await page.evaluate(()=>{document.querySelector<HTMLButtonElement>('[data-page=today]')!.click();document.querySelector<HTMLButtonElement>('.calendar-group')!.click();(window as any).nativeNavigateBack();return{focused:(document.activeElement as HTMLElement).dataset.groupId,hash:location.hash}});expect(result.focused).toBeTruthy();
 await page.clock.runFor(250);await page.screenshot({path:info.outputPath('focus-after-release.png')});await info.attach('focus.json',{body:JSON.stringify({before:result,after:await page.evaluate(()=>({tag:document.activeElement?.tagName,group:(document.activeElement as HTMLElement).dataset.groupId,hash:location.hash,groups:[...document.querySelectorAll<HTMLElement>('.calendar-group')].map(e=>e.dataset.groupId)}))}),contentType:'application/json'});
 await expect(page.locator(`[data-group-id="${result.focused}"]`)).toBeFocused();await context.close();
});
test('design geometry and local static assets',async({browser},info)=>{
 const geometries:any[]=[];
 for(const [width,height,long]of [[360,752,false],[320,592,false],[360,752,true]] as const){
  const context=await browser.newContext({viewport:{width,height},userAgent:android,isMobile:true,hasTouch:true});const page=await context.newPage();const data=fixture();data.completed=[];data.tasks=[{...tasks[0],name:long?'学习日语并整理今天的新单词':'读书',...(long?{nextStep:'从第三章继续，读完后记一句感想。'}:{})}];data.tasks.push({...data.tasks[0],id:'second'});await page.addInitScript(data=>localStorage.setItem('whatToDoData',JSON.stringify(data)),data);await page.goto('/');await expect(page.locator('html')).toHaveAttribute('data-app-ready','true');
  const bounds=await page.evaluate(()=>Object.fromEntries(['.home-controls','#recommendedTaskName','#start','#random','.recommendation-step'].map(s=>{const el=document.querySelector<HTMLElement>(s);const r=el?.getBoundingClientRect();return[s,r?{x:r.x,y:r.y,w:r.width,h:r.height}:null]})));geometries.push({width,height,long,bounds});expect(bounds['#start']!.w).toBe(240);expect(bounds['#start']!.h).toBe(56);expect(bounds['#random']!.y-bounds['#start']!.y-bounds['#start']!.h).toBe(20);
  if(long){await expect(page.locator('.recommendation-step')).toHaveText('从第三章继续，读完后记一句感想。');expect(bounds['#recommendedTaskName']!.y+bounds['#recommendedTaskName']!.h).toBeLessThan(bounds['.recommendation-step']!.y);}
  const assets=await page.evaluate(()=>[...document.querySelectorAll<HTMLImageElement>('img')].filter(i=>i.getBoundingClientRect().width>0&&i.getBoundingClientRect().height>0).map(i=>({src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0,width:i.getBoundingClientRect().width,height:i.getBoundingClientRect().height})));expect(assets.every(a=>a.loaded)).toBe(true);geometries.at(-1).visibleAssets=assets;
  await page.screenshot({path:info.outputPath(`home-${width}-${long}.png`)});await context.close();
 }
 fs.writeFileSync(info.outputPath('geometry.json'),JSON.stringify(geometries,null,2));
});
