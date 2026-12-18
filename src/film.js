const film=document.createElement('canvas'),g=film.getContext('2d')
let begin=0, frame, ending='',audio,volume
const stars=Array.from({length:960},()=>[Math.random(),Math.random(),Math.random()])
function soundtrack(){
 if(!audio){
 audio=new AudioContext();volume=audio.createGain();volume.gain.value=0;volume.connect(audio.destination)
 for(let f of [55,55.3,82.4,164.81,220.2]){
 let o=audio.createOscillator(),a=audio.createGain();o.frequency.value=f;a.gain.value=2/f;o.connect(a).connect(volume);o.start()}
 }
 audio.resume();volume.gain.setTargetAtTime(volume.gain.value>.1?0:1,audio.currentTime,.08)
}
function shot(){
 if(!cineActive)return
 const w=film.width=innerWidth,h=film.height=innerHeight,t=(performance.now()-begin)/1000,
 kind=cinematic.dataset.shot,u=t%5,red=['came_back','isolation'].includes(ending)||kind==='dock',
 light=red?'#ff7952':'#97eeff',s=Math.min(w/1100,h/620)
 function box(x,y,a,b,c){g.fillStyle=c;g.fillRect(x,y,a,b)}
 function glow(x,y,r,c){let z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,c);z.addColorStop(1,c.slice(0,7)+'00');box(x-r,y-r,2*r,2*r,z)}
 box(0,0,w,h,'#02060a');glow(w*.67,h*.32,w*.6,red?'#48201b':'#16374a')
 for(let [x,y,z] of stars){g.globalAlpha=z*(ending==='ascension'?Math.max(0,1-t/9):1);box((x*w+z*t*4)%w,y*h,1.6*z,1.6*z,'#edfaff')}
 g.globalAlpha=1
 g.save();g.translate(w*.5,h*.35);g.scale(s,s)
 if(kind==='signal'){
 for(let i=-400;i<400;i++){let v=Math.sin(i*.32+t*5)*Math.cos(i*.043-t*3)*Math.exp(-i*i/43000)*90;box(i,-v,1,2*v,light+'99')}
 glow(0,0,180,light+'24')
 }else if(kind!=='title'){
 g.save();g.translate(kind==='ship'?255:0,0);g.rotate(-.18+.012*t)
 let k=kind==='dock'?1.55+u*.11:kind==='ship'?.4:ending?1.2-u*.16:.68+u*.075
 g.scale(k,k)
 if(ending==='isolation'&&u>2){glow(0,0,500*(u-2), '#ff9b50');glow(0,0,230,'#ffedba')}
 else{
 for(let j=0;j<2;j++){
 g.save();g.translate(0,j*24);g.scale(1,.32)
 for(let [r,c,l] of [[266,'#03080d',40],[266,'#415563',30],[266,'#162835',24],[270,light,2]]){
 g.beginPath();g.arc(0,0,r,0,7);g.strokeStyle=c;g.lineWidth=l;g.setLineDash(l===2?[6,17]:l===24?[33,4]:[]);g.lineDashOffset=t*2;g.stroke()}
 g.restore()}
 for(let i=-10;i<=10;i++){
 let x=22*i,b=20+Math.cos(i*3)*9+85*Math.exp(-i*i/4)
 box(x,-b,21,b*2,'#0a141e');box(x,-b,21,3,'#879ba6');box(x,-b,4,b*2,'#374953')
 for(let y=-b+10;y<b;y+=9)box(x+6,y,10,2,(i+y|0)%3?'#30434d':light)
 }
 for(let i=-3;i<=3;i++){let x=i*11,y=-110-50*Math.cos(i*2);box(x,y,2,-y-40,'#82929c');glow(x,y,10,'#fe5444');box(x,y,2,2,'#fff')}
 glow(0,12,85,light+'50')
 }
 g.restore()
 if(kind==='ship'||ending){
 g.translate(-320+u*55,60-u*9);g.rotate(-.11)
 for(let y of [-21,21]){box(-75,y-8,112,16,'#465964');glow(-78,y,38,light);box(-85,y-4,14,8,'#fff')}
 box(-52,-18,127,36,'#1d303e');box(-40,-21,99,6,'#acb7bd');box(53,-12,36,20,'#526671');box(59,-9,27,5,light)
 g.font='10px monospace';g.fillStyle='#fff';g.fillText('MV NEPTUNE',-26,4)
 }
 }
 g.restore();box(0,0,w,h*.075,'black');box(0,h*.925,w,h*.075,'black')
 frame=requestAnimationFrame(shot)
}
