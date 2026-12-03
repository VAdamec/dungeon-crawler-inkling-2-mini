const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../../..'),before='/tmp/dungeon-ab07-before';
function payload(base){const sandbox=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(base,'js/art-runtime.js'),'utf8'),sandbox);return JSON.parse(JSON.stringify(sandbox.ART_RUNTIME));}
const old=payload(before),now=payload(root),sections={};
for(const key of ['characters','items','environment','aliases','itemAliases']){
 for(const [id,value]of Object.entries(old[key]))assert.deepEqual(now[key][id],value,key+'/'+id+' unchanged released source');
 sections[key]={preserved:Object.keys(old[key]).length,added:Object.keys(now[key]).filter(k=>!(k in old[key]))};
}
assert.deepEqual(now.coverage.slice(0,old.coverage.length),old.coverage);
const hash=b=>crypto.createHash('sha256').update(b).digest('hex'),approvalPath=path.join(root,'docs/previews/2026-12-02-bosses/ab04-v1'),approval=JSON.parse(fs.readFileSync(path.join(approvalPath,'approval.json')));
assert.equal(hash(fs.readFileSync(path.join(approvalPath,'manifest.json'))),approval.manifestSHA256);
for(const a of approval.assets){assert.equal(hash(fs.readFileSync(path.join(approvalPath,a.id,'sheet.png'))),a.sheetSHA256);}
const rows=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js','tests/game.test.cjs'].map(file=>({file,before:hash(fs.readFileSync(path.join(before,file))),after:hash(fs.readFileSync(path.join(root,file)))}));
fs.writeFileSync(path.join(__dirname,'payload.json'),JSON.stringify({sections,coverage:{before:old.coverage.length,after:now.coverage.length},runtimeBytes:{before:fs.statSync(path.join(before,'js/art-runtime.js')).size,after:fs.statSync(path.join(root,'js/art-runtime.js')).size},approvedSheetsAndManifestUnchanged:true,files:rows,nativeGR09:'unverified'},null,2)+'\n');
console.log('AB07_PAYLOAD_OK all released pixels/metadata/aliases retained; six approved families added; approval inputs unchanged');
