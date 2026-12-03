// Development-only mechanical export of image_gen sources. No artwork drawing.
// Crops source cells, uses one proportional nearest-neighbour scale per family,
// fixes anchors and packs transparent PNGs. Never writes runtime files/payload.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {decodePNG,encodePNG,bounds}=require('../../2026-11-25-0x72/prepare-knight.cjs');
const dir=__dirname,hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const directions=['front','back','left','right'],poses=['idle','walk-a','walk-pass','walk-b','cast','defeat'];
const specs=[
 {id:'medusa',kind:'boss',cols:6,rows:4,size:128,w:104,h:96,anchor:[64,116],worldScale:2},
 {id:'darkWizard',kind:'boss',cols:6,rows:4,size:128,w:104,h:96,anchor:[64,116],worldScale:2},
 {id:'golem',kind:'boss',cols:6,rows:4,size:128,w:120,h:108,anchor:[64,118],worldScale:2},
 {id:'petrifiedHero',kind:'status',cols:2,rows:2,size:64,w:46,h:48,anchor:[32,56],worldScale:2},
 {id:'freezeAura',kind:'effect',cols:2,rows:2,size:128,w:100,h:64,anchor:[64,64],worldScale:1,source:'revision-v2-source.png'},
 {id:'magicDissipation',kind:'effect',cols:2,rows:2,size:64,w:48,h:48,anchor:[32,32],worldScale:1}
];
function prepare(spec){
 const folder=path.join(dir,spec.id),filename=spec.source||'generated-source.png',bytes=fs.readFileSync(path.join(folder,filename)),src=decodePNG(bytes),cells=[];
 for(let row=0;row<spec.rows;row++)for(let col=0;col<spec.cols;col++){
  const x0=Math.round(col*src.w/spec.cols),x1=Math.round((col+1)*src.w/spec.cols),y0=Math.round(row*src.h/spec.rows),y1=Math.round((row+1)*src.h/spec.rows),w=x1-x0,h=y1-y0,data=Buffer.alloc(w*h*4);
  for(let y=0;y<h;y++)src.data.copy(data,y*w*4,((y+y0)*src.w+x0)*4,((y+y0)*src.w+x1)*4);
  const b=bounds(data,w,h);
  if(b.x<2||b.y<2||b.x+b.width>w-2||b.y+b.height>h-2)throw Error('Source touches cell edge '+spec.id+':'+row+':'+col+JSON.stringify(b));
  const anchor=spec.kind==='effect'?[w/2,h/2]:[w/2,b.y+b.height];
  cells.push({row,col,w,h,data,b,anchor,sourceCell:[x0,y0,w,h]});
 }
 const maxW=Math.max(...cells.map(f=>f.b.width)),maxH=Math.max(...cells.map(f=>f.b.height));
 let scale=Math.min(spec.w/maxW,spec.h/maxH);
 for(const c of cells){const [ax,ay]=c.anchor,b=c.b;scale=Math.min(scale,(spec.anchor[0]-4)/Math.max(1,ax-b.x),(spec.size-spec.anchor[0]-4)/Math.max(1,b.x+b.width-ax),(spec.anchor[1]-4)/Math.max(1,ay-b.y),(spec.size-spec.anchor[1]-4)/Math.max(1,b.y+b.height-ay));}
 const sheetW=spec.size*spec.cols,sheetH=spec.size*spec.rows,sheet=Buffer.alloc(sheetW*sheetH*4),frames=[];
 fs.mkdirSync(path.join(folder,'frames'),{recursive:true});
 for(const c of cells){
  const data=Buffer.alloc(spec.size*spec.size*4);
  for(let y=0;y<spec.size;y++)for(let x=0;x<spec.size;x++){
   const sx=Math.floor(c.anchor[0]+(x+.5-spec.anchor[0])/scale),sy=Math.floor(c.anchor[1]+(y+.5-spec.anchor[1])/scale);if(sx<0||sy<0||sx>=c.w||sy>=c.h)continue;
   const from=(sy*c.w+sx)*4,to=(y*spec.size+x)*4;if(c.data[from+3]<64)continue;c.data.copy(data,to,from,from+4);
  }
  const direction=spec.kind==='boss'?directions[c.row]:spec.kind==='status'?directions[c.row*2+c.col]:'none',pose=spec.kind==='boss'?poses[c.col]:spec.kind==='status'?'frozen':'effect-'+(c.row*2+c.col),name=direction+'-'+pose+'.png',b=bounds(data,spec.size,spec.size);
  if(b.x<3||b.y<3||b.x+b.width>spec.size-3||b.y+b.height>spec.size-3)throw Error('Export clips '+spec.id+':'+name);
  fs.writeFileSync(path.join(folder,'frames',name),encodePNG(spec.size,spec.size,data));
  for(let y=0;y<spec.size;y++)data.copy(sheet,((c.row*spec.size+y)*sheetW+c.col*spec.size)*4,y*spec.size*4,(y+1)*spec.size*4);
  frames.push({direction,pose,frame:spec.kind==='boss'?c.col:spec.kind==='status'?0:c.row*2+c.col,crop:[c.col*spec.size,c.row*spec.size,spec.size,spec.size],anchor:spec.anchor,bounds:b,file:'frames/'+name,rgbaSHA256:hash(data),sourceCell:c.sourceCell,sourceBounds:c.b,sourceAnchor:c.anchor});
 }
 const union={x:Math.min(...frames.map(f=>f.bounds.x)),y:Math.min(...frames.map(f=>f.bounds.y))};union.width=Math.max(...frames.map(f=>f.bounds.x+f.bounds.width))-union.x;union.height=Math.max(...frames.map(f=>f.bounds.y+f.bounds.height))-union.y;
 const sheetBytes=encodePNG(sheetW,sheetH,sheet);fs.writeFileSync(path.join(folder,'sheet.png'),sheetBytes);
 const references=(spec.kind==='boss'?['../user-boss-reference.jpeg','../../2026-11-25-0x72/knight-reference-v1/walk-sheet.png']:spec.kind==='status'?['../../2026-11-25-0x72/knight-reference-v1/walk-sheet.png']:[]).map(file=>({file,sha256:hash(fs.readFileSync(path.join(dir,file)))}));
 const manifest={...spec,scope:'preview-only candidate; awaiting visual review',density:2,generator:'built-in image_gen',promptFile:spec.id==='freezeAura'?'revision-v2-prompt.md':'prompt.md',references,sourceFile:filename,sourceSHA256:hash(bytes),sourceSize:[src.w,src.h],sheet:spec.id+'/sheet.png',sheetSHA256:hash(sheetBytes),cellSize:[spec.size,spec.size],sheetSize:[sheetW,sheetH],alphaCutoff:64,sharedScale:scale,union,frames,
  sequences:spec.kind==='boss'?{idle:[0],walk:[0,1,2,3],cast:[0,4,0],intro:[0,4],defeat:[0,5]}:spec.kind==='status'?{frozen:[0]}:{effect:[0,1,2,3]}};
 fs.writeFileSync(path.join(folder,'manifest.json'),JSON.stringify(manifest,null,2)+'\n');return manifest;
}
function run(){const assets=specs.map(prepare),collection={version:1,scope:'AB-04 preview only',nativeGR09:'unverified',assets,aliases:{wizard:'darkWizard',golemRubble:{asset:'golem',pose:'defeat'}},runtimeIntegration:false};
 fs.writeFileSync(path.join(dir,'manifest.json'),JSON.stringify(collection,null,2)+'\n');fs.writeFileSync(path.join(dir,'data.js'),'// Preview only. Never loaded by the game.\nwindow.AB04_ART='+JSON.stringify(collection)+';\n');console.log('AB04_EXPORT_OK',assets.length,'families',assets.reduce((n,a)=>n+a.frames.length,0),'frames');return collection;}
if(require.main===module)run();module.exports={run,specs};
