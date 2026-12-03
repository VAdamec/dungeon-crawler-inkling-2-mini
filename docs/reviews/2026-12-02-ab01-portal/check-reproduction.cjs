const F=require('node:fs'),P=require('node:path'),V=require('node:vm');
const root=process.env.AB01_ROOT||P.resolve(__dirname,'../../..');
const prefix=F.readFileSync(P.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0];
const body=F.readFileSync(__filename,'utf8').split('// BEGIN REPRO\n')[1];
V.runInThisContext('(function(require,__dirname){'+prefix+'\n'+body+'\nrunRepro();})',{filename:__filename})(require,P.join(root,'tests'));
// BEGIN REPRO
function runRepro(){
 const rows=[];
 for(const kind of ['fresh','scroll','cheat','retreat']){
  const g=game(42,true,kind==='fresh'?'town':'dungeon');
  g.run(`window.abSprites=[];window.abOriginalWorldSprite=drawWorldSprite;drawWorldSprite=(...a)=>{window.abSprites.push(a);window.abOriginalWorldSprite(...a)};`);
  if(kind!=='fresh')g.run('enterFloor(2,false,true);state.player.hp=37;state.player.mp=7;state.townScrolls=2;state.gold=123;state.activeTime=10;state.retreatReadyAt=20;');
  if(kind==='scroll')g.run('useTownScroll()');
  if(kind==='cheat')g.run('teleportTown()');
  if(kind==='retreat')g.run("state.retreatReadyAt=0;state.pause={kind:'retreat'};confirmRetreat()");
  const arrival=g.json(`({area:state.area,player:{x:state.player.x,y:state.player.y},camera:renderCamera(),gate:state.townGate,
   gateInView:inRenderCamera(state.townGate.x,state.townGate.y),townExit:state.townExit,open:state.townPortalOpen,objective:objectiveText(),
   portalSprites:window.abSprites.filter(a=>a[0]==='townPortal').length,scrolls:state.townScrolls})`);
  g.run('state.player.x=state.townGate.x;state.player.y=state.townGate.y+1;window.abSprites=[];render()');
  const gate=g.json(`({gateInView:inRenderCamera(state.townGate.x,state.townGate.y),portalSprites:window.abSprites.filter(a=>a[0]==='townPortal').length,
   role:artNormalizeRole('townPortal',1),visibleFramePixels:artDecoded('townPortal',1).bounds})`);
  rows.push({kind,arrival,atGate:gate});
 }
 fs.writeFileSync(process.env.AB01_OUTPUT||'/tmp/dungeon-ab01-reproduction.json',JSON.stringify({root:path.resolve(__dirname,'..'),rows,nativeGR09:'unverified',scope:'VM source/viewport/draw-route reproduction; no native browser or subjective visual claim.'},null,2)+'\n');
 console.log(JSON.stringify(rows.map(r=>({kind:r.kind,gateInArrivalView:r.arrival.gateInView,portalSpritesAtArrival:r.arrival.portalSprites,portalSpritesAtGate:r.atGate.portalSprites,objective:r.arrival.objective}))));
}
