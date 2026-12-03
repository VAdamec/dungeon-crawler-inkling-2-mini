"""Build a separate late-game ZIP from exact runtime and decompressed earned bytes."""
from pathlib import Path
import gzip,hashlib,json,zipfile
ROOT=Path(__file__).resolve().parents[3];OUT=Path(__file__).resolve().parent
RUNTIME=['index.html','style.css','js/art-runtime.js','js/sprites.js','js/game.js']
# id, packaged filename, original report folder, original stem, selection note
SAVES=[
 ('B30A','B30A-approach.json','revised-medusa','42-arrival-30','Wild Boar approach; optional boss'),
 ('B30B','B30B-boar.json','revised-medusa','42-boar-first-sight','Active Wild Boar encounter'),
 ('M40A','M40A-approach.json','revised-medusa','42-arrival-40','Medusa approach; main gate'),
 ('M40B','M40B-medusa.json','revised-medusa','42-medusa-first-sight','Active Medusa encounter'),
 ('K50A','K50A-approach.json','revised-wizard','42-arrival-50','Skeleton King approach; optional throne encounter'),
 ('K50B','K50B-king.json','revised-wizard','42-king-first-sight','Active Skeleton King; ranged pressure and guards'),
 ('W60A','W60A-approach.json','revised-wizard','713-key-first-informed-arrival-60','Wizard approach; main gate'),
 ('W60B','W60B-wizard.json','revised-wizard','713-key-first-informed-wizard-first-sight','Active Wizard; danger immediately after load'),
 ('G80A','G80A-approach.json','revised-golem','42-arrival-80','Golem approach; explore to encounter'),
 ('G80B','G80B-golem.json','revised-golem','42-golem-first-sight','Active Golem; initial HP is below one heavy contact hit'),
 ('D100A','D100A-approach.json','revised-dragon','42-visible81-arrival-100','Dragon floor approach; low MP, not a safe start'),
 ('D100B','D100B-dragon.json','revised-dragon','42-visible81-dragon-first-sight','Active low-MP dragon; contact can defeat a full-health hero'),
 ('G80W','G80W-victory-key-missing.json','revised-golem','713-key-first-informed-golem-defeated','Golem defeated; actual key80 is still missing'),
 ('D79R','D79R-no-potions.json','revised-golem','20261203-baseline-final','Depth79 with zero potions and nearby pressure'),
 ('D81R','D81R-low-mp.json','revised-golem','42-spacing-through80','Depth81 continuation; eight MP and many potions'),
 ('END','END-before-rescue.json','revised-dragon','42-visible81-before-rescue','Already on princess tile after dragon defeat; press Space, ending spoilers'),
]
def sha(b):return hashlib.sha256(b).hexdigest()
def main():
 entries={};runtime=[];saves=[]
 for name in RUNTIME:
  b=(ROOT/name).read_bytes();entries['game/'+name]=b;runtime.append({'file':name,'bytes':len(b),'sha256':sha(b)})
 fingerprint=sha(json.dumps(runtime,sort_keys=True,separators=(',',':')).encode());build_id='human-alpha-revised-late-2026-12-03-'+fingerprint[:12]
 for sid,name,folder,stem,note in SAVES:
  src=ROOT/'docs/reviews'/('2026-12-03-'+folder)/(stem+'.json.gz');compressed=src.read_bytes();data=gzip.decompress(compressed);dto=json.loads(data);r=dto['run'];p=r['player'];f=r['floors'][str(r['depth'])]
  assert r['campaignId']=='milestones-20-v2'and dto['formatVersion']==2 and 30<=r['depth']<=100 and p['hp']>0
  for d,floor in r['floors'].items():
   if int(d)<10:assert not any(m.get('isBoss')for m in floor['monsterSpawns'])and not any(x.get('isArena')for x in floor['rooms'])
  entries['saves/'+name]=data
  saves.append({'id':sid,'file':'saves/'+name,'note':note,'source':str(src.relative_to(ROOT)),'sourceGzipSha256':sha(compressed),'sha256':sha(data),'bytes':len(data),'formatVersion':dto['formatVersion'],'campaignId':r['campaignId'],'depth':r['depth'],'area':r['area'],'level':p['lvl'],'hp':p['hp'],'maxHp':p['maxHp'],'mp':p['mp'],'maxMp':p['maxMp'],'potions':len(r['inventory']),'scrolls':r['townScrolls'],'gold':r['gold'],'weapon':r['equipment']['weapon']['name']if r['equipment']['weapon']else'None','bossDefeated':f['bossDefeated'],'keyCollected':f['floorKey']['collected']if f['floorKey']else None,'princessRescued':f['princess']['rescued']if f['princess']else None})
 cards=['# Late-game save cards','','Read these values before confirming a load. Play resumes immediately; approach saves are not guaranteed safe, and active saves can put you under attack before you react. Use Help to inspect. Choose a separate attempt for each file.','','| File | Depth | Level | HP | MP | Potions | Scrolls | Weapon |','| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |']
 for s in saves:cards.append(f"| `{Path(s['file']).name}` | {s['depth']} | {s['level']} | {s['hp']}/{s['maxHp']} | {s['mp']}/{s['maxMp']} | {s['potions']} | {s['scrolls']} | {s['weapon']} |")
 cards+=['','## Choosing a file','']+[f"- **{s['id']}** — {s['note']}."for s in saves]+['','Approach and active snapshots differ in exploration, positions and supplies. Comparing them is not a matched experiment. Most files are heavily stocked; D79R is the actual zero-potion exception. D81R has little MP but many potions. No file requires a self-imposed spending limit. END skips the combat challenge and spoils the story.','']
 (OUT/'SAVE-CARDS.md').write_text('\n'.join(cards))
 for dest,source in [('START-HERE.md','PLAYER_START.md'),('SCENARIOS.md','SCENARIOS.md'),('HINTS.md','HINTS.md'),('RESULTS.md','RESULTS.md'),('SAVE-CARDS.md','SAVE-CARDS.md')]:entries[dest]=(OUT/source).read_bytes()
 entries['CREDITS.md']=(ROOT/'CREDITS.md').read_bytes();entries['BUILD-ID.txt']=(build_id+'\nRevised late-game human alpha working pack; game label 2.1.0.\nCampaign: milestones-20-v2. Local test pack, not a release.\nNative background/minimize GR-09: UNVERIFIED.\n').encode()
 downloads=OUT/'downloads';downloads.mkdir(exist_ok=True);archive=downloads/'dungeon-crawler-human-alpha-revised-late-2026-12-03.zip';prefix='dungeon-crawler-human-alpha-revised-late-2026-12-03/'
 with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9)as z:
  for n,b in sorted(entries.items()):
   info=zipfile.ZipInfo(prefix+n,(2026,12,3,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16;z.writestr(info,b,compresslevel=9)
 result={'buildId':build_id,'status':'local unreleased revised late human test pack; not a release/publication','gameLabel':'2.1.0','createdDate':'2026-12-03','campaignId':'milestones-20-v2','runtimeFingerprint':fingerprint,'runtime':runtime,'saves':saves,'saveTransformation':'gzip decompression only; exact original JSON bytes, no field/value edits','archive':str(archive.relative_to(ROOT)),'archivePrefix':prefix,'archiveBytes':archive.stat().st_size,'archiveSha256':sha(archive.read_bytes()),'entries':[{'file':n,'bytes':len(b),'sha256':sha(b)}for n,b in sorted(entries.items())],'priorPackPreservation':'both sibling trees and ZIPs hash-pinned unchanged in scope-before.json','sourceLimitations':'Automated earned histories; earlier routing avoided idle rock metadata. Final dragon continuation/walk uses corrected visible-warning controller; does not retroactively certify earlier history or human fairness. See BALANCE_REVIEW.md.','nativeGR09':'unverified'}
 (OUT/'manifest.json').write_text(json.dumps(result,indent=2)+'\n');print(json.dumps({'buildId':build_id,'archive':str(archive),'bytes':archive.stat().st_size,'saves':len(saves)}))
if __name__=='__main__':main()
