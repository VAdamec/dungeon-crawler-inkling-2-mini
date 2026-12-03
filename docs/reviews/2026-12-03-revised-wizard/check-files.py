"""Final scope/evidence check; no game, save, index or archive mutation."""
from pathlib import Path
import ast,gzip,hashlib,json,re,subprocess
root=Path(__file__).resolve().parents[3];out=Path(__file__).resolve().parent;sha=lambda b:hashlib.sha256(b).hexdigest()
before=json.loads((out/'before-hashes.json').read_text())
for f,h in before.items():
 if f!='tests/game.test.cjs':assert sha((root/f).read_bytes())==h,f
assert {str(f.relative_to(root)):sha(f.read_bytes())for f in sorted((root/'docs/alpha').rglob('*'))if f.is_file()}==json.loads((out/'alpha-before.json').read_text())
git_before=json.loads((out/'git-before.json').read_text());index=subprocess.check_output(['git','diff','--cached','--binary'],cwd=root);head=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip();staging_same=sha(index)==git_before['stagedPatchSha256']
text=(out/'game-tests.txt').read_text();assert 'ℹ tests 392'in text and'ℹ pass 392'in text and'ℹ fail 0'in text
assert 'ℹ pass 33'in(out/'art-tests.txt').read_text()and'ℹ fail 0'in(out/'art-tests.txt').read_text()
s=json.loads((out/'summary.json').read_text());c=json.loads((out/'cohort.json').read_text());assert len(s['runs'])==6 and len(s['encounters'])==10 and len(s['checkpoints'])==72;assert c['initialRuns']==5 and c['initialVictories']==4 and c['initialDeaths']==1 and c['separateInformedReplays']==1
for r in s['runs']:
 assert sha((root/r['source']['file']).read_bytes())==r['source']['gzipSha256'];assert sha((out/r['result']).read_bytes())==r['resultSha256'];assert sha((out/(r['tag']+'-actions.json.gz')).read_bytes())==r['actionsGzipSha256'];assert sha((out/r['controller']).read_bytes())==r['controllerSha256']
for r in s['checkpoints']:
 data=gzip.decompress((out/r['file']).read_bytes());assert sha(data)==r['sha256'];assert json.loads(data)['run']['campaignId']=='milestones-20-v2'
for name,h in json.loads((out/'initial-partial-hashes.json').read_text()).items():
 assert sha((out/name).read_bytes())==h;assert gzip.decompress((out/name).read_bytes())==gzip.decompress((out/name.replace('713-key-first-','713-key-first-baseline-',1)).read_bytes())
fatal=json.loads((out/'death-diagnosis.json').read_text())['fatal'];assert fatal['before']['hp']==200 and fatal['before']['potions']==222 and fatal['before']['bossDistance']==5 and not fatal['before']['bossVisible']and fatal['after']['gameOver']
sword=json.loads((out/'sword.json').read_text());assert sword['price']==131 and sword['final']['bossDefeated']and sword['arrival']['mp']==sword['final']['mp']==108
browser=json.loads((out/'browser.json').read_text());assert len(browser['rows'])==4 and all(r['outcome']=='win'for r in browser['rows']);assert not browser['errors']and not browser['external']
for f in browser['runtime']:assert sha((root/f['file']).read_bytes())==f['sha256']
exits=json.loads((out/'exit60.json').read_text());assert len(exits['rows'])==5 and all(r['outcome']=='reached61'for r in exits['rows'])
for r in exits['rows']:
 run=json.loads(gzip.decompress((out/r['file']).read_bytes()))['run'];assert run['campaignId']=='milestones-20-v2'and run['depth']==61
 for d in range(1,61):assert run['floors'][str(d)]['floorKey']['collected']and run['floors'][str(d)]['descentRewarded']
 for d in [10,15,20,25,30,40,50,60]:assert run['floors'][str(d)]['bossDefeated']
for f in out.glob('*.py'):ast.parse(f.read_text())
result={'date':'2026-12-03','gameTests':{'passed':392,'failed':0,'newGroups':4,'report':'game-tests.txt'},'artTests':{'passed':33,'failed':0,'report':'art-tests.txt'},'syntax':'syntax.txt','nonWritingBake':'bake.txt','cohort':c,'reportLinkedCheckpoints':72,'originalPartialSnapshotsUnchangedAndBaselineRecaptureExact':True,'deathDiagnosis':'death-diagnosis.json','paidSwordMelee':'sword.json','realKey60ExitsTo61':5,'browser':'browser.json','runtimeUnchangedAgainstBefore':{f:h for f,h in before.items()if f!='tests/game.test.cjs'},'testSourceSha256':sha((root/'tests/game.test.cjs').read_bytes()),'bothAlphaTreesUnchanged':True,'git':{'stagingUnchanged':staging_same,'headUnchanged':head==git_before['head'],'head':head,'agentIndexOrCommitWrites':False},'oldExternalSmoke':'absent; not claimed run','nativeGR09':'unverified','remaining':['Human King warnings/mixed-foe/threshold/input fairness and Wizard low-HP/melee/scarce-supply balance','Future separately identified pack may add revised50/60 files','Later revised Golem80 and full100-floor earned progression','Native file/OS chooser/second engine/physical controls/listening/final-art/full human campaign acceptance'],'agentCommitsOrPublishing':False}
(out/'verification.json').write_text(json.dumps(result,indent=2)+'\n')
paths=[out/'README.md',root/'tasks.md',root/'handover.md',root/'DOCUMENTATION.md',root/'agents.md'];count=0
for p in paths:
 for target in re.findall(r'(?<!!)\[[^\]]+\]\(([^)]+)\)',p.read_text()):
  target=target.split('#',1)[0]
  if not target or'://'in target:continue
  assert(p.parent/target).exists(),(str(p),target)
  count+=1
subprocess.run(['git','diff','--check'],cwd=root,check=True)
print('REVISED_WIZARD_FINAL_SCOPE_OK',count,'links;392 game +33 art;runtime/alpha unchanged;staging unchanged:',staging_same)
