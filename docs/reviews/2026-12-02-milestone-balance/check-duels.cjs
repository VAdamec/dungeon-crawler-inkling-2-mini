// Real combat/AI/recovery on earned-stat checkpoints. Staged position/route and
// optimistic reward checkpoints are not a human playthrough or difficulty estimate.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'../../..'),prefix=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0],make=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})')(require,path.join(root,'tests')),source=JSON.parse(fs.readFileSync(path.join(__dirname,'progression.json'))),rows=[],recovery=process.env.BALANCE_RECOVERY==='1';
for(const f of source.fixtures.filter(f=>!recovery||f.depth===40&&f.policy==='clear-and-loot')){
 const g=make(f.seed+99,true,'town',false,null,null),dto=JSON.parse(fs.readFileSync(f.file));g.run('render=()=>{};draw=()=>{};playSound=()=>{};tone=()=>{};window.duelDto=JSON.parse('+JSON.stringify(JSON.stringify(dto))+');commitSaveLoad(beginSaveLoad(),window.duelDto)');
 g.run(`var realDate=Date;var duelClock=0;Date=class extends realDate{static now(){return duelClock}};state.lastTick=0;
  startBossIntro(state.boss);skipBossIntro();var duelStart={hp:state.player.hp,mp:state.player.mp,potions:state.inventory.length,activeTime:state.activeTime};
  const r=state.rooms.find(r=>r.isArena);state.player.x=r.x+r.w-2;state.player.y=r.cy;updateCamera();placeCompanionNearPlayer(0,0);${recovery?'state.player.x=state.boss.x+1;state.player.y=state.boss.y;state.player.mp=0;applyMedusaContact(state.boss);duelStart.mp=0;':''}
  var rim=[];for(let x=r.x+1;x<r.x+r.w-1;x++)rim.push({x,y:r.y+1});for(let y=r.y+2;y<r.y+r.h-1;y++)rim.push({x:r.x+r.w-2,y});for(let x=r.x+r.w-3;x>r.x;x--)rim.push({x,y:r.y+r.h-2});for(let y=r.y+r.h-3;y>r.y+1;y--)rim.push({x:r.x+1,y});
  var duel={shots:0,casts:0,sword:0,potions:0,moves:0,pauses:0,regen:0,phase:${recovery?"'recover'":"'approach'"},rimIndex:rim.findIndex(t=>t.x===state.player.x&&t.y===state.player.y)};
  var routeStep=(goals,avoid)=>{
    const p=state.player,b=state.boss,q=[{x:p.x,y:p.y,first:null}],seen=new Set([p.x+','+p.y]);let i=0;
    while(i<q.length){const t=q[i++];if(goals(t)&&t.first)return t.first;
      for(const [dx,dy]of [[1,0],[0,1],[-1,0],[0,-1]]){const x=t.x+dx,y=t.y+dy,k=x+','+y;
        if(x<r.x||y<r.y||x>=r.x+r.w||y>=r.y+r.h||state.map[y][x]!==0||seen.has(k)||Math.max(Math.abs(x-b.x),Math.abs(y-b.y))<=avoid)continue;
        seen.add(k);q.push({x,y,first:t.first||{x,y}});
      }
    }return null;
  };
  let tickAt=220,moveAt=0,attackAt=0,escapeUntil=0,oldMP=state.player.mp;
  for(let t=0;t<600000&&!state.gameOver&&state.boss?.hp>0;t+=50){duelClock=t;
    if(t>=tickAt){enemyTick();tickAt+=220;if(state.player.mp>oldMP)duel.regen+=state.player.mp-oldMP;oldMP=state.player.mp;}
    if(state.bossIntro)skipBossIntro();if(state.bossDefeat)break;if(state.gameOver)break;
    if(state.pause){duel.pauses++;if(state.pause.kind==='health'&&state.inventory.length&&state.player.hp<state.player.maxHp){drinkPotion();duel.potions++;}else continueGame();continue;}
    const incoming=state.boss.magic||state.boss.ranged?state.boss.atk:Math.max(1,state.boss.atk-effectiveDef());
    if(state.player.hp<Math.max(state.player.maxHp*.6,Math.min(state.player.maxHp,incoming+1))&&state.inventory.length){drinkPotion();duel.potions++;continue;}
    const p=state.player,b=state.boss,d=Math.max(Math.abs(p.x-b.x),Math.abs(p.y-b.y)),wizard=bossKind(b)==='wizard';
    const useMagic=!wizard&&(bossKind(b)==='medusa'||!rangedWeapon()&&b.atk-effectiveDef()>=p.maxHp);
    const spell=p.spells.frostbolt?'frostbolt':'fireball',cost=SPELLS[spell].cost;
    if(useMagic&&p.mp<cost)duel.phase='recover';
    if(duel.phase==='recover'&&p.mp>=cost+4)duel.phase='approach';
    const range=useMagic?3:rangedWeapon()?rangedWeapon().range:1;
    if(duel.phase==='approach'&&d<=range&&hasLineOfSight(p.x,p.y,b.x,b.y)&&t>=attackAt){
      if(useMagic){if(state.activeTime>=(state.spellReadyAt[spell]||0)&&p.mp>=cost){castSpell(spell);duel.casts++;duel.phase='escape';escapeUntil=t+1500;}}else if(rangedWeapon()){shootBow();duel.shots++;duel.phase='escape';escapeUntil=t+600;}else{attackMonster(b);duel.sword++;}
      attackAt=t+250;oldMP=p.mp;
    }
    if(state.gameOver||state.pause||state.bossDefeat)continue;
    if(t<moveAt)continue;moveAt=t+100;
    let next=null;
    if(duel.phase==='approach')next=routeStep(t=>Math.max(Math.abs(t.x-b.x),Math.abs(t.y-b.y))<=range,range===1?0:1);
    else{
      const idx=rim.findIndex(t=>t.x===p.x&&t.y===p.y);
      if(idx>=0){duel.rimIndex=(idx+1)%rim.length;next=rim[duel.rimIndex];}else next=routeStep(t=>rim.some(x=>x.x===t.x&&x.y===t.y),1);
      if(duel.phase==='escape'&&t>=escapeUntil)duel.phase='approach';
    }
    if(next&&Math.abs(next.x-p.x)+Math.abs(next.y-p.y)===1){movePlayer(next.x-p.x,next.y-p.y);duel.moves++;}
  }
  window.duelResult={...duel,start:duelStart,heroHp:state.player.hp,heroMp:state.player.mp,bossHp:state.boss?.hp,godMode:state.godMode,activeSeconds:state.activeTime-duelStart.activeTime,outcome:state.bossDefeated?'win':state.gameOver?'death':'controller-timeout',messages:state.messages.slice(-5)};
 `);
 rows.push({...f,file:undefined,...g.json('window.duelResult')});
}
fs.writeFileSync(path.join(__dirname,recovery?'recovery-duels.json':'duels.json'),JSON.stringify({rows,scope:(recovery?'Zero-MP contact-frozen Medusa recovery trials. ':'')+'Deterministic AI-driven duels on generated arenas using checkpoint-earned XP/gear/supplies, real attacks/costs/ticks/potions; positions, route policy and prior rewards staged; no god mode, direct target damage or stat boosts within duels. Outcomes are controller-specific, not human completion rates.'},null,2)+'\n');console.log((recovery?'RECOVERY_DUELS_DONE ':'DUEL_PLAYTEST_DONE ')+JSON.stringify(rows.map(r=>[r.seed,r.policy,r.depth,r.outcome,r.activeSeconds,r.casts,r.shots,r.sword,r.potions])));
