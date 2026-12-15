import {CONFIG} from './config.js';
export class Entity{
 constructor(id,type,team,x,z){Object.assign(this,CONFIG.units[type]);this.id=id;this.type=type;this.team=team;this.x=x;this.z=z;this.hp=this.maxHp=this.hp;this.target=null;this.order=null;this.cool=0}
 get alive(){return this.hp>0}
}