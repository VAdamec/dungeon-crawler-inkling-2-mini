// Accelerated causal simulation: normal keys and confirmed UI operations only.
// Seeded RNG, full AI/hazards/timers. No debug travel, scripted kills or stat writes.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),prefix=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0],make=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})')(require,path.join(root,'tests'));
const seed=Number(process.env.NATURAL_SEED||42),policy=process.env.NATURAL_POLICY||'explore-all',tag=process.env.NATURAL_TAG||(String(seed)+(policy==='key-first'?'-key-first':'')),g=make(seed,false,'town',true,null,null),events=[],actions=[],checkpoints=[];let lastDepth=0,lastArea='town',lastKill=0,lastSaved='';
g.run(`render=(preserve=false)=>{if(!preserve&&!state.loadSession){freezePlayerStats();checkHealth();}renderPause();};draw=()=>{};playSound=()=>{};tone=()=>{};var naturalDate=Date;var naturalClock=0;Date=class extends naturalDate{static now(){return naturalClock}};state.lastTick=0;`);g.run(fs.readFileSync(path.join(__dirname,'controller.js'),'utf8'));g.run('natural.policy='+JSON.stringify(policy));g.key('Enter');
const context={createdAt:'2026-12-02T18:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false};
function summary(){return g.json('({depth:state.depth,area:state.area,hp:state.player.hp,maxHp:state.player.maxHp,mp:state.player.mp,maxMp:state.player.maxMp,level:state.player.lvl,xp:state.player.xp,atk:effectiveAtk(),def:effectiveDef(),gold:state.gold,potions:state.inventory.length,scrolls:state.townScrolls,kills:state.kills,turn:state.turn,activeTime:state.activeTime,position:[state.player.x,state.player.y],equipment:state.equipment,spells:state.player.spells,retreatRemaining:retreatRemaining(),boss:state.boss&&{name:state.boss.name,hp:state.boss.hp,maxHp:state.boss.maxHp},bossDefeated:state.bossDefeated,messages:state.messages.slice(-5),goal:natural.goal,stopped:natural.stopped})');}
function save(label){if(!g.run('saveLoadAllowed()'))return;const file=tag+'-'+label+'.json.gz',dto=g.run('serializeSaveData(state,'+JSON.stringify(context)+')');fs.writeFileSync(path.join(__dirname,file),zlib.gzipSync(dto));checkpoints.push({label,file,step:actions.length,...summary()});}
let nextTick=220,outcome='controller-limit',idle=0,previous='',maxSteps=Number(process.env.NATURAL_STEPS||150000);
for(let step=0;step<maxSteps;step++){
 const clock=step*200;g.run('naturalClock='+clock);while(nextTick<=clock){g.run('naturalClock='+nextTick+';enemyTick()');nextTick+=220;}g.run('naturalClock='+clock);
 const s=summary();if(s.area!==lastArea||s.depth!==lastDepth){events.push({kind:'transition',step,...s});console.log(JSON.stringify({event:'transition',step,depth:s.depth,area:s.area,hp:s.hp,mp:s.mp,level:s.level,kills:s.kills,potions:s.potions}));if(s.area==='dungeon'){if([1,10,20,30,39,40].includes(s.depth))save('arrival-'+s.depth);lastSaved='arrival';}lastArea=s.area;lastDepth=s.depth;}
 if(s.depth===40&&g.run('visibleTargets(20).some(m=>m.isBoss)')&&lastSaved!=='medusa'){save('medusa-first-sight');lastSaved='medusa';console.log('MEDUSA_VISIBLE '+JSON.stringify(s));}
 if(s.depth===40&&s.bossDefeated){if(g.run('!!state.bossDefeat')){g.key('Escape');actions.push({kind:'key',key:'Escape'});}save('medusa-defeated');outcome='medusa-defeated';break;}
 if(g.run('state.gameOver')){outcome='death';events.push({kind:'death',step,...s});break;}
 const action=g.json('natural.decide()');if(!action){outcome=g.run('natural.stopped')||'no-action';events.push({kind:'stop',step,...summary()});break;}
 if(s.depth===39&&action.kind==='key'&&action.key===' '&&g.run('state.player.x===state.stairs.x&&state.player.y===state.stairs.y')&&!checkpoints.some(c=>c.label==='before-depth40'))save('before-depth40');
 actions.push(action);
 if(action.kind==='key'){if(!g.run('state.pause||state.trade||state.helpOpen'))g.run('canvas.focus()');g.key(action.key);}
 else if(action.kind==='buy'){g.run('selectTradeRow(state.trade,"buy",'+JSON.stringify(action.rowId)+')');g.key('b');}
 else if(action.kind==='confirmTrade')g.run('document.getElementById("confirmTrade").onclick()');
 else if(action.kind==='confirmRetreat')g.click('confirmRetreat');
 const after=summary(),sig=JSON.stringify([after.position,after.depth,after.area,after.hp,after.mp,after.kills,after.turn]);idle=sig===previous?idle+1:0;previous=sig;
 if(after.kills!==lastKill){events.push({kind:'kills',step,depth:after.depth,hp:after.hp,mp:after.mp,kills:after.kills,potions:after.potions,gold:after.gold,messages:after.messages});lastKill=after.kills;}
 if(step%10000===0)console.log('PROGRESS '+JSON.stringify({step,...after}));
 if(idle>2000){outcome='controller-stuck';events.push({kind:'stuck',step,...after});break;}
}
save('final');assert.equal(g.run('state.godMode'),false);assert.equal(g.run('state.campaignId'),'milestones-20-v1');
const result={seed,tag,policy,outcome,actions:actions.length,final:summary(),checkpoints,events,nativeGR09:'unverified',scope:'Fresh production milestone run. Controller walks known terrain, targets visible enemies, picks actual loot, spends real gold with confirmed market UI, uses normal spells/potions/retreat/travel. Seeded combat/generation RNG, 200ms input and 220ms real AI/hazard/recovery loop, accelerated virtual clock; only render/audio are stubbed. No player/world field assignment, debug travel, scripted kill, hidden carrier or unrevealed-spike lookup. Automated policy is not human feel/full natural campaign acceptance.'};
fs.writeFileSync(path.join(__dirname,tag+'-result.json'),JSON.stringify(result,null,2)+'\n');fs.writeFileSync(path.join(__dirname,tag+'-actions.json.gz'),zlib.gzipSync(JSON.stringify(actions)));console.log('NATURAL_DONE '+JSON.stringify({outcome,actions:actions.length,...result.final}));
