const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
const browser=await chromium.launch({channel:'chrome',args:['--enable-webgl','--ignore-gpu-blocklist']})
try{
const p=await browser.newPage({viewport:{width:1200,height:800}})
p.setDefaultTimeout(5000);const errors=[]
await p.route('http://127.0.0.1:8194/**',route=>{
 const path=new URL(route.request().url()).pathname
 return route.fulfill({path:'public'+path+(path.endsWith('/')?'index.html':'')})
})
p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
await p.goto('http://127.0.0.1:8194/circuit/')
await p.waitForFunction(()=>typeof sys!=='undefined'&&sys.frame>5,null,{timeout:4000})
await p.locator('canvas').screenshot({path:'circuit.png'})
console.log(await p.evaluate(()=>{input('test',16);for(let i=0;i<100;i++)tick();return [next,sys.cpu.read16(258),sys.cpu.read16(262)]}))
if(process.argv.includes('circuit'))return
await p.goto('http://127.0.0.1:8194/')
assert.equal(await p.locator('#grid a').count(),5)
await p.locator('nav button').nth(1).click()
assert.equal(await p.locator('#grid a').count(),4)
await p.locator('nav button').first().click()
const theme=name=>p.waitForFunction(name=>document.documentElement.dataset.theme===name,name)
await p.emulateMedia({colorScheme:'light'});await theme('light')
await p.emulateMedia({colorScheme:'dark'});await theme('dark')
await p.locator('#theme').click();await theme('light')
await p.reload();await theme('light')
await p.locator('#theme').click();await theme('dark')
await p.waitForFunction(()=>[...document.images].every(i=>i.naturalWidth>0))
await p.screenshot({path:'desktop.png'})
for(let id of ['flight','race','circuit','dungeon','dungeon-64k']){
 await p.locator('a[href="#'+id+'"]').first().click()
 console.log(id);const f=p.frameLocator('iframe')
 await f.locator('canvas').first().waitFor({timeout:4000})
 await f.locator('canvas').first().click()
 await p.keyboard.press('ArrowRight');await f.locator('canvas').first().evaluate(el=>el.ownerDocument.exitPointerLock())
 await p.locator('#back').click()
 await p.waitForSelector('iframe',{state:'detached'})
}
await p.setViewportSize({width:390,height:844})
await p.screenshot({path:'mobile.png',fullPage:true})
assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth))
assert.deepEqual(errors,[])
}finally{await browser.close()}
})()
