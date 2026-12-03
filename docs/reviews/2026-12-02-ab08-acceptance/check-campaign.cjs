// Staged mechanics, not natural play/balance acceptance or public profile activation.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),text=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8'),prefix=text.split("\ntest('floors preserve layout",1)[0];
const make=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})')(require,path.join(root,'tests'));
const context={createdAt:'2026-12-02T18:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false},reports=[];
for(const candidate of [false,true]){
 const g=make(20261202);g.run('render=()=>{};draw=()=>{};playSound=()=>{};tone=()=>{}');
 if(candidate)g.run('window.chainRules=campaignRules;campaignRules=function(id){return arguments.length?window.chainRules(id):MILESTONE_CAMPAIGN;};state.campaignId=MILESTONE_CAMPAIGN_ID;enterFloor(1,false,true)');
 const checkpoints=[],rows=[];
 function checkpoint(label){
  g.run('clearBossIntro();clearBossDefeat()');
  const projected=g.json(`projectSaveData(state,${JSON.stringify(context)})`);g.run('window.chainDto=JSON.parse('+JSON.stringify(JSON.stringify(projected))+')');
  if(candidate){
   assert.throws(()=>g.run('hydrateSaveData(window.chainDto)'),/unavailable/);
   g.run('drainSaveSteps(saveCampaignRunSteps(window.chainDto.run,MILESTONE_CAMPAIGN,2));window.restoreRules=campaignRules;try{campaignRules=function(id){return id===MILESTONE_CAMPAIGN_ID?MILESTONE_CAMPAIGN:window.restoreRules(...arguments)};window.detached=hydrateSaveData(window.chainDto)}finally{campaignRules=window.restoreRules}');
  }else g.run('window.detached=hydrateSaveData(window.chainDto)');
  assert.deepEqual(g.json(`projectSaveData(window.detached,${JSON.stringify(context)}).run`),projected.run,label);
  checkpoints.push({label,depth:projected.run.depth,exactDurableHydration:true,floors:Object.keys(projected.run.floors).length,deadlines:projected.run.petrification});
 }
 for(let depth=1;depth<=100;depth++){
  assert.equal(g.run('state.depth'),depth);g.run('clearBossIntro();clearBossDefeat()');
  const row={depth,boss:g.run('state.boss?.name||null'),mainGate:g.run('bossGateAt(state.depth)')};
  if(depth<100){
   g.run('state.player.x=state.stairs.x;state.player.y=state.stairs.y;descendStairs()');assert.equal(g.run('state.depth'),depth,'missing key blocks '+depth);
   g.run('window.carrier=state.monsters.find(m=>m.id===state.floorKey.carrierId);damageMonster(window.carrier,window.carrier.hp,"scripted");state.player.x=state.floorKey.drop.x;state.player.y=state.floorKey.drop.y;pickup()');assert.equal(g.run('state.floorKey.collected&&state.floorKey.dropped&&state.floorKey.drop===null'),true);row.realKeyCollected=true;
  }
  if(candidate&&depth===40){g.run('state.activeTime=10.25;state.player.x=state.boss.x+1;state.player.y=state.boss.y;applyMedusaContact(state.boss)');assert.equal(g.run('isPetrified()'),true);checkpoint('living Medusa contact');}
  if(g.run('!!state.boss')){
   if(depth===100){g.run('state.player.x=state.princess.x;state.player.y=state.princess.y;rescuePrincess()');assert.equal(g.run('!!state.ending||state.princess.rescued'),false);}
   g.run('damageMonster(state.boss,state.boss.hp+7,"scripted");skipBossDefeat()');const reward=g.json('[state.gold,state.kills,state.player.xp,state.player.lvl,state.unlockedCompanions]');g.run('damageMonster(state.boss,999999,"scripted")');assert.deepEqual(g.json('[state.gold,state.kills,state.player.xp,state.player.lvl,state.unlockedCompanions]'),reward);row.onceOnlyRewards=true;
  }
  if([1,20,40,50,60,80,100].includes(depth))checkpoint('depth '+depth);
  if(depth<100){g.run('state.player.x=state.stairs.x;state.player.y=state.stairs.y;descendStairs()');assert.equal(g.run('state.depth'),depth+1);assert.deepEqual(g.json('state.petrification'),{frozenUntil:0,protectedUntil:0});}
  rows.push(row);
 }
 g.run('state.player.x=state.stairs.x;state.player.y=state.stairs.y;descendStairs()');assert.equal(g.run('state.depth'),100);
 g.run('state.player.x=state.princess.x;state.player.y=state.princess.y;rescuePrincess()');assert.equal(g.run('!!state.ending&&state.won'),true);const rewards=g.json('[state.gold,state.kills]'),scenes=[];
 for(const delta of [0,2.2,1.8,2,3,5]){g.run(`advanceEnding(${delta},true)`);scenes.push(g.json('({elapsed:state.ending.elapsed,phase:state.ending.phase,dragonHp:state.ending.dragon.hp})'));}
 assert.equal(g.run('state.ending.completed&&state.ending.dragon.hp===state.ending.dragon.maxHp'),true);g.run('rescuePrincess();skipEnding()');assert.deepEqual(g.json('[state.gold,state.kills]'),rewards);
 if(candidate)g.run('campaignRules=window.chainRules');g.run('newGame()');assert.equal(g.run('state.campaignId'),'legacy-2.1');assert.equal(g.run('state.area'), 'town');
 reports.push({profile:candidate?'isolated candidate model':'public legacy',rows,checkpoints,ending:scenes,no101:true,restartLegacy:true});
}
fs.writeFileSync(path.join(__dirname,'campaign.json'),JSON.stringify({seed:20261202,reports,nativeGR09:'unverified',scope:'Positions and lethal damage staged; render/audio disabled. Candidate rules injected only in VM; no natural gameplay/balance/visual/native acceptance.'},null,2)+'\n');console.log('AB08_CAMPAIGN_OK two 100-floor chains, 198 real keys, once-only rewards/rescue, exact checkpoint hydration and no101');
