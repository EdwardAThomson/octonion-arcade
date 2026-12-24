const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome'})
try{
const p=await browser.newPage({viewport:{width:600,height:900}})
const errors=[]
p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
await p.goto(require('url').pathToFileURL(__dirname+'/public/race/index.html').href)
await p.waitForTimeout(250)
await p.screenshot({path:'start.png'})
await p.keyboard.press('Space')
await p.waitForTimeout(450)
const peak=()=>p.evaluate(()=>{let b=new Float32Array(masterMeter.fftSize);masterMeter.getFloatTimeDomainData(b);return Math.max(...b.map(Math.abs))})
await p.waitForFunction(()=>audio.state==='running'&&beat>=4)
let level=await peak()
console.log('audio peak',level)
assert(level>.001)
await p.keyboard.press('m')
await p.waitForTimeout(450)
assert(await peak()<.005)
await p.keyboard.press('m')
await p.keyboard.press('p')
for(let v of [5,11,19,25,29]){
 await p.evaluate(v=>{end='';flash=0;paused=true;t=v;dist=8*v+.075*v*v;running=true;last=performance.now();draw();hud()},v)
 await p.screenshot({path:'shot'+v+'.png'})
}
assert.deepEqual(await p.evaluate(()=>{
 end='reset';start()
 for(let i=0;i<1900&&!end;i++){let o=traffic.find(([z])=>z>dist-.65),s=o?Math.sign((o[1]>0?-.6:.6)-lane):0;t+=1/60;step(1/60,s)}
 let win=end;start();for(let i=0;i<600&&!end;i++){t+=1/60;step(1/60,0)}
 return [win,end]
}),['FINISH','IMPACT'])
const m=await browser.newPage({viewport:{width:375,height:700},hasTouch:true,isMobile:true})
m.on('pageerror',e=>errors.push(e.message))
await m.goto(p.url())
const input=await m.context().newCDPSession(m)
await input.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:290,y:410}]})
await m.waitForFunction(()=>lane>.15,null,{timeout:3000})
await input.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
await m.waitForFunction(()=>touch===0,null,{timeout:3000})
console.log('Finish, impact and touch passed')
assert.deepEqual(errors,[])
}finally{await browser.close()}
})()
