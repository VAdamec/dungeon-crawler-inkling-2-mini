"""Final evidence/scope verification; no runtime, save, archive or Git mutation."""
from pathlib import Path
import ast,gzip,hashlib,json,re,subprocess
root=Path(__file__).resolve().parents[3];out=Path(__file__).resolve().parent;sha=lambda b:hashlib.sha256(b).hexdigest();before=json.loads((out/'before-hashes.json').read_text())
for f,h in before.items():
 if f!='tests/game.test.cjs':assert sha((root/f).read_bytes())==h,f
assert {str(f.relative_to(root)):sha(f.read_bytes())for f in sorted((root/'docs/alpha').rglob('*'))if f.is_file()}==json.loads((out/'alpha-before.json').read_text())
git_before=json.loads((out/'git-before.json').read_text());index=subprocess.check_output(['git','diff','--cached','--binary'],cwd=root);head=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip();staging_same=sha(index)==git_before['stagedPatchSha256']
text=(out/'game-tests.txt').read_text();assert 'ℹ tests 399'in text and'ℹ pass 399'in text and'ℹ fail 0'in text
assert 'ℹ pass 4'in(out/'focused.txt').read_text()and'ℹ fail 0'in(out/'focused.txt').read_text();assert 'ℹ pass 33'in(out/'art-tests.txt').read_text()and'ℹ fail 0'in(out/'art-tests.txt').read_text();assert 'ok 'in(out/'bake.txt').read_text()and all(line.endswith(': PASS')for line in(out/'syntax.txt').read_text().splitlines())
s=json.loads((out/'summary.json').read_text());cohort=json.loads((out/'cohort.json').read_text());assert len(s['runs'])==15 and len(s['checkpoints'])==69;assert cohort['initialBaselineDeaths']==3 and cohort['additionalAdaptive200Deaths']==2 and cohort['additional100msDeaths']==6 and cohort['additional100msVictories']==4 and cohort['visibleWarningOnlyVictories']==2
for r in s['runs']:
 assert sha((root/r['source']['file']).read_bytes())==r['source']['sha256'];assert sha((out/r['result']).read_bytes())==r['resultSha256'];assert sha((out/(r['tag']+'-actions.json.gz')).read_bytes())==r['actionsGzipSha256'];assert sha((out/r['controller']).read_bytes())==r['controllerSha256']
for r in s['checkpoints']:
 data=gzip.decompress((out/r['file']).read_bytes());assert sha(data)==r['sha256'];assert json.loads(data)['run']['campaignId']=='milestones-20-v2'
assert len({r['file']for r in s['checkpoints']})==69
for tag in ['42-safety81','42-safety95','42-visible81','42-visible95']:
 dto=json.loads(gzip.decompress((out/(tag+'-before-rescue.json.gz')).read_bytes()));run=dto['run'];assert run['campaignId']=='milestones-20-v2'and run['depth']==100 and run['floors']['100']['floorKey']is None and not run['floors']['100']['princess']['rescued']and'101'not in run['floors'];assert run['player']['hp']>0
 for d in range(1,100):assert run['floors'][str(d)]['floorKey']['collected']and run['floors'][str(d)]['descentRewarded']
 for d in [10,15,20,25,30,40,50,60,80,100]:assert run['floors'][str(d)]['bossDefeated']
 ending=json.loads((out/(tag+'-ending.json')).read_text());walk=json.loads((out/(tag+'-rescue-walk.json')).read_text());assert walk['final']['ending'];assert ending['after']['won']and ending['after']['gold']==ending['before']['gold']+1040 and ending['after']['kills']==ending['before']['kills']and ending['helpFreeze']and ending['restartRejectsStaleCallback'];assert len(ending['samples'])==6
checks=json.loads((out/'save-checks.json').read_text());assert len(checks['rows'])==8
for r in checks['rows']:assert r['exactPublicRoundTrip']and sha((out/r['file']).read_bytes())==r['gzipSha256']
for tag,hp,depth,potions in [('42',320,89,193),('713-informed-rapid',277,98,178),('42-warning-rapid',189,96,359)]:
 fatal=json.loads((out/(tag+'-death-diagnosis.json')).read_text())['fatal'];assert fatal['before']['hp']==hp and fatal['before']['depth']==depth and fatal['before']['potions']==potions and fatal['after']['gameOver']
