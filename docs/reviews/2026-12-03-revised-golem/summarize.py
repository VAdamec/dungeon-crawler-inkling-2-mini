from pathlib import Path
import collections,gzip,hashlib,json
p=Path(__file__).resolve().parent
rows=[];runs=[];checkpoints=[]
for f in sorted(p.glob('*-result.json')):
 d=json.loads(f.read_text());a=json.loads(gzip.decompress((p/(d['tag']+'-actions.json.gz')).read_bytes()));assert len(a)==d['actions']
 controller=d.get('controller','controller.js')
 runs.append({'tag':d['tag'],'seed':d['seed'],'policy':d['policy'],'outcome':d['outcome'],'actions':len(a),'won':d['won'],'finalHp':d['final']['hp'],'finalPotions':d['final']['potions'],'continuationActiveMinutes':round((d['final']['activeTime']-d['checkpoints'][0]['activeTime'])/60,2),'source':d['source'],'cohort':('baseline61 continuation' if d['source']['startDepth']==61 else 'spacing branch' if d['source']['startDepth']==80 else 'depleted recovery branch'),'controller':controller,'controllerSha256':hashlib.sha256((p/controller).read_bytes()).hexdigest(),'result':f.name,'resultSha256':hashlib.sha256(f.read_bytes()).hexdigest(),'actionsGzipSha256':hashlib.sha256((p/(d['tag']+'-actions.json.gz')).read_bytes()).hexdigest()})
 for cp in d['checkpoints']:
  data=gzip.decompress((p/cp['file']).read_bytes());dto=json.loads(data);assert dto['run']['campaignId']=='milestones-20-v2'
  checkpoints.append({'tag':d['tag'],'label':cp['label'],'file':cp['file'],'sha256':hashlib.sha256(data).hexdigest(),'depth':dto['run']['depth']})
 for name,depth in [('golem',80)]:
  sight=next((x for x in d['checkpoints']if x['label']==name+'-first-sight'),None);win=next((x for x in d['checkpoints']if x['label']==name+'-defeated'),None)
  if not sight:continue
  counts=collections.Counter(x['key'].lower()for x in a[sight['step']:win['step']if win else len(a)]if x['kind']=='key')
  rows.append({'tag':d['tag'],'boss':name,'depth':depth,'level':sight['level'],'hp':sight['hp'],'maxHp':sight['maxHp'],'mp':sight['mp'],'maxMp':sight['maxMp'],'potions':sight['potions'],'scrolls':sight['scrolls'],'atk':sight['atk'],'def':sight['def'],'equipment':{k:v['name']if v else None for k,v in sight['equipment'].items()},'spells':sight['spells'],'outcome':'defeated'if win else d['outcome'],'keysAfterSight':dict(counts),'segmentInputs':win['step']-sight['step']if win else None,'segmentActiveSeconds':round(win['activeTime']-sight['activeTime'],2)if win else None,'endHp':win['hp']if win else None,'endMp':win['mp']if win else None,'endPotions':win['potions']if win else None,'firstSight':sight['file'],'defeated':win['file']if win else None})
initial=[r for r in runs if r['cohort']=='baseline61 continuation'];assert len(initial)==5
(p/'cohort.json').write_text(json.dumps({'baselineRuns':len(initial),'baselineVictories':sum(r['outcome']=='golem-defeated' for r in initial),'baselineDeaths':sum(r['outcome']=='death' for r in initial),'baselineStalls':sum(r['outcome']=='controller-stuck' for r in initial),'separateDepletedRecoveryBranches':sum(r['cohort']=='depleted recovery branch' for r in runs),'separateSpacingBranches':sum(r['cohort']=='spacing branch' for r in runs),'initialObserverFailure':'20261203-initial-harness.txt; same-seed recapture with town-stairs observer guard and unique checkpoint filenames only; not another independent game attempt','nativeGR09':'unverified'},indent=2)+'\n')
(p/'summary.json').write_text(json.dumps({'runs':runs,'encounters':rows,'checkpoints':checkpoints,'scope':'Sight-to-defeat segments may include exploration/ordinary fights, not isolated boss TTK; H counts differ from net inventory changes. Every continuation loads a genuine revised61/79/80 save; receiver RNG restarts. No human win-rate claim.','nativeGR09':'unverified'},indent=2)+'\n')
print('REVISED_GOLEM_SUMMARY',len(runs),'runs,',len(rows),'encounters,',len(checkpoints),'checkpoints')
for r in runs:print(r['tag'],r['outcome'],r['won'])
