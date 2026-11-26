const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=path.join(__dirname,'../dist'), ctx={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(dir,'lessons.js'),'utf8'),ctx);
const lessons=ctx.window.lessons;
test('Lekcje mają unikalne tytuły, przykłady i rozstrzygalne ćwiczenia',()=>{
 assert.ok(lessons.length>=15);assert.equal(new Set(lessons.map(l=>l.title)).size,lessons.length);
 for(const l of lessons){for(const k of ['title','source','category','intro','rule','example'])assert.ok(l[k]?.trim(),k);
 assert.ok(l.minutes>0 && l.steps.length>=2 && l.tasks.length>=2);
 for(const t of l.tasks){assert.ok(t.q && t.why);assert.ok(Number.isInteger(t.answer)&&t.answer>=0&&t.answer<t.options.length);assert.equal(new Set(t.options).size,t.options.length)}}
});
test('Każdy zasób startowy jest lokalny i istnieje, JS ma poprawną składnię',()=>{
 const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
 for(const [,resource] of html.matchAll(/(?:src|href)="([^"#]+)"/g)){assert.ok(!resource.includes('://'));assert.ok(fs.existsSync(path.join(dir,resource)),resource);if(resource.endsWith('.js'))new vm.Script(fs.readFileSync(path.join(dir,resource),'utf8'))}
});
