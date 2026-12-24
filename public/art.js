(()=>{
const c=document.getElementById('art').getContext('2d')
function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),y,Math.round(w),h)}
let seed=7
function r(){return (seed=seed*16807%2147483647)/2147483647}
let g=c.createLinearGradient(0,0,0,110)
;['#261051','#852675','#f34e71','#ffa05a','#ffdd80'].forEach((v,i)=>g.addColorStop(i/4,v))
box(0,0,560,110,g)
for(let i=0;i<110;i++)box(r()*560,r()*50|0,1,1,'#ffc8da')
for(let y=-42;y<=42;y++){
 let w=Math.sqrt(1764-y*y)
 if(y<0||y%7>y/14)box(394-w,59+y,2*w,1,y<0?'#ffeb90':'#ffcf66')
}
for(let layer=0;layer<2;layer++)for(let x=0;x<560;){
 let h=8+Math.floor(r()*(16+Math.min(60,Math.abs(x-394)*.55))),w=6+Math.floor(r()*18),ink=layer?'#25183e':'#ac3860'
 box(x,108-h,w,h,ink)
 if(r()<.4){box(x+3,103-h,w-5,6,ink);box(x+4,94-h,1,10,ink);box(x+4,94-h,1,1,'#ffe6ad')}
 for(let j=2;j<w-1;j+=3)for(let k=4;k<h;k+=4)if(r()<.32)box(x+j,108-k,2,2,r()<.65?'#ff8763':'#ba4782')
 x+=w+1
}
for(let y=0;y<76;y++){
 box(0,108+y,560,1,'#201637')
 for(let d of [-1,1]){
  for(let i=0;i<8;i++)box(394+d*(y+3)*(3+i*.16),108+y,1+y*.06,1,i===1?'#ff865c':'#812456')
  if((300/(y+2))%2<1)box(394+d*(y+2)*1.42,108+y,1+y*.09,1,'#ffbd99')
 }
}
const dark='#100e24',pink='#ff3269',blue='#6de5ee'
function car(x,y,w,h,color){box(394+x,y,w,h,color)}
for(let i=0;i<13;i++)car(-31-i*1.5,106+i,62+i*3,1,i<2?'#ffda99':i<4?pink:'#372353')
for(let i=0;i<3;i++)car(-30-4*i,111+3*i,60+8*i,1,'#8350a1')
car(-54,121,108,39,dark)
for(let x of [-53,35])car(x,151,18,14,dark)
car(-58,119,116,24,'#cc215c')
car(-56,118,112,6,'#fe6770')
car(-60,116,120,3,dark)
car(-60,115,120,1,'#ffce83')
car(-59,125,118,14,dark)
for(let x of [-54,24]){
 car(x,127,30,10,pink)
 for(let j=0;j<3;j++)car(x+2+10*j,128,6,6,'#fff2ac')
 car(x,144,30,2,blue)
 car(x+9,154,11,3,'#624573')
}
car(-58,140,116,3,pink)
car(-13,144,26,8,'#ffcf98')
car(-10,146,20,4,'#613555')
car(-32,160,64,2,pink)
})()
