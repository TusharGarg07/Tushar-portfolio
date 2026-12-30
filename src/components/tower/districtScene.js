export const stops=['VERITAS','ZenKensa','DataFlowX','FinKizuna ERP']
export const duration=6950
export const levels=[0,39,78,117,160]
export const towerPosition=[55,-55]
export function pickFloor(hits, x, y){
 for(const {points,floor} of [...hits].reverse()){
  let inside=false
  for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i], [c,d]=points[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside}
  if(inside)return floor
 }
 return -1
}
export const catalog=[
 [-172,-153,37,39,59],[-127,-156,37,47,90],[-54,-153,54,42,63],[53,-153,47,46,68],[144,-151,53,45,96],
 [-174,-52,44,50,67],[-127,-51,28,42,42],[-56,-52,48,42,75],[55,-55,57,51,159,'tower'],[145,-51,49,45,62],
 [-169,53,47,48,70],[-59,52,42,37,49],[54,51,49,41,40],[143,52,43,43,64],
 [-159,147,58,47,41],[-51,146,55,43,52],[52,146,47,42,35],[145,144,48,45,58],
]
const roads=[-110,0,110], min=-206, max=206
export function tourAt(t){
 if(t==null)return {x:-189,z:5,y:4,floor:-1}
 if(t<800){const f=Math.max(0,t/800);return {x:-189+244*f,z:5,y:4,floor:-1}}
 if(t<1100){const f=(t-800)/300;return {x:55,z:5-60*f,y:4+17*f,floor:-1}}
 const y=[21,55,94,151], times=[1100,3050,5000,6950]
 for(let i=0;i<3;i++){
   if(t<times[i+1]){const f=Math.max(0,Math.min(1,(t-times[i]-1500)/450));return {x:55,z:-55,y:y[i]+(y[i+1]-y[i])*f,floor:i}}
 }
 return {x:55,z:-55,y:y[3],floor:3}
}
export function loopCar(points, elapsed, period, phase=0){
  const segments=points.map(([x,z],i)=>{const [nx,nz]=points[(i+1)%points.length];return {x,z,dx:nx-x,dz:nz-z,length:Math.hypot(nx-x,nz-z)}})
  const total=segments.reduce((sum,s)=>sum+s.length,0)
  let dist=(((elapsed/period+phase)%1+1)%1)*total
  for(const s of segments){
    if(dist<=s.length){const f=dist/s.length, xAxis=!!s.dx;return [s.x+s.dx*f,s.z+s.dz*f,xAxis?20:8,xAxis?8:20,6,'car',Math.sign(s.dx||s.dz)]}
    dist-=s.length
  }
  return null
}
const circuitA=[[-105,-105],[-5,-105],[-5,5],[-105,5]]
const circuitB=[[5,-5],[105,-5],[105,115],[5,115]]
export function paint(canvas, camera, elapsed, trafficElapsed=0) {
 const ctx=canvas.getContext('2d'); if(!ctx)return false
 const w=canvas.width,h=canvas.height
 const hits=[], sc=Math.min(w/638,h/478)*camera.zoom, sn=Math.sin(camera.angle), cs=Math.cos(camera.angle)
 const depth=(x,z)=>x*sn+z*cs
 const project=([x,z,y=0])=>[w/2+(x*cs-z*sn+camera.x)*sc,h*.53+(depth(x,z)*camera.pitch-y+camera.y)*sc]
 const poly=(pts,fill,stroke=null,line=.8)=>{ctx.beginPath();pts.forEach((p,i)=>{const [x,y]=project(p);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.lineWidth=line*sc;ctx.strokeStyle=stroke;ctx.stroke()}}
 const line=(a,b,color,sw=1)=>{const [ax,ay]=project(a),[bx,by]=project(b);ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.lineWidth=sw*sc;ctx.strokeStyle=color;ctx.stroke()}
 const xy=(x1,z1,x2,z2,y=0)=>[[x1,z1,y],[x2,z1,y],[x2,z2,y],[x1,z2,y]]
 const g=ctx.createRadialGradient(w*.5,h*.43,0,w*.53,h*.53,w*.65);g.addColorStop(0,'#27305c');g.addColorStop(.54,'#151c34');g.addColorStop(1,'#0b1020');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
 poly(xy(min,min,max,max,-8),'#101727','#425075');poly(xy(min,min,max,max),'#1c2a3e','#6479a0')
 for(const d of roads){
   poly(xy(min,d-11,max,d+11),'#111827');poly(xy(d-11,min,d+11,max),'#101726');
   for(const side of [-11,11])for(const [a,b] of [[min,-121],[-99,-11],[11,99],[121,max]]){line([a,d+side,.3],[b,d+side,.3],'#56678a');line([d+side,a,.3],[d+side,b,.3],'#56678a')}
   for(let j=-198;j<201;j+=14)if(roads.every(q=>Math.abs(j-q)>15)){line([j,d,.7],[j+6,d,.7],'#938c77',.8);line([d,j,.7],[d,j+6,.7],'#938c77',.8)}
 }
 for(const x of roads)for(const z of roads)for(let i=0;i<5;i++){line([x-15,z-6+i*3,1],[x-11,z-6+i*3,1],'#a5b6c9',.7);line([x+11,z-6+i*3,1],[x+15,z-6+i*3,1],'#a5b6c9',.7)}
 const spark=tourAt(elapsed)
 const palettes=[['#294158','#1b2c4b','#4b6480'],['#3c3154','#27263f','#5b5273'],['#324456','#222d49','#50677c']]
 const facets=(o,index)=>{const [x,z,a,b,y,kind]=o, isTower=kind==='tower', car=kind==='car'
  const pts=xy(x-a/2,z-b/2,x+a/2,z+b/2), visible=[-cs,sn,cs,-sn], p=car?['#a53f78','#682c5b','#f195c1']:isTower?['#335879','#1e3d60','#567ca0']:palettes[index%palettes.length]
  for(let j=0;j<4;j++)if(visible[j]>.001){
    const from=pts[j],to=pts[(j+1)%4], at=(i,k)=>[from[0]+(to[0]-from[0])*i,from[1]+(to[1]-from[1])*i,k]
    poly([at(0,0),at(1,0),at(1,y),at(0,y)],p[j%2],isTower?'#67dce5':'#465876',isTower?1.45:.65)
    if(isTower)for(let i=0;i<4;i++){const low=levels[i], high=levels[i+1];if(camera.floor===i)poly([at(0,low),at(1,low),at(1,high),at(0,high)],'#19536f','#a3eafa',1.35);hits.push({floor:i,points:[at(0,low),at(1,low),at(1,high),at(0,high)].map(project)})}
    if(!car){
      const cols=kind==='tower'?5:4, rows=isTower?12:Math.max(2,Math.floor(y/9))
      for(let rr=0;rr<rows;rr++)for(let col=0;col<cols;col++){
        const d=(col+.22)/cols, e=(col+.64)/cols,bottom=5+rr*(y-8)/rows
        const lit=isTower&&spark.floor>=Math.floor(rr/3)
        const lights=['#43647b','#82709d','#ecc788','#6bc0c9','#283d54']
        poly([at(d,bottom),at(e,bottom),at(e,bottom+3.4),at(d,bottom+3.4)],lit?(rr%2?'#ff8cd7':'#9af8ff'):lights[(rr*17+col*3+index*7+j)%lights.length])
      }
    }
  }
  poly(pts.map(q=>[q[0],q[1],y]),p[2],isTower?'#9cf0fc':'#637b98',isTower?1.6:.65)
  if(car){poly(xy(x-a*.23,z-b*.37,x+a*.22,z+b*.36,y+.6),'#212f4d','#ffc3f0');if(a>b){const f=x+a*.49*(o[6]||1);line([f,z-b*.35,y],[f,z+b*.35,y],'#fff1d8',2)}else{const f=z+b*.49*(o[6]||1);line([x-a*.35,f,y],[x+a*.35,f,y],'#fff1d8',2)}}
  else if(isTower){poly(xy(x-12,z-11,x+12,z+11,y+.7),'#243952','#73dee9');line([x,z,y],[x,z,y+17],'#9cfcff',1.6)}
  else if(y>40){poly(xy(x-6,z-4,x+6,z+4,y+.5),'#273954','#71849e');line([x-3,z,y+1],[x+3,z,y+1],'#9fb0c7',.8)}
 }
 const cars=[loopCar(circuitA,trafficElapsed,24000,.58),loopCar(circuitB,trafficElapsed,27500,.12)]
 const objects=[...catalog,...cars.filter(Boolean)]
 objects.sort((a,b)=>depth(a[0],a[1])-depth(b[0],b[1])).forEach(facets)
 for(const [x,z] of [[-123,17],[13,17],[97,17],[-97,121],[123,97],[13,-123],[-97,-13]]){
    line([x,z,0],[x,z,16],'#7c8db0',1.1)
    const [a,b]=project([x,z,16]);ctx.fillStyle='#ffd692';ctx.beginPath();ctx.arc(a,b,2.1*sc,0,Math.PI*2);ctx.fill()
 }
 const bob=Math.sin(trafficElapsed/1200)*3
 const [tx,ty]=project([55,-55,192+bob])
 if(camera.floor<0)line([55,-55,181],[55,-55,173],'#81d7ee',.9)
 const [sx,sy]=project([spark.x,spark.z,spark.y]);ctx.beginPath();ctx.fillStyle='#c3faff';ctx.shadowBlur=14*sc;ctx.shadowColor='#51ddff';ctx.arc(sx,sy,4.2*sc,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0
 const [fx,fy]=project([55,-55,(levels[Math.max(0,spark.floor)]+levels[Math.max(0,spark.floor)+1])/2])
 return {hits,scale:sc,cars,label:[tx/w*100,ty/h*100],floorLabel:[fx/w*100,fy/h*100]}
}
