const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../../..');
const prefix=fs.readFileSync(path.join(root,'tests/game.test.cjs'),'utf8').split("\ntest('floors preserve layout",1)[0];
const make=vm.runInThisContext('(function(require,__dirname){'+prefix+';return game;})',{filename:__filename})(require,path.join(root,'tests'));
const scenes=[];
for(const [biome,depth] of [['crypt',1],['cavern',2],['kitchen',3],['tavern',7],['throne',50]]){
 const g=make(20261202,true,'dungeon');g.run('render=()=>{}');if(depth!==1)g.run(`enterFloor(${depth},false,true)`);
 const s=g.json('({map:state.map,rooms:state.rooms,props:state.props,monsters:state.monsters,biome:state.biome})');
 let camera,best=-Infinity;
 if(biome==='throne'){const room=s.rooms.find(r=>r.isThroneRoom);camera={x:room.x-1,y:room.y-1};}
 else for(let y=1;y<52;y++)for(let x=1;x<78;x++){
  let floors=0,transitions=0;for(let yy=y;yy<y+12;yy++)for(let xx=x;xx<x+18;xx++){if(s.map[yy][xx]===0)floors++;if(s.map[yy][xx]!==s.map[yy][xx+1])transitions++;if(s.map[yy][xx]!==s.map[yy+1][xx])transitions++;}
  if(floors<65||floors>155||s.map[y+6][x+9]!==0)continue;
  const score=transitions-Math.abs(floors-110)*.15;if(score>best){best=score;camera={x,y};}
 }
 const open=[];for(let y=camera.y+2;y<camera.y+10;y++)for(let x=camera.x+2;x<camera.x+16;x++)if(s.map[y][x]===0)open.push({x,y});
 open.sort((a,b)=>(a.x-camera.x-9)**2+(a.y-camera.y-7)**2-((b.x-camera.x-9)**2+(b.y-camera.y-7)**2));
 const hero=open[0],actors=[{...open[Math.min(4,open.length-1)],sprite:'skeleton',scale:2},{...open[Math.min(15,open.length-1)],sprite:biome==='cavern'?'orc':'mage',scale:2}];
 if(biome==='throne'){const king=s.monsters.find(m=>m.isBoss);if(king)actors.push({x:king.x,y:king.y,sprite:'skeletonKing',scale:2.4});}
 const torches=[];for(let y=camera.y;y<camera.y+12;y++)for(let x=camera.x;x<camera.x+18;x++)if(s.map[y][x]===1&&s.map[y+1][x]===0&&torches.every(t=>Math.abs(t.x-x)+Math.abs(t.y-y)>6))torches.push({x,y});
 scenes.push({id:biome,title:biome==='throne'?'Generated depth-50 throne room':`Generated depth ${depth} · ${biome}`,source:'current AB-01 working-tree generation; seed 20261202; review positions staged',depth,biome,map:s.map,rooms:s.rooms,props:s.props,camera,hero,actors,torches:torches.slice(0,3)});
}
const map=Array.from({length:64},()=>Array(96).fill(1));const carve=(x,y,w,h)=>{for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)map[yy][xx]=0;};
carve(2,2,6,5);carve(10,2,6,7);carve(8,4,2,1);carve(2,9,14,1);carve(5,7,1,2);carve(10,8,1,2);carve(8,6,1,5);map[4][4]=1;for(let y=3;y<=6;y++)map[y][12]=1;map[6][11]=1;
const diagnostic={title:'Authored junctions · narrow passages / pillars / corners',source:'authored diagnostic fixture, not a generated floor',depth:1,biome:'crypt',map,rooms:[],props:[],hero:{x:6,y:5},actors:[{x:10,y:7,sprite:'orc',scale:2},{x:14,y:4,sprite:'goblin',scale:2}],torches:[{x:6,y:1},{x:14,y:1}],camera:{x:0,y:0}};
scenes.push({...diagnostic,id:'junctions'});scenes.push({...diagnostic,id:'fractional',title:'Authored junctions · fractional camera / entering strip',camera:{x:.25,y:.375}});
const out={seed:20261202,tileSize:32,zoom:2,viewport:[18,12],note:'Each pair uses one identical fixture; props/actors/torch time/fog/exposure fixed. No runtime game.js is loaded by the preview.',scenes};
fs.writeFileSync(path.join(__dirname,'fixtures.js'),'window.WALL_REVIEW_FIXTURES = '+JSON.stringify(out)+';\n');
const hashes=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js','tests/game.test.cjs'].map(file=>({file,sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex')}));
fs.writeFileSync(path.join(__dirname,'fixture-manifest.json'),JSON.stringify({seed:out.seed,scenes:scenes.map(({id,title,source,camera,hero})=>({id,title,source,camera,hero})),sourceHashes:hashes,fixturesSha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname,'fixtures.js'))).digest('hex')},null,2)+'\n');
console.log('FIXTURES_READY',scenes.length);
