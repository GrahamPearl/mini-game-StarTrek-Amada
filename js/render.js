export class Renderer{
 constructor(canvas){this.c=canvas;this.ctx=canvas.getContext('2d');this.resize();addEventListener('resize',()=>this.resize())}
 resize(){const r=this.c.getBoundingClientRect();this.c.width=Math.max(1,r.width*devicePixelRatio);this.c.height=Math.max(1,r.height*devicePixelRatio)}
 draw(game){const c=this.ctx,w=this.c.width,h=this.c.height;c.clearRect(0,0,w,h);c.fillStyle='#030815';c.fillRect(0,0,w,h);const scale=Math.min(w,h)/1050,cam=game.camera;
 c.save();c.translate(w/2-cam.x*scale,h/2-cam.z*scale);c.scale(scale,scale);
 // nebula field + tactical grid
 for(let i=0;i<150;i++){let x=((i*197)%2200)-1100,z=((i*311)%2200)-1100;c.fillStyle=i%4?'#14243b':'#36516d';c.globalAlpha=.55;c.fillRect(x,z,2,2)}c.globalAlpha=1;
 c.strokeStyle='#14253a';c.lineWidth=1;for(let n=-1100;n<=1100;n+=100){c.beginPath();c.moveTo(n,-1100);c.lineTo(n,1100);c.stroke();c.beginPath();c.moveTo(-1100,n);c.lineTo(1100,n);c.stroke()}
 for(const e of game.entities){if(!e.alive)continue;const col=game.colors[e.team];if(e.order){c.strokeStyle=col+'66';c.setLineDash([5,7]);c.beginPath();c.moveTo(e.x,e.z);c.lineTo(e.order.x,e.order.z);c.stroke();c.setLineDash([])}
 c.save();c.translate(e.x,e.z);c.fillStyle=col;c.strokeStyle='#d5f4ff';c.lineWidth=2;
 // stylized top-down ship silhouette
 c.beginPath();c.moveTo(0,-e.radius*1.8);c.lineTo(e.radius*.72,-e.radius*.15);c.lineTo(e.radius*1.6,e.radius*.8);c.lineTo(0,e.radius*.42);c.lineTo(-e.radius*1.6,e.radius*.8);c.lineTo(-e.radius*.72,-e.radius*.15);c.closePath();c.fill();c.stroke();
 if(game.selected===e.id){c.strokeStyle='#fff';c.beginPath();c.arc(0,0,e.radius*2.2,0,Math.PI*2);c.stroke()}
 c.fillStyle='#09111d';c.fillRect(-e.radius*1.3,e.radius*2,e.radius*2.6,4);c.fillStyle='#72f3a5';c.fillRect(-e.radius*1.3,e.radius*2,e.radius*2.6*Math.max(0,e.hp/e.maxHp),4);c.restore()}
 c.restore();game.drawHudScale=scale}
 screenToWorld(px,py,game){const r=this.c.getBoundingClientRect(),s=Math.min(this.c.width,this.c.height)/1050;return{x:(px-r.left-r.width/2)/s+game.camera.x,z:(py-r.top-r.height/2)/s+game.camera.z}}
}