// Reward/supply accounting only. Positions and reward kills are staged; these are
// optimistic hero checkpoints for separate real-combat trials, not natural runs.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../../..'),prefix=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0],make=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})')(require,path.join(root,'tests')),context={createdAt:'2026-12-02T18:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false},rows=[],fixtures=[];
const work=fs.mkdtempSync('/tmp/dungeon-balance-checkpoints-');
for(const seed of [42,713,20261202])for(const policy of ['key-and-shop','clear-and-loot']){
 const g=make(seed,true,'town',true,null,null);g.run('render=()=>{};draw=()=>{};playSound=()=>{};tone=()=>{};enterDungeonFromTown();clearBossIntro()');
 let foundBow=false;for(let depth=1;depth<=100;depth++){
  if(depth>1)g.run(`enterFloor(${depth},false,true)`);g.run('clearBossIntro();clearBossDefeat()');
  g.run(`for(const m of state.monsters)if(!m.isBoss&&(${policy==='clear-and-loot'}||m.id===state.floorKey?.carrierId))damageMonster(m,m.hp,'scripted');if(state.floorKey?.drop){state.player.x=state.floorKey.drop.x;state.player.y=state.floorKey.drop.y;pickup()}`);
  if(policy==='clear-and-loot')g.run(`for(const item of [...state.potions,...state.treasures]){
   if(item.name==='Bow')window.foundBow=true;
   if(item.kind==='weapon' && item.atk+(item.str||0)<(state.equipment.weapon?.atk||0)+(state.equipment.weapon?.str||0))continue;
   if(item.kind==='armor' && item.def+(item.str||0)+(item.dex||0)/5<(state.equipment.armor?.def||0)+(state.equipment.armor?.str||0)+(state.equipment.armor?.dex||0)/5)continue;
   state.player.x=item.x;state.player.y=item.y;pickup();
  }`);
  // Model affordability at the town's displayed depth-based prices, then apply real market model
  // and confirmed commits while in town; return by connected travel.
  g.run(`window.balanceFloor=state.depth;enterTown();state.player.x=state.merchant.x;state.player.y=state.merchant.y;
    for(const name of ['Sword','Armor','Ring','Frostbolt Tome']){
      const item=state.merchant.stock.find(i=>i.name===name);if(!item)continue;
      if(item.kind==='weapon'&&state.equipment.weapon)continue;if(item.kind==='armor'&&state.equipment.armor)continue;if(item.kind==='ring'&&state.equipment.ring)continue;
      if(state.gold>=buyPrice(item,state.depth)&&openTrade('buy')){const row=state.trade.cart.original.stock.find(r=>r.item.name===name);if(row){tradeBuy(row.rowId);confirmTrade();}else dismissTrade(state.trade);}
    }enterFloor(window.balanceFloor,false);clearBossIntro();`);
  // Returning respawns ordinary monsters; mark them defeated ONLY to isolate the
  // resource checkpoint, without awarding any second XP/gold or key duplication.
  g.run('for(const m of state.monsters)if(!m.isBoss)m.hp=0');
  if([20,40,60,80,100].includes(depth)){
    const row=g.json(`({seed:${seed},policy:${JSON.stringify(policy)},depth:state.depth,hero:{...state.player,spells:{...state.player.spells}},equipment:state.equipment,gold:state.gold,potions:state.inventory.length,scrolls:state.townScrolls,bowSeen:!!window.foundBow,boss:{name:state.boss.name,hp:state.boss.hp,atk:state.boss.atk,def:state.boss.def},atk:effectiveAtk(),def:effectiveDef(),dodge:dodgeChance()})`);rows.push(row);
    const dto=g.run(`serializeSaveData(state,${JSON.stringify(context)})`),name=seed+'-'+policy+'-'+depth+'.json',file=path.join(work,name);fs.writeFileSync(file,dto);fixtures.push({seed,policy,depth,file});
  }
  g.run('if(state.boss){damageMonster(state.boss,state.boss.hp,"scripted");clearBossDefeat()}');
 }
}
fs.writeFileSync(path.join(__dirname,'progression.json'),JSON.stringify({seedCount:3,policies:2,scope:'Optimistic reward/supply envelopes: staged key/all ordinary kills and positions; market uses paid real cart commits; no repeat XP awarded for town revisits. Not natural progression or won combat.',work,rows,fixtures},null,2)+'\n');console.log('PROGRESSION_ENVELOPES_OK '+rows.length+' public-save checkpoints');
