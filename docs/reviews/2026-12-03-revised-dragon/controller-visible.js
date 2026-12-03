// Development-only controller. Returns ordinary inputs; never writes game state.
// Observation excludes unseen map cells, secret carriers and unrevealed traps.
var natural = {
 steps:0, policy:'explore-all', focusBoss:false, riskAware:false, physicalOnly:false, keepDistance:false, advanced:false, princessSeen:null, fallBack:0, lastBoss:null, observedAt:new Map(), sweepTarget:null, goal:'', stopped:null, floor:null, shops:new Set(), visits:new Map(), rest:false,
 keyAt:(x,y)=>x+','+y,
 seen(x,y){return state.area==='town'||state.visited.has(this.keyAt(x,y));},
 distance(a,b){return Math.max(Math.abs(a.x-b.x),Math.abs(a.y-b.y));},
 gearValue(t){if(!t)return 0;return t.kind==='weapon'?(t.range?1000:0)+(t.atk||0)+(t.str||0):t.kind==='armor'?(t.def||0)+(t.str||0)+(t.dex||0)/5:1;},
 desirable(t){const draft=state.trade?.cart.draft,equipment=draft?.equipment||state.equipment,player=draft?.player||state.player;if(['weapon','armor','ring'].includes(t.kind)){const slot=t.kind==='ring'?'ring':t.kind;return this.gearValue(t)>this.gearValue(equipment[slot]);}return t.kind!=='spellbook'||!player.spells[t.spell];},
 path(goal, avoid=true){
  const p=state.player,n=W*H,from=p.y*W+p.x,q=[from],prev=new Int32Array(n).fill(-1);prev[from]=from;
  const threats=visibleTargets(20),blocked=new Set();
  if(avoid)for(const h of state.hazards)if(h.revealed&&this.seen(h.x,h.y)&&(h.type==='flame'||h.type==='rocks'&&h.stage==='warning'))blocked.add(h.y*W+h.x);
  for(let i=0;i<q.length;i++){
   const k=q[i],x=k%W,y=Math.floor(k/W);
   if(goal({x,y})&&k!==from){let step=k;while(prev[step]!==from)step=prev[step];return {x:step%W,y:Math.floor(step/W),length:i};}
   for(const [dx,dy]of [[1,0],[0,1],[-1,0],[0,-1]]){const nx=x+dx,ny=y+dy,j=ny*W+nx;if(nx<0||ny<0||nx>=W||ny>=H||prev[j]>=0||!this.seen(nx,ny)||state.map[ny][nx]!==0||blocked.has(j))continue;prev[j]=k;q.push(j);}
  }return null;
 },
 navigate(goal,label){this.goal=label;const p=state.player,next=this.path(goal)||this.path(goal,false);return next?{kind:'key',key:next.x>p.x?'ArrowRight':next.x<p.x?'ArrowLeft':next.y>p.y?'ArrowDown':'ArrowUp'}:null;},
 ready(spell){return state.player.spells[spell]&&state.player.mp>=SPELLS[spell].cost&&state.activeTime>=(state.spellReadyAt[spell]||0);},
 decide(){
  this.steps++;if(this.floor!==state.depth+':'+state.area){this.floor=state.depth+':'+state.area;this.observedAt.clear();this.sweepTarget=null;}
  for(const a of [state.player,state.companion].filter(Boolean))for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const x=a.x+dx,y=a.y+dy;if(this.seen(x,y)&&fogLevel(x,y)<3)this.observedAt.set(this.keyAt(x,y),this.steps);}
  if(state.princess&&this.seen(state.princess.x,state.princess.y))this.princessSeen={x:state.princess.x,y:state.princess.y};
  const p=state.player,at=this.keyAt(p.x,p.y),key=k=>({kind:'key',key:k});
  if(state.gameOver){this.stopped='death';return null;}
  if(state.bossIntro||state.bossDefeat)return key('Escape');
  if(state.trade){
   const rows=state.trade.cart.draft.stock;
   const wanted=rows.find(r=>{
    const t=r.item;return this.desirable(t)&&['weapon','armor','ring','spellbook','scroll'].includes(t.kind)&&
      (t.kind!=='scroll'||state.townScrolls<2)&&state.trade.cart.draft.gold>=buyPrice(t,state.depth);
   });
   if(wanted)return {kind:'buy',rowId:wanted.rowId};
   this.shops.add(state.area+':'+state.depth+':'+at);return {kind:'confirmTrade'};
  }
  if(state.pause){
   if(state.pause.kind==='retreat')return {kind:'confirmRetreat'};
   if(state.inventory.length&&p.hp<p.maxHp)return key('h');
   if(p.hp/p.maxHp<.1&&retreatRemaining()===0)return key('t');
   return key('c');
  }
  if(state.area==='town'){
   if(p.hp<p.maxHp||p.mp<p.maxMp){this.rest=true;if(nearbyTile(p.x,p.y,state.inn))return key(' ');return this.navigate(t=>nearbyTile(t.x,t.y,state.inn),'Inn');}
   this.rest=false;
   const storeWorth=state.merchant.stock.some(t=>this.desirable(t)&&['weapon','armor','ring','spellbook'].includes(t.kind)&&state.gold>=buyPrice(t,state.depth));
   if(storeWorth){if(nearbyTile(p.x,p.y,state.merchant))return key(' ');return this.navigate(t=>nearbyTile(t.x,t.y,state.merchant),'Store');}
   if(nearbyTile(p.x,p.y,state.townGate))return key(' ');return this.navigate(t=>nearbyTile(t.x,t.y,state.townGate),'town gate');
  }
  const dangerousTile=state.hazards.some(h=>h.revealed&&this.seen(h.x,h.y)&&h.x===p.x&&h.y===p.y&&(h.type==='rocks'&&h.stage==='warning'||h.type==='flame'&&flameActive(h)));
  const enemies=visibleTargets(20).sort((a,b)=>this.distance(a,p)-this.distance(b,p));
  if(dangerousTile){const step=this.escape(enemies,3);if(step)return step;if(state.townScrolls)return key('j');if(retreatRemaining()===0)return key('Enter');}
  const seenBoss=enemies.find(m=>m.isBoss);if(seenBoss)this.lastBoss={x:seenBoss.x,y:seenBoss.y};
  let threat=enemies.length?Math.max(...enemies.map(m=>m.ranged||m.magic?m.atk:Math.max(1,m.atk-effectiveDef()))):0;
  if(this.riskAware){
   // Damage already attributed in the adventure log is player-visible even when
   // the shooter is outside fog. Do not look up an unseen monster's position.
   const logged=state.messages.map(s=>s.match(/(?:hits you|shoots you.*|casts a spell and hits you) for (\d+)!/)).filter(Boolean).map(m=>Number(m[1]));
   const combined=enemies.filter(m=>this.distance(m,p)<=(m.ranged?m.range:m.magic?m.magicRange:1)).reduce((n,m)=>n+(m.ranged||m.magic?m.atk:Math.max(1,m.atk-effectiveDef())),0);
   threat=Math.max(threat,combined,...logged);
  }
  if(this.advanced&&rangedWeapon()){
   const melee=enemies.filter(m=>!m.ranged&&!m.magic&&this.distance(m,p)<=3);
   const imminent=melee.filter(m=>this.distance(m,p)<=2);
   const burst=melee.reduce((n,m)=>n+Math.max(1,m.atk-effectiveDef()),0);
   if(imminent.length&&(imminent.some(m=>Math.max(1,m.atk-effectiveDef())>=p.maxHp)||burst>=p.maxHp*.85)){
    const target=nearestVisibleTarget(3);
    if(target&&!target.ranged&&!target.magic&&this.ready('magicBarrier'))return key('z');
    if(p.mp<14){if(state.townScrolls)return key('j');if(retreatRemaining()===0)return key('Enter');}
    const escape=this.escape(enemies,3);if(escape)return escape;
   }
  }
  if(p.hp<Math.max(p.maxHp*.55,Math.min(p.maxHp,threat+1))){
   if(state.inventory.length)return key('h');
   if(this.ready('greaterHeal')&&p.maxHp-p.hp>=p.maxHp*.3)return key('b');
   if(this.ready('heal')&&p.maxHp-p.hp>=p.maxHp*.25)return key('g');
   if(p.hp<p.maxHp*.5){this.rest=true;if(state.townScrolls)return key('j');if(retreatRemaining()===0)return key('Enter');}
  }
  // Safe resting consumes normal ticks. Never grant HP/MP or move enemies away.
  if(this.rest&&enemies.length===0){
   if(p.hp>=p.maxHp*.9&&p.mp>=p.maxMp*.8){this.rest=false;this.restTicks=0;}
   else if(this.advanced&&p.hp<p.maxHp*.9&&this.ready('heal'))return key('g');
   else if(this.advanced&&(this.restTicks=(this.restTicks||0)+1)>50){
    // Nearby foes behind a wall can prevent passive rest without being visible.
    // Use real town recovery instead of inspecting their hidden positions.
    if(state.townScrolls)return key('j');if(retreatRemaining()===0)return key('Enter');
    return this.navigate(t=>this.distance(t,p)>2,'leave an unproductive rest spot')||{kind:'wait'};
   }else return {kind:'wait'};
  }
  if(state.depth===FINAL_DEPTH&&state.bossDefeated&&this.princessSeen){
   const princess=this.princessSeen;if(p.x===princess.x&&p.y===princess.y)return key(' ');
   const route=this.navigate(t=>t.x===princess.x&&t.y===princess.y,'known princess');if(route)return route;
  }
  if(enemies.length){
   const e=enemies[0],distance=this.distance(e,p),medusa=e.isBoss&&bossKind(e)==='medusa';
   if(this.keepDistance&&rangedWeapon()){
    const closeMelee=enemies.some(m=>!m.ranged&&!m.magic&&this.distance(m,p)<=2);
    if(closeMelee||this.fallBack>0){
     const target=nearestVisibleTarget(3);
     if(closeMelee&&target&&!target.ranged&&!target.magic&&this.distance(target,p)<=2&&this.ready('magicBarrier')){this.fallBack=2;return key('z');}
     const retreat=this.escape(enemies,3);if(retreat){this.fallBack=Math.max(0,this.fallBack-1);return retreat;}
    }
    if(distance<=rangedWeapon().range){this.fallBack=2;return key('e');}
   }

   if(medusa){
    if(this.ready('frostbolt')&&distance<=4)return key('v');
    if(this.ready('fireball')&&distance<=3)return key('f');
    // Retreat is deliberate safety when out of spell fuel, not a free boss heal.
    if(p.mp<8){if(state.townScrolls)return key('j');if(retreatRemaining()===0)return key('Enter');}
    const escape=this.escape(enemies,4);return escape||{kind:'wait'};
   }
   if(this.advanced){
    if(visibleTargets(3).length>=3&&this.ready('fireball'))return key('f');
    if((e.magicType==='heal'||e.isDragon)&&p.mp>=24&&this.ready('frostbolt')&&distance<=4)return key('v');
   }
   if(rangedWeapon()&&distance<=rangedWeapon().range)return key('e');
   if(distance===1){const dx=e.x-p.x,dy=e.y-p.y;if(dx===0||dy===0)return key(dx>0?'ArrowRight':dx<0?'ArrowLeft':dy>0?'ArrowDown':'ArrowUp');}
   if(!this.physicalOnly&&!(e.isBoss&&bossKind(e)==='wizard')&&(enemies.length>=3||!rangedWeapon()&&e.hp>effectiveAtk()*2)&&this.ready('fireball')&&distance<=3)return key('f');
   return this.navigate(t=>this.distance(t,e)<=(rangedWeapon()?.range||1)&&hasLineOfSight(t.x,t.y,e.x,e.y),'combat approach')||{kind:'wait'};
  }
  if(this.focusBoss&&this.lastBoss&&!state.bossDefeated){
   const target=this.lastBoss;if(fogLevel(target.x,target.y)<3)this.lastBoss=null;
   else{const route=this.navigate(t=>this.distance(t,target)<=1,'return to last observed boss');if(route)return route;}
  }
  if(p.hp<p.maxHp*.8&&state.inventory.length===0){this.rest=true;return {kind:'wait'};}
  const hereKey=state.floorKey?.drop,hereLoot=state.potions.some(t=>t.x===p.x&&t.y===p.y)||state.treasures.some(t=>t.x===p.x&&t.y===p.y&&this.desirable(t));
  if(hereKey&&hereKey.x===p.x&&hereKey.y===p.y||hereLoot||state.prisoner&&!state.prisoner.rescued&&state.prisoner.x===p.x&&state.prisoner.y===p.y)return key(' ');
  if(this.policy==='key-first'&&state.floorKey?.collected&&this.seen(state.stairs.x,state.stairs.y)&&!(bossGateAt(state.depth)&&state.boss&&!state.bossDefeated)){
   if(p.x===state.stairs.x&&p.y===state.stairs.y)return key(' ');const exit=this.navigate(t=>t.x===state.stairs.x&&t.y===state.stairs.y,'key-first discovered descent');if(exit)return exit;
  }
  const items=[...state.potions,...state.treasures.filter(t=>this.desirable(t)),...(hereKey?[hereKey]:[]),...(state.prisoner&&!state.prisoner.rescued?[state.prisoner]:[])].filter(t=>this.seen(t.x,t.y));
  if(items.length){const positions=new Set(items.map(t=>this.keyAt(t.x,t.y))),route=this.navigate(t=>positions.has(this.keyAt(t.x,t.y)),'known loot/key/rescue');if(route)return route;}
  if(state.merchant&&this.seen(state.merchant.x,state.merchant.y)&&!this.shops.has('dungeon:'+state.depth+':'+this.keyAt(state.merchant.x,state.merchant.y))){
   if(p.x===state.merchant.x&&p.y===state.merchant.y)return key(' ');const route=this.navigate(t=>t.x===state.merchant.x&&t.y===state.merchant.y,'discovered merchant');if(route)return route;
  }
  const route=this.navigate(t=>[[1,0],[0,1],[-1,0],[0,-1]].some(([dx,dy])=>t.x+dx>0&&t.y+dy>0&&t.x+dx<W-1&&t.y+dy<H-1&&!this.seen(t.x+dx,t.y+dy)),'explore known frontier');if(route)return route;
  if(state.floorKey?.collected&&this.seen(state.stairs.x,state.stairs.y)&&!(bossGateAt(state.depth)&&state.boss&&!state.bossDefeated)){
   if(p.x===state.stairs.x&&p.y===state.stairs.y)return key(' ');return this.navigate(t=>t.x===state.stairs.x&&t.y===state.stairs.y,'discovered descent');
  }
  // A living key carrier may have moved into an already explored room. Revisit
  // least recently observed terrain without looking up its secret identity.
  if(!state.floorKey?.collected||bossGateAt(state.depth)&&state.boss&&!state.bossDefeated){
   if(!this.sweepTarget||this.distance(p,this.sweepTarget)<=2){let oldest=Infinity;for(const cell of state.visited){const [x,y]=cell.split(',').map(Number);if(state.map[y]?.[x]!==0)continue;const age=this.observedAt.get(cell)||0;if(age<oldest){oldest=age;this.sweepTarget={x,y};}}}
   if(this.sweepTarget){const target=this.sweepTarget,patrol=this.navigate(t=>t.x===target.x&&t.y===target.y,'patrol previously explored rooms for key');if(patrol)return patrol;this.sweepTarget=null;}
  }
  this.stopped='no reachable observed goal';return null;
 },
 escape(enemies,range){
  const p=state.player,candidates=[];for(const [dx,dy]of [[1,0],[0,1],[-1,0],[0,-1]]){const x=p.x+dx,y=p.y+dy;if(!this.seen(x,y)||state.map[y]?.[x]!==0||state.hazards.some(h=>h.revealed&&h.x===x&&h.y===y&&(h.type==='rocks'&&h.stage==='warning'||h.type==='flame'&&flameActive(h)))||enemies.some(e=>e.x===x&&e.y===y))continue;const d=Math.min(...enemies.map(e=>this.distance(e,{x,y}))),v=this.visits.get(this.keyAt(x,y))||0;const score=d*20-v*.05;candidates.push({dx,dy,score});}
  candidates.sort((a,b)=>b.score-a.score);const best=candidates[0];if(!best)return null;this.visits.set(this.keyAt(p.x,p.y),(this.visits.get(this.keyAt(p.x,p.y))||0)+1);return {kind:'key',key:best.dx>0?'ArrowRight':best.dx<0?'ArrowLeft':best.dy>0?'ArrowDown':'ArrowUp'};
 }
};