combat=[];endings=[]
for name in ['browser.json','browser-visible.json','browser-ending.json','browser-ending-visible.json']:
 b=json.loads((out/name).read_text());assert len(b['rows'])==2 and not b['errors']and not b['external']
 for f in b.get('runtime',[]):assert sha((root/f['file']).read_bytes())==f['sha256']
 if 'ending'in name:
  for r in b['rows']:assert r['helpFreeze']and r['oneRescueReward']and r['gameplayFrozen']and r['nativeRafAndInterval']and r['skip']and r['mutePreferenceAcrossRestart']and r['reimportAndRestart']
  endings+=b['rows']
 else:
  for r in b['rows']:
   assert r['outcome']in ['win','death','controller-timeout']and r['clockRngOrRafOverrides']==False
   if 'download'in r:
    dto=json.loads(gzip.decompress((out/r['download']).read_bytes()));assert dto['run']['campaignId']=='milestones-20-v2'and dto['run']['floors']['100']['bossDefeated']
  combat+=b['rows']
assert [r['outcome']for r in combat]==['win','win','controller-timeout','win']
assert len(endings)==4
for f in out.glob('*.py'):ast.parse(f.read_text())
result={'date':'2026-12-03','gameTests':{'passed':399,'failed':0,'newGroups':4,'report':'game-tests.txt'},'artTests':{'passed':33,'failed':0,'report':'art-tests.txt'},'syntax':'syntax.txt','nonWritingBake':'bake.txt','cohort':cohort,'progressionCheckpoints':69,'publicExactFinaleLoads':8,'actualPrincessWalksAndCallbackEndings':4,'browserCombat':{'wins':3,'incomplete90SecondLiveControllerCap':1,'deaths':0,'reports':['browser.json','browser-visible.json']},'browserFullAndSkipEndings':{'passed':4,'reports':['browser-ending.json','browser-ending-visible.json']},'controllerLimitation':'Pre-visible variants route around idle rock metadata. Final controller-visible.js removes this shortcut for its81/95 continuations and rescue walks; does not retroactively certify parent histories or human fairness.','runtimeUnchangedAgainstBefore':{f:h for f,h in before.items()if f!='tests/game.test.cjs'},'testSourceSha256':sha((root/'tests/game.test.cjs').read_bytes()),'bothAlphaTreesUnchanged':True,'git':{'stagingUnchanged':staging_same,'headUnchanged':head==git_before['head'],'head':head,'agentIndexOrCommitWrites':False},'oldExternalSmoke':'absent; not claimed run','nativeGR09':'unverified','remaining':['No successful200ms route in this evidence; human normal-rate/warning/combined-threat/one-hit dragon/scarce-supply/healer/melee/economy acceptance','Live visible81 browser combat cap remains incomplete','Separately requested late alpha extension can use actual final-controller files with inherited lineage/active-load limits','Native file/OS chooser/second engine/physical controls/listening/final-art/full human campaign acceptance'],'agentCommitsOrPublishing':False}
(out/'verification.json').write_text(json.dumps(result,indent=2)+'\n')
paths=[out/'README.md',root/'tasks.md',root/'handover.md',root/'DOCUMENTATION.md',root/'agents.md'];count=0
for p in paths:
 for target in re.findall(r'(?<!!)\[[^\]]+\]\(([^)]+)\)',p.read_text()):
  target=target.split('#',1)[0]
  if not target or'://'in target:continue
  assert(p.parent/target).exists(),(str(p),target)
  count+=1
subprocess.run(['git','diff','--check'],cwd=root,check=True)
print('REVISED_DRAGON_FINAL_SCOPE_OK',count,'links;399 game +33 art;runtime/alpha unchanged;staging unchanged:',staging_same)
