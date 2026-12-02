const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const vm=require('node:vm');
const {boot,fixture}=require('./helpers/app-harness.cjs');

test('browser language negotiation supports regional tags, priority and English fallback',()=>{
  for(const [languages,expected] of [[['ja-JP'],'ja'],[['en-GB'],'en'],[['zh-TW'],'zh-CN'],[['fr-FR','ja'],'ja'],[['de-DE'],'en']]){
    const a=boot({}, {}, {languages});assert.equal(a.error,undefined);assert.equal(a.run('language'),expected);
    assert.equal(a.json('d.preferences.language'),expected);
  }
});
test('installable apps start in English on Chinese and Japanese systems and retain saved choices',()=>{
  for(const languages of [['zh-CN'],['ja-JP']]){
    const options={languages,nativeApp:{defaultLanguage:'en'}};
    const a=boot({}, {},options);assert.equal(a.error,undefined);
    assert.equal(a.run('language'),'en');assert.equal(a.json('d.preferences.language'),'en');
    const legacy=boot({whatToDoData:JSON.stringify(fixture())},{},options);
    assert.equal(legacy.run('language'),'en');assert.equal(legacy.writes.length,0);
    a.run("setLanguage('ja')");
    const b=boot(Object.fromEntries(a.values),{},options);
    assert.equal(b.run('language'),'ja');assert.equal(b.writes.length,0);
    const saved=fixture();saved.preferences.language='zh-CN';
    assert.equal(boot({whatToDoData:JSON.stringify(saved)},{},options).run('language'),'zh-CN');
  }
});
test('the Android adapter supplies the installed-app default before language initialization',()=>{
  const context={MutationObserver:class{observe(){}},document:{documentElement:{}},addEventListener(){}};
  context.window=context;vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../apps/android/native-android.js'),'utf8'),context);
  assert.equal(context.nativeApp.defaultLanguage,'en');
  assert.equal(context.nativeApp.productName,'Now What');
  const a=boot({}, {},{languages:['ja-JP'],nativeApp:context.nativeApp});
  assert.equal(a.error,undefined);assert.equal(a.run('language'),'en');
});
test('installed product names stay English when interface languages change',()=>{
  const a=boot({}, {},{nativeApp:{defaultLanguage:'en',productName:'Now What'}});
  for(const locale of ['zh-CN','en','ja']){
    a.run(`setLanguage('${locale}')`);
    assert.equal(a.document.title,'Now What');
    assert.equal(a.run("tr('现在做什么')"),'Now What');
    assert.ok(a.run("tr('现在做什么，返回开始')").startsWith('Now What'));
    assert.equal(a.run("tr('设置')"),{'zh-CN':'设置',en:'Settings',ja:'設定'}[locale]);
  }
  const web=boot({}, {},{languages:['ja-JP']});
  assert.equal(web.document.title,'今、何する？');
});
test('manual language choice persists without modifying user content or unknown fields',()=>{
  const data=fixture(),a=boot({whatToDoData:JSON.stringify(data)},{},{languages:['ja-JP']});
  assert.equal(a.error,undefined);assert.equal(a.run('language'),'ja');assert.equal(a.writes.length,0);
  const records=a.json('d.completed');
  a.run("setLanguage('en')");
  const saved=JSON.parse(a.values.get('whatToDoData'));
  assert.equal(saved.preferences.language,'en');assert.deepEqual(saved.tasks,data.tasks);assert.deepEqual(saved.completed,records);assert.deepEqual(saved.customData,data.customData);
  assert.equal(a.run("tr('设置')"),'Settings');
  const b=boot({whatToDoData:JSON.stringify(saved)},{},{languages:['zh-CN']});assert.equal(b.run('language'),'en');assert.equal(b.writes.length,0);
  b.run("setLanguage('zh-CN')");assert.equal(b.run("tr('设置')"),'设置');
});
test('failed language writes restore the previous language and leave timer and data intact',()=>{
  const a=boot({whatToDoData:JSON.stringify(fixture())});a.run('run(d.tasks[0]);pauseTimer()');
  const main=a.values.get('whatToDoData'),timer=a.values.get('activeTimer');
  a.faults.write=true;a.run("setLanguage('ja')");
  assert.equal(a.run('language'),'zh-CN');assert.equal(a.values.get('whatToDoData'),main);assert.equal(a.values.get('activeTimer'),timer);
  a.faults.write=false;a.run("setLanguage('ja')");assert.equal(a.run('language'),'ja');assert.equal(a.values.get('activeTimer'),timer);
});
test('language survives backup restoration and malformed preferences cannot replace data',()=>{
  const a=boot({whatToDoData:JSON.stringify(fixture())});const restored=fixture();restored.preferences.language='ja';a.import(restored);a.confirm();
  assert.equal(a.run('language'),'ja');assert.equal(a.json('d.preferences.language'),'ja');
  const raw=a.values.get('whatToDoData');restored.preferences.language='fr';a.import(restored);assert.equal(a.values.get('whatToDoData'),raw);
});
test('time, sentences and hostile interpolations are formatted without translating user strings',()=>{
  const a=boot({whatToDoData:JSON.stringify(fixture())});a.run("setLanguage('en')");
  assert.equal(a.run('formatDuration(65000)'),'1 min 5 sec');
  assert.equal(a.run("tr('做了 {count} 次，共 {duration}',{count:3,duration:formatDuration(180000)})"),'3 sessions · 3 min total');
  assert.equal(a.run("tr('开始：{name}',{name:'<img onerror=1> {n} 设置'})"),'Start: <img onerror=1> {n} 设置');
  a.run("setLanguage('ja')");assert.equal(a.run('formatDuration(65000)'),'1分5秒');
});
test('every explicit static and dynamic UI key has complete English and Japanese translations',()=>{
  const a=boot();const messages=a.json('MESSAGES');
  const html=fs.readFileSync(path.join(__dirname,'../apps/web/index.html'),'utf8');
  const app=fs.readFileSync(path.join(__dirname,'../apps/web/app.js'),'utf8');
  const keys=[...html.matchAll(/data-i18n(?:-(?:placeholder|aria-label|title))?="([^"]+)"/g)].map(m=>m[1]);
  keys.push(...[...app.matchAll(/tr\('([^']+)'/g)].map(m=>m[1]));
  for(const file of ['apps/web/src/ui/book.ts','apps/web/src/ui/pages.ts']){
    const source=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
    keys.push(...[...source.matchAll(/tr\('([^']+)'/g)].map(m=>m[1]));
    keys.push(...[...source.matchAll(/translated\('[^']+', '([^']+)'/g)].map(m=>m[1]));
  }
  for(const key of keys){assert.ok(messages[key]?.en,key+' en');assert.ok(messages[key]?.ja,key+' ja');}
  for(const [key,values] of Object.entries(messages))for(const locale of ['en','ja']){
    assert.deepEqual([...key.matchAll(/\{\w+\}/g)].map(m=>m[0]).sort(),[...values[locale].matchAll(/\{\w+\}/g)].map(m=>m[0]).sort(),key+' placeholders in '+locale);
  }
});
