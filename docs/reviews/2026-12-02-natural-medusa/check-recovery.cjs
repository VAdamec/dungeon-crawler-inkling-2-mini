// Earned saves, normal inputs and full ticking AI; no resource/stat assignment.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),prefix=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0],make=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})')(require,path.join(root,'tests')),controller=fs.readFileSync(path.join(__dirname,'controller.js'),'utf8'),rows=[];
const context={createdAt:'2026-12-02T18:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false};
for(const seed of [42,713,20261202])for(const mode of ['scroll','cooldown-no-scroll']){
 const dto=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(__dirname,seed+'-medusa-first-sight.json.gz')))),g=make(seed+1,false,'town',true,null,null);g.run('render=(preserve=false)=>{if(!preserve&&!state.loadSession){freezePlayerStats();checkHealth();}renderPause();};draw=()=>{};playSound=()=>{};tone=()=>{};window.earned=JSON.parse('+JSON.stringify(JSON.stringify(dto))+');commitSaveLoad(beginSaveLoad(),window.earned)');g.run(controller);g.run('var recoveryDate=Date;var recoveryClock=0;Date=class extends recoveryDate{static now(){return recoveryClock}};state.lastTick=0');
 let clock=0,nextTick=220,actions=0,potions=0;const start=g.json('[state.player,state.inventory.length,state.townScrolls,state.gold,state.kills]');
 function act(key){g.run('canvas.focus()');g.key(key);actions++;advance();}
 function advance(){clock+=200;while(nextTick<=clock){g.run('recoveryClock='+nextTick+';enemyTick()');nextTick+=220;}g.run('recoveryClock='+clock);assert.equal(g.run('state.gameOver'),false,seed+' '+mode+' survival');}
 function settle(){if(g.run('bossCinematicActive()'))act('Escape');if(g.run('!!state.pause')){if(g.run('state.pause.kind')==='retreat')g.click('cancelRetreat');else{if(g.run('state.inventory.length&&state.player.hp<state.player.maxHp'))act('h');act('c');}}}
 function healthy(){settle();if(g.run('state.player.hp<state.player.maxHp&&state.inventory.length')){act('h');potions++;return false;}return true;}
 function walkTown(target,interact=true){for(let i=0;i<300;i++){assert.equal(g.run('state.area'),'town');if(g.run(`nearbyTile(state.player.x,state.player.y,${target})`)){if(interact)act(' ');return;}const a=g.json(`natural.navigate(t=>nearbyTile(t.x,t.y,${target}),"earned recovery walk")`);assert.ok(a,'reachable town target');act(a.key);}throw Error('town navigation bound');}
 function loadReturn(){walkTown('state.townGate');settle();assert.equal(g.run('state.area'),'dungeon');assert.equal(g.run('state.depth'),40);}
 if(mode==='cooldown-no-scroll'){
  act('Enter');assert.equal(g.run('state.pause.kind'),'retreat');g.click('confirmRetreat');advance();assert.equal(g.run('state.area'),'town');loadReturn();
  // Deliberately consume the genuinely collected Scrolls via real portals.
  // Town time does not advance retreat cooldown. No inventory fields are edited.
  let budget=g.run('state.townScrolls');while(g.run('state.townScrolls')>0&&budget-->0){act('j');assert.equal(g.run('state.area'),'town');loadReturn();}
  assert.equal(g.run('state.townScrolls'),0);assert.ok(g.run('retreatRemaining()')>0);
 }
 // Spend MP through learned Heal at its real cooldown under live enemy pressure.
 // This is a deliberate bad-decision branch, not the normal arrival MP outcome.
 for(let i=0;i<1000&&g.run('state.player.mp')>=12;i++){
  if(!healthy())continue;if(g.run('state.activeTime>=(state.spellReadyAt.heal||0)'))act('g');else advance();
 }
 if(g.run('state.player.mp')>=8&&g.run('visibleTargets(3).length===0'))act('f');
 const depleted=g.json('({hp:state.player.hp,mp:state.player.mp,potions:state.inventory.length,scrolls:state.townScrolls,retreat:retreatRemaining(),activeTime:state.activeTime})');assert.ok(depleted.mp<12);
 // Reach orthogonal contact using discovered terrain and normal bump inputs.
 for(let i=0;i<100&&!g.run('isPetrified()');i++){
  if(!healthy())continue;const observed=g.json('visibleTargets(20).find(m=>m.isBoss)||null');if(!observed){const a=g.json('natural.decide()');if(a?.kind==='key')act(a.key);else advance();continue;}const a=g.json('natural.navigate(t=>Math.abs(t.x-'+observed.x+')+Math.abs(t.y-'+observed.y+')===1,"approach observed Medusa")');
  if(g.run('Math.abs(state.player.x-state.boss.x)+Math.abs(state.player.y-state.boss.y)===1')){const k=g.run('state.boss.x>state.player.x?"ArrowRight":state.boss.x<state.player.x?"ArrowLeft":state.boss.y>state.player.y?"ArrowDown":"ArrowUp"');act(k);}else if(a)act(a.key);else advance();
 }
 if(!g.run('isPetrified()'))console.log('CONTACT_DEBUG '+JSON.stringify({seed,mode,summary:g.json('({p:state.player,boss:state.boss,pause:state.pause,petrification:state.petrification,goal:natural.goal,messages:state.messages.slice(-10)})')}));assert.equal(g.run('isPetrified()'),true,'normal bump caused contact freeze');const status=g.json('state.petrification');
 if(mode==='scroll'){
  act('j');assert.equal(g.run('state.area'),'town');assert.ok(g.run('state.player.mp')<12);assert.equal(g.run('state.townScrolls'),start[2]-1);walkTown('state.inn');assert.equal(g.run('state.player.mp===state.player.maxMp'),true);loadReturn();
 }else{
  settle();act('Enter');assert.equal(g.run('state.area'),'dungeon');assert.equal(g.run('state.pause'),null);assert.ok(g.run('state.messages.some(m=>m.includes("Retreat recovers"))'));
  act('j');assert.equal(g.run('state.area'),'dungeon');assert.equal(g.run('state.townScrolls'),0);
  // Stored potions buy time while the ordinary cooldown ticks. No safe-time grant.
  for(let i=0;i<600&&g.run('retreatRemaining()')>0;i++){if(!healthy())continue;advance();}
  assert.equal(g.run('retreatRemaining()'),0);settle();act('Enter');g.click('confirmRetreat');advance();assert.equal(g.run('state.area'),'town');walkTown('state.inn');loadReturn();
 }
 assert.equal(g.run('state.bossDefeated'),false);assert.equal(g.run('state.boss.hp===state.boss.maxHp'),true);assert.equal(g.run('state.campaignId'),'milestones-20-v1');
 const final=g.json('({hp:state.player.hp,maxHp:state.player.maxHp,mp:state.player.mp,maxMp:state.player.maxMp,potions:state.inventory.length,scrolls:state.townScrolls,retreat:retreatRemaining(),activeTime:state.activeTime,gold:state.gold,kills:state.kills})');
 // Skip transient intro through the same user control before portable capture.
 settle();const exported=g.run('serializeSaveData(state,'+JSON.stringify(context)+')');const file=seed+'-'+mode+'-returned.json.gz';fs.writeFileSync(path.join(__dirname,file),zlib.gzipSync(exported));rows.push({seed,mode,start:{hp:start[0].hp,mp:start[0].mp,potions:start[1],scrolls:start[2]},depleted,contactStatus:status,actions,potionsUsed:start[1]-final.potions,final,file});
}
fs.writeFileSync(path.join(__dirname,'recovery.json'),JSON.stringify({rows,nativeGR09:'unverified',scope:'Branches from genuinely earned first-sight saves: intentionally waste MP through Heal; cooldown branch deliberately consumes every earned Scroll using real portals, confirms retreat then returns without resting, and waits under active AI with stored potions. Contact is reached by walking and bumping. No HP/MP/item/time/deadline grant. Controlled poor decisions, not observed natural arrival scarcity.'},null,2)+'\n');console.log('EARNED_RECOVERY_OK '+rows.length);
