"""Build a local human-test ZIP. Copies runtime; never modifies game/saved values."""
from pathlib import Path
import gzip, hashlib, json, re, tempfile, zipfile
ROOT=Path(__file__).resolve().parents[3]
OUT=Path(__file__).resolve().parent
RUNTIME=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js']
SAVES=[
 ('M40','M40-medusa.json','2026-12-02-natural-medusa/42-medusa-first-sight.json.gz','Active Medusa encounter'),
 ('K50A','K50A-approach.json','2026-12-02-natural-wizard/713-arrival-50.json.gz','King approach; unexplored floor'),
 ('K50B','K50B-king.json','2026-12-02-natural-wizard/713-risk-aware-king-first-sight.json.gz','Active King encounter'),
 ('W60','W60-wizard.json','2026-12-02-natural-wizard/42-wizard-first-sight.json.gz','Active Dark Wizard encounter'),
 ('G80A','G80A-approach.json','2026-12-02-natural-golem/20261202-arrival-80.json.gz','Golem approach; unexplored floor'),
 ('G80B','G80B-golem.json','2026-12-02-natural-golem/20261202-golem-first-sight.json.gz','Active Golem encounter'),
 ('D100A','D100A-approach.json','2026-12-02-natural-dragon/42-key-first-rapid-arrival-100.json.gz','Dragon approach/return; explored terrain'),
 ('D100B','D100B-dragon.json','2026-12-02-natural-dragon/42-key-first-rapid-dragon-first-sight.json.gz','Active dragon encounter; twelve potions'),
 ('E100','E100-princess.json','2026-12-02-natural-dragon/42-key-first-rapid-before-rescue.json.gz','Dragon defeated; hero on princess tile before rescue'),
]
def sha(b):return hashlib.sha256(b).hexdigest()
def main():
 entries={};runtime=[];saves=[]
 for name in RUNTIME:
  data=(ROOT/name).read_bytes();entries['game/'+name]=data;runtime.append({'file':name,'bytes':len(data),'sha256':sha(data)})
 fingerprint=sha(json.dumps(runtime,sort_keys=True,separators=(',',':')).encode());build_id='human-alpha-2026-12-03-'+fingerprint[:12]
 for sid,name,source,note in SAVES:
  src=ROOT/'docs/reviews'/source;compressed=src.read_bytes();data=gzip.decompress(compressed);dto=json.loads(data);run=dto['run'];p=run['player'];f=run['floors'][str(run['depth'])]
  assert run['campaignId']=='milestones-20-v1'
  if f.get('princess'):assert not f['princess']['rescued']
  entries['saves/'+name]=data
  saves.append({'id':sid,'file':'saves/'+name,'note':note,'source':str(src.relative_to(ROOT)),'sourceGzipSha256':sha(compressed),'sha256':sha(data),'bytes':len(data),'formatVersion':dto['formatVersion'],'campaignId':run['campaignId'],'depth':run['depth'],'level':p['lvl'],'hp':p['hp'],'maxHp':p['maxHp'],'mp':p['mp'],'maxMp':p['maxMp'],'potions':len(run['inventory']),'scrolls':run['townScrolls'],'weapon':run['equipment']['weapon']['name'],'bossDefeated':f['bossDefeated'],'princessRescued':f['princess']['rescued'] if f.get('princess') else None})
 for dest,source in [('START-HERE.md','PLAYER_START.md'),('SCENARIOS.md','SCENARIOS.md'),('HINTS.md','HINTS.md'),('RESULTS.md','RESULTS.md'),('SAVE-CARDS.md','SAVE-CARDS.md')]:entries[dest]=(OUT/source).read_bytes()
 entries['CREDITS.md']=(ROOT/'CREDITS.md').read_bytes()
 entries['BUILD-ID.txt']=(build_id+'\nUnreleased human alpha working build, game label 2.1.0.\nBackground/minimize (GR-09): UNVERIFIED.\n').encode()
 downloads=OUT/'downloads';downloads.mkdir(exist_ok=True);archive=downloads/'dungeon-crawler-human-alpha-2026-12-03.zip'
 with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9)as z:
  for name,data in sorted(entries.items()):
   info=zipfile.ZipInfo('dungeon-crawler-human-alpha-2026-12-03/'+name,(2026,12,3,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16;z.writestr(info,data,compresslevel=9)
 result={'buildId':build_id,'status':'local unreleased human test pack; not a release/publication','gameLabel':'2.1.0','createdDate':'2026-12-03','runtimeFingerprint':fingerprint,'runtime':runtime,'saves':saves,'saveTransformation':'gzip decompression only; exact original JSON bytes, no field/value edits','archive':str(archive.relative_to(ROOT)),'archiveBytes':archive.stat().st_size,'archiveSha256':sha(archive.read_bytes()),'entries':[{'file':n,'bytes':len(b),'sha256':sha(b)}for n,b in sorted(entries.items())],'nativeGR09':'unverified'}
 (OUT/'manifest.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({'buildId':build_id,'archive':str(archive),'bytes':archive.stat().st_size,'saves':len(saves)}))
if __name__=='__main__':main()
