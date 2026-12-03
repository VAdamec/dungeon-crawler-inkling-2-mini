"""Build the separate revised human ZIP; copy game and decompress earned bytes only."""
from pathlib import Path
import gzip,hashlib,json,zipfile
ROOT=Path(__file__).resolve().parents[3];OUT=Path(__file__).resolve().parent
RUNTIME=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js']
SOURCE='docs/reviews/2026-12-03-earned-early/'
SAVES=[
 ('START','START-town.json','42-start','Town start; no recruited companion or dungeon exploration yet'),
 ('H10A','H10A-approach.json','42-arrival-10','Hydra approach; new floor, living optional boss'),
 ('H10B','H10B-hydra.json','42-hydra-first-sight','Active Hydra encounter'),
 ('H10K','H10K-alternate.json','713-key-first-hydra-first-sight','Alternate earned Hydra encounter; different map/history, fewer stored potions'),
 ('C15A','C15A-approach.json','42-arrival-15','Cook approach; new floor, living optional boss'),
 ('C15B','C15B-cook.json','42-cook-first-sight','Active Cook encounter'),
 ('M20A','M20A-approach.json','42-arrival-20','Mimic approach; new floor, living main boss'),
 ('M20B','M20B-mimic.json','42-mimic-first-sight','Active Mimic encounter'),
 ('B25A','B25A-approach.json','42-arrival-25','Bartender approach; new floor, living optional boss'),
 ('B25B','B25B-bartender.json','42-bartender-first-sight','Active Bartender encounter'),
 ('B25K','B25K-alternate.json','713-key-first-bartender-first-sight','Alternate earned Bartender encounter; different map/history, fewer stored potions'),
 ('B25W','B25W-victory.json','713-key-first-bartender-defeated','Bartender defeated; real floor25 key still missing'),
 ('D26','D26-continuation.json','42-key-first-cart-aware-through25','Earned arrival26; all prior25 keys/descent flags and four victories retained'),
]
def sha(b):return hashlib.sha256(b).hexdigest()
def main():
 entries={};runtime=[];saves=[]
 for name in RUNTIME:
  b=(ROOT/name).read_bytes();entries['game/'+name]=b;runtime.append({'file':name,'bytes':len(b),'sha256':sha(b)})
 fingerprint=sha(json.dumps(runtime,sort_keys=True,separators=(',',':')).encode());build_id='human-alpha-revised-2026-12-03-'+fingerprint[:12]
 for sid,name,source,note in SAVES:
  src=ROOT/(SOURCE+source+'.json.gz');compressed=src.read_bytes();data=gzip.decompress(compressed);dto=json.loads(data);r=dto['run'];p=r['player'];f=r['floors'][str(r['depth'])]
  assert r['campaignId']=='milestones-20-v2'and dto['formatVersion']==2 and r['depth']<=26
  for d,floor in r['floors'].items():
   if int(d)<10:assert not any(m.get('isBoss')for m in floor['monsterSpawns'])and not any(x.get('isArena')for x in floor['rooms'])
  entries['saves/'+name]=data
  saves.append({'id':sid,'file':'saves/'+name,'note':note,'source':str(src.relative_to(ROOT)),'sourceGzipSha256':sha(compressed),'sha256':sha(data),'bytes':len(data),'formatVersion':dto['formatVersion'],'campaignId':r['campaignId'],'depth':r['depth'],'area':r['area'],'level':p['lvl'],'hp':p['hp'],'maxHp':p['maxHp'],'mp':p['mp'],'maxMp':p['maxMp'],'potions':len(r['inventory']),'scrolls':r['townScrolls'],'weapon':r['equipment']['weapon']['name']if r['equipment']['weapon']else'None','bossDefeated':f['bossDefeated'],'keyCollected':f['floorKey']['collected']if f['floorKey']else None})
 cards=['# Save cards — revised early campaign','','All files use the revised schedule: no boss before Hydra10, Cook15, Mimic20 and Bartender25. Stored values below can change immediately after confirming a load. An approach file is a different snapshot from its active-fight alternative.','','| File | Depth / area | Hero level | HP | MP | Potions | Scrolls | Weapon |','| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |']
 for s in saves:cards.append(f"| `{Path(s['file']).name}` | {s['depth']} / {s['area']} | {s['level']} | {s['hp']}/{s['maxHp']} | {s['mp']}/{s['maxMp']} | {s['potions']} | {s['scrolls']} | {s['weapon']} |")
 cards+=['','## Which file to choose','']+[f"- **{s['id']}** — {s['note']}."for s in saves]+['','The alternate H10K/B25K files have fewer potions than H10B/B25B, but still have substantial supplies. They also have different maps, stats and history; do not treat them as matched experiments or naturally scarce inventories. B25W is a separate victory snapshot, not the result of your own B25B attempt. D26 starts a separate continuation. No ending or late-boss checkpoint is included.','']
 (OUT/'SAVE-CARDS.md').write_text('\n'.join(cards))
 for dest,source in [('START-HERE.md','PLAYER_START.md'),('SCENARIOS.md','SCENARIOS.md'),('HINTS.md','HINTS.md'),('RESULTS.md','RESULTS.md'),('SAVE-CARDS.md','SAVE-CARDS.md')]:entries[dest]=(OUT/source).read_bytes()
 entries['CREDITS.md']=(ROOT/'CREDITS.md').read_bytes()
 entries['BUILD-ID.txt']=(build_id+'\nRevised earned early-campaign human alpha working build, game label 2.1.0.\nCampaign: milestones-20-v2. Local test pack, not a release.\nBackground/minimize (GR-09): UNVERIFIED.\n').encode()
 downloads=OUT/'downloads';downloads.mkdir(exist_ok=True);archive=downloads/'dungeon-crawler-human-alpha-revised-2026-12-03.zip';prefix='dungeon-crawler-human-alpha-revised-2026-12-03/'
 with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9)as z:
  for n,b in sorted(entries.items()):
   info=zipfile.ZipInfo(prefix+n,(2026,12,3,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16;z.writestr(info,b,compresslevel=9)
 result={'buildId':build_id,'status':'local unreleased revised early human test pack; not a release/publication','gameLabel':'2.1.0','createdDate':'2026-12-03','campaignId':'milestones-20-v2','runtimeFingerprint':fingerprint,'runtime':runtime,'saves':saves,'saveTransformation':'gzip decompression only; exact original JSON bytes, no field/value edits','archive':str(archive.relative_to(ROOT)),'archivePrefix':prefix,'archiveBytes':archive.stat().st_size,'archiveSha256':sha(archive.read_bytes()),'entries':[{'file':n,'bytes':len(b),'sha256':sha(b)}for n,b in sorted(entries.items())],'originalPackPreservation':'separate sibling folder and ZIP; original tree hash-pinned unchanged','nativeGR09':'unverified'}
 (OUT/'manifest.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({'buildId':build_id,'archive':str(archive),'bytes':archive.stat().st_size,'saves':len(saves)}))
if __name__=='__main__':main()
