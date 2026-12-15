import {CONFIG} from './config.js';import {Entity} from './entities.js';
export class Game{
 constructor(){this.entities=[];this.nextId=1;this.selected=null;this.camera={x:0,z:0};this.resources=[800,800];this.colors=CONFIG.teamColors;this.last=0;this.spawn('station',0,-250,0);this.spawn('cruiser',0,-390,90);this.spawn('scout',0,-400,-90);this.spawn('station',1,250,0);this.spawn('cruiser',1,390,-90);this.spawn('scout',1,400,90)}
 spawn(type,team,x,z){let e=new Entity(this.nextId++,type,team,x,z);this.entities.push(e);return e}
 get player(){return this.entities.filter(e=>e.team===0&&e.alive)}
 get enemy(){return this.entities.filter(e=>e.team===1&&e.alive)}
 select(id){this.selected=id}
 orderMove(ids,x,z){for(const e of this.entities.filter(e=>ids.includes(e.id)&&e.team===0)){e.order={x,z};e.target=null}}
 orderAttack(ids,target){for(const e of this.entities.filter(e=>ids.includes(e.id)&&e.team===0)){e.target=target;e.order=null}}
 build(type){let cost=CONFIG.units[type].cost;if(this.resources[0]<cost)return false;this.resources[0]-=cost;let base=this.player.find(e=>e.type==='station');this.spawn(type,0,(base?.x??-250)+Math.random()*100-50,(base?.z??0)+Math.random()*100-50);return true}
 update(dt){for(const e of this.entities){if(!e.alive)continue;if(e.team===1&&!e.target){let t=this.player.sort((a,b)=>dist(e,a)-dist(e,b))[0];if(t)e.target=t.id}
 let target=this.entities.find(t=>t.id===e.target&&t.alive&&t.team!==e.team);if(target){let d=dist(e,target);if(d>e.range*.8){move(e,target.x,target.z,dt)}else{e.cool-=dt;if(e.cool<=0){target.hp-=e.damage;e.cool=e.rate;if(target.hp<=0){target.hp=0}}}}else if(e.order){if(Math.hypot(e.order.x-e.x,e.order.z-e.z)<8)e.order=null;else move(e,e.order.x,e.order.z,dt)}}
 }
}function dist(a,b){return Math.hypot(a.x-b.x,a.z-b.z)}function move(e,x,z,dt){if(!e.speed)return;let d=Math.hypot(x-e.x,z-e.z);if(d<1)return;let s=Math.min(d,e.speed*dt);e.x+=(x-e.x)/d*s;e.z+=(z-e.z)/d*s}