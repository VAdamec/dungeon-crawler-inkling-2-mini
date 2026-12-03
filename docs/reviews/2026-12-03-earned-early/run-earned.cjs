// Fresh production-default causal play through four requested revised encounters.
// Keys/confirmed UI only; no debug travel, damage/position/stat/resource/profile writes.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../../..'),prefix=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0],make=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})')(require,path.join(root,'tests'));
const seed=Number(process.env.NATURAL_SEED||42),policy=process.env.NATURAL_POLICY||'explore-all',tag=process.env.NATURAL_TAG||(String(seed)+(policy==='key-first'?'-key-first':'')),g=make(seed,false,'town',true,null,null),events=[],actions=[],checkpoints=[],bosses={10:'hydra',15:'cook',20:'mimic',25:'bartender'},seen=new Set(),won=new Set();let lastDepth=0,lastArea='town',lastKill=0;
g.run(`render=(preserve=false)=>{if(!preserve&&!state.loadSession){freezePlayerStats();checkHealth();}renderPause();};draw=()=>{};playSound=()=>{};tone=()=>{};var naturalDate=Date;var naturalClock=0;Date=class extends naturalDate{static now(){return naturalClock}};state.lastTick=0;`);g.run(fs.readFileSync(path.join(__dirname,process.env.NATURAL_CONTROLLER||'controller.js'),'utf8'));g.run('natural.policy='+JSON.stringify(policy));g.key('Enter');assert.equal(g.run('state.campaignId'),'milestones-20-v2');
const context={createdAt:'2026-12-03T12:00:00.000Z',hidden:false,tradeOpen:false,companionOpen:false};
function summary(){return g.json('({depth:state.depth,area:state.area,hp:state.player.hp,maxHp:state.player.maxHp,mp:state.player.mp,maxMp:state.player.maxMp,level:state.player.lvl,xp:state.player.xp,atk:effectiveAtk(),def:effectiveDef(),gold:state.gold,potions:state.inventory.length,scrolls:state.townScrolls,kills:state.kills,turn:state.turn,activeTime:state.activeTime,position:[state.player.x,state.player.y],equipment:state.equipment,spells:state.player.spells,retreatRemaining:retreatRemaining(),boss:state.boss&&{name:state.boss.name,hp:state.boss.hp,maxHp:state.boss.maxHp},bossDefeated:state.bossDefeated,messages:state.messages.slice(-5),goal:natural.goal,stopped:natural.stopped})');}
function save(label){if(!g.run('saveLoadAllowed()'))return false;const file=tag+'-'+label+'.json.gz',dto=g.run('serializeSaveData(state,'+JSON.stringify(context)+')');fs.writeFileSync(path.join(__dirname,file),zlib.gzipSync(dto));checkpoints.push({label,file,step:actions.length,...summary()});return true;}
save('start');let nextTick=220,outcome='controller-limit',idle=0,previous='',maxSteps=Number(process.env.NATURAL_STEPS||100000);
for(let step=0;step<maxSteps;step++){
 const clock=step*200;g.run('naturalClock='+clock);while(nextTick<=clock){g.run('naturalClock='+nextTick+';enemyTick()');nextTick+=220;}g.run('naturalClock='+clock);
 const s=summary();if(s.area!==lastArea||s.depth!==lastDepth){events.push({kind:'transition',step,...s});console.log(JSON.stringify({event:'transition',step,depth:s.depth,area:s.area,hp:s.hp,mp:s.mp,level:s.level,kills:s.kills,potions:s.potions}));if(s.area==='dungeon'&&[1,9,10,14,15,19,20,24,25].includes(s.depth))save('arrival-'+s.depth);lastArea=s.area;lastDepth=s.depth;}
 if(s.area==='dungeon'&&s.depth<10)assert.equal(g.run('state.monsters.some(m=>m.isBoss)'),false);
 if(s.area==='dungeon'&&bosses[s.depth]&&!seen.has(s.depth)&&g.run('visibleTargets(20).some(m=>m.isBoss)')){if(save(bosses[s.depth]+'-first-sight'))seen.add(s.depth);events.push({kind:'boss-sight',step,...s});console.log('BOSS_VISIBLE '+JSON.stringify(s));}
 if(s.area==='dungeon'&&bosses[s.depth]&&s.bossDefeated&&!won.has(s.depth)){
  if(g.run('!!state.bossDefeat')){g.key('Escape');actions.push({kind:'key',key:'Escape'});}
  if(save(bosses[s.depth]+'-defeated'))won.add(s.depth);events.push({kind:'boss-win',step,...summary()});console.log('BOSS_WIN '+JSON.stringify(summary()));
  if(s.depth===25){outcome='bartender-defeated';break;}
 }
 if(g.run('state.gameOver')){outcome='death';events.push({kind:'death',step,...s});break;}
 const action=g.json('natural.decide()');if(!action){outcome=g.run('natural.stopped')||'no-action';events.push({kind:'stop',step,...summary()});break;}
 if([9,14,19,24].includes(s.depth)&&action.kind==='key'&&action.key===' '&&g.run('state.player.x===state.stairs.x&&state.player.y===state.stairs.y')&&!checkpoints.some(c=>c.label==='before-depth'+(s.depth+1)))save('before-depth'+(s.depth+1));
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
save('final');assert.equal(g.run('state.godMode'),false);assert.equal(g.run('state.campaignId'),'milestones-20-v2');
const result={seed,tag,policy,outcome,actions:actions.length,won:[...won],final:summary(),checkpoints,events,nativeGR09:'unverified',scope:'Fresh production revised milestone game. No profile override, debug travel, scripted damage, position/stat/equipment/HP/MP/item/gold grant. Known-terrain/visible-enemy normal-key controller; actual confirmed market, spells/potions/AI/hazards/keys/stairs/recovery. 200ms inputs and full220ms ticks under accelerated clock; render preserves health/pause/stat effects while canvas/audio stubbed. Requested optional fights deliberately completed before descent, so key-first here does not model bypassing them. Not human balance acceptance.'};
fs.writeFileSync(path.join(__dirname,tag+'-result.json'),JSON.stringify(result,null,2)+'\n');fs.writeFileSync(path.join(__dirname,tag+'-actions.json.gz'),zlib.gzipSync(JSON.stringify(actions)));console.log('EARNED_EARLY_DONE '+JSON.stringify({outcome,actions:actions.length,...result.final}));
