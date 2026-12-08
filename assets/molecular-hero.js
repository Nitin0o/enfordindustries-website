(function(){
const canvas=document.getElementById('molecularHero');if(!canvas)return;
const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const points=[],count=34;
for(let i=0;i<count;i++){const y=1-(i/(count-1))*2,r=Math.sqrt(1-y*y),a=Math.PI*(3-Math.sqrt(5))*i;points.push({x:Math.cos(a)*r,y,z:Math.sin(a)*r,label:i%9===0?'O':i%7===0?'N':i%5===0?'C':'',size:i%8===0?5.8:3.1});}
const bonds=[];for(let i=0;i<count;i++)for(let j=i+1;j<count;j++){const a=points[i],b=points[j];if(Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)<.69)bonds.push([i,j]);}
let w=0,h=0,dpr=1,frame=0,scroll=0,pointer={x:0,y:0},target={x:0,y:0};
function resize(){const r=canvas.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height);dpr=Math.min(window.devicePixelRatio||1,1.7);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
function onPointer(e){const r=canvas.getBoundingClientRect();target.x=((e.clientX-r.left)/r.width-.5)*.6;target.y=((e.clientY-r.top)/r.height-.5)*.45;}
function onScroll(){const r=canvas.getBoundingClientRect();scroll=Math.max(0,Math.min(1,(window.innerHeight-r.top)/(r.height+window.innerHeight*.45)));}
function draw(){frame++;ctx.clearRect(0,0,w,h);pointer.x+=(target.x-pointer.x)*.035;pointer.y+=(target.y-pointer.y)*.035;const t=reduced?0:frame*.0031,rx=.18+pointer.y,ry=t+pointer.x,rz=-.12,cx=w*(w<700?.72:.735),cy=h*.49,scale=Math.min(w,h)*(w<700?.31:.36);
const projected=points.map(p=>{let x=p.x*Math.cos(ry)-p.z*Math.sin(ry),z=p.x*Math.sin(ry)+p.z*Math.cos(ry),y=p.y*Math.cos(rx)-z*Math.sin(rx);z=p.y*Math.sin(rx)+z*Math.cos(rx);const xx=x*Math.cos(rz)-y*Math.sin(rz),yy=x*Math.sin(rz)+y*Math.cos(rz),perspective=3.2/(3.2+z*.72);return{x:cx+xx*scale*perspective,y:cy+yy*scale*perspective,z,scale:perspective};});
ctx.save();ctx.globalAlpha=1-Math.max(0,Math.min(1,scroll*.92));
bonds.forEach(([a,b])=>{const p=projected[a],q=projected[b],depth=(p.z+q.z+2)/4;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=depth>.48?'rgba(214,184,120,.62)':'rgba(81,174,210,.30)';ctx.lineWidth=.75+Math.max(0,depth)*.9;ctx.shadowBlur=depth>.5?9:3;ctx.shadowColor=depth>.5?'rgba(214,184,120,.48)':'rgba(66,174,220,.3)';ctx.stroke();});
projected.map((p,i)=>({p,i})).sort((a,b)=>a.p.z-b.p.z).forEach(({p,i})=>{const atom=points[i],r=atom.size*p.scale,gold=i%9===0,cyan=i%7===0,color=gold?'#e4c486':cyan?'#78d5e8':'#d9e6f1',glow=ctx.createRadialGradient(p.x-r*.2,p.y-r*.25,0,p.x,p.y,r*3.8);glow.addColorStop(0,gold?'rgba(255,232,183,.95)':cyan?'rgba(140,230,247,.9)':'rgba(205,226,244,.82)');glow.addColorStop(.22,gold?'rgba(208,164,91,.72)':cyan?'rgba(74,177,208,.65)':'rgba(120,164,194,.52)');glow.addColorStop(1,'rgba(20,60,90,0)');ctx.beginPath();ctx.arc(p.x,p.y,r*3.8,0,Math.PI*2);ctx.fillStyle=glow;ctx.fill();ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.beginPath();ctx.arc(p.x-r*.28,p.y-r*.3,r*.28,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.8)';ctx.fill();if(atom.label&&p.z>-.25&&w>600){ctx.font='600 9px Inter,Arial,sans-serif';ctx.fillStyle='rgba(229,237,245,.74)';ctx.fillText(atom.label,p.x+8,p.y-8);}});
ctx.restore();if(!reduced)requestAnimationFrame(draw);}
resize();onScroll();draw();window.addEventListener('resize',resize,{passive:true});window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('pointermove',onPointer,{passive:true});
})();