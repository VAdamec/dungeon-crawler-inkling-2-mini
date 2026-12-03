"""Final evidence/scope verification. Does not mutate runtime, saves, index or archives."""
from pathlib import Path
import ast,gzip,hashlib,json,re,subprocess
root=Path(__file__).resolve().parents[3];out=Path(__file__).resolve().parent
sha=lambda b:hashlib.sha256(b).hexdigest()
before=json.loads((out/'before-hashes.json').read_text())
for f,h in before.items():
 if f!='tests/game.test.cjs':assert sha((root/f).read_bytes())==h,f
assert {str(f.relative_to(root)):sha(f.read_bytes())for f in sorted((root/'docs/alpha').rglob('*'))if f.is_file()}==json.loads((out/'alpha-before.json').read_text())
git_before=json.loads((out/'git-before.json').read_text());index=subprocess.check_output(['git','diff','--cached','--binary'],cwd=root);head=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip();staging_same=sha(index)==git_before['stagedPatchSha256']
text=(out/'game-tests.txt').read_text();assert 'ℹ tests 395'in text and'ℹ pass 395'in text and'ℹ fail 0'in text
assert 'ℹ pass 3'in(out/'focused.txt').read_text()and'ℹ fail 0'in(out/'focused.txt').read_text()
assert 'ℹ pass 33'in(out/'art-tests.txt').read_text()and'ℹ fail 0'in(out/'art-tests.txt').read_text()
assert 'ok 'in(out/'bake.txt').read_text()and'FAIL'not in(out/'syntax.txt').read_text()
s=json.loads((out/'summary.json').read_text());c=json.loads((out/'cohort.json').read_text());assert len(s['runs'])==7 and len(s['encounters'])==4 and len(s['checkpoints'])==70
assert c['baselineRuns']==5 and c['baselineVictories']==2 and c['baselineDeaths']==2 and c['baselineStalls']==1 and c['separateSpacingBranches']==1 and c['separateDepletedRecoveryBranches']==1
for r in s['runs']:
 assert sha((root/r['source']['file']).read_bytes())==r['source']['gzipSha256'];assert sha((out/r['result']).read_bytes())==r['resultSha256'];assert sha((out/(r['tag']+'-actions.json.gz')).read_bytes())==r['actionsGzipSha256'];assert sha((out/r['controller']).read_bytes())==r['controllerSha256']
for r in s['checkpoints']:
 data=gzip.decompress((out/r['file']).read_bytes());assert sha(data)==r['sha256'];assert json.loads(data)['run']['campaignId']=='milestones-20-v2'
for r in json.loads((out/'observer-recapture.json').read_text())['rows']:
 b=(out/r['original']).read_bytes();assert sha(b)==r['originalGzipSha256'];assert all(gzip.decompress(b)==gzip.decompress((out/m).read_bytes())for m in r['byteIdenticalRecapture']);assert r['byteIdenticalRecapture']
for tag,hp,depth,potions in [('713',259,80,323),('42-key-first-cart-aware',148,73,229)]:
 fatal=json.loads((out/(tag+'-death-diagnosis.json')).read_text())['fatal'];assert fatal['before']['hp']==hp and fatal['before']['depth']==depth and fatal['before']['potions']==potions and fatal['after']['gameOver']
 assert any(m['name']==('Golem'if tag=='713'else'Orc')and m['distance']==1 and m['los']for m in fatal['before']['nearby'])
recovery=json.loads((out/'recovery-diagnosis.json').read_text());assert recovery['potions']==0 and recovery['hp']==174 and recovery['separateRetry']['outcome']=='death';assert recovery['nearbyWithinThree'][0]['name']=='Wasp'
browser_rows=[]
for name in ['browser.json','browser-spacing.json']:
 b=json.loads((out/name).read_text());browser_rows+=b['rows'];assert not b['errors']and not b['external']
 for f in b['runtime']:assert sha((root/f['file']).read_bytes())==f['sha256']
 for r in b['rows']:
  assert r['outcome']=='win'and r['clockRngOrRafOverrides']==False
  dto=json.loads(gzip.decompress((out/r['download']).read_bytes()));assert dto['run']['campaignId']=='milestones-20-v2'and dto['run']['depth']==80 and dto['run']['floors']['80']['bossDefeated']
assert len(browser_rows)==3
exits=json.loads((out/'exit80.json').read_text());assert len(exits['rows'])==3 and all(r['outcome']=='reached81'for r in exits['rows'])
for r in exits['rows']:
 run=json.loads(gzip.decompress((out/r['file']).read_bytes()))['run'];assert run['campaignId']=='milestones-20-v2'and run['depth']==81
 for d in range(1,81):assert run['floors'][str(d)]['floorKey']['collected']and run['floors'][str(d)]['descentRewarded']
 for d in [10,15,20,25,30,40,50,60,80]:assert run['floors'][str(d)]['bossDefeated']
for f in out.glob('*.py'):ast.parse(f.read_text())
result={'date':'2026-12-03','gameTests':{'passed':395,'failed':0,'newGroups':3,'report':'game-tests.txt'},'artTests':{'passed':33,'failed':0,'report':'art-tests.txt'},'syntax':'syntax.txt','nonWritingBake':'bake.txt','cohort':c,'reportLinkedCheckpoints':70,'originalPartialSnapshotsUnchangedAndBaselineRecaptureExact':True,'deathDiagnoses':['713-death-diagnosis.json','42-key-first-cart-aware-death-diagnosis.json'],'depletedRecovery':'recovery-diagnosis.json','realKey80ExitsTo81':3,'browser':['browser.json','browser-spacing.json'],'runtimeUnchangedAgainstBefore':{f:h for f,h in before.items()if f!='tests/game.test.cjs'},'testSourceSha256':sha((root/'tests/game.test.cjs').read_bytes()),'bothAlphaTreesUnchanged':True,'git':{'stagingUnchanged':staging_same,'headUnchanged':head==git_before['head'],'head':head,'agentIndexOrCommitWrites':False},'oldExternalSmoke':'absent; not claimed run','nativeGR09':'unverified','remaining':['Human near-lethal/combined-enemy/threshold/normal-input/low-stock/healer attrition/melee/economy fairness','Future separately identified pack may add actual revised80/81 files','Revised81 through dragon100 and ending','Native file/OS chooser/second engine/physical controls/listening/final-art/full human campaign acceptance'],'agentCommitsOrPublishing':False}
(out/'verification.json').write_text(json.dumps(result,indent=2)+'\n')
paths=[out/'README.md',root/'tasks.md',root/'handover.md',root/'DOCUMENTATION.md',root/'agents.md'];count=0
for p in paths:
 for target in re.findall(r'(?<!!)\[[^\]]+\]\(([^)]+)\)',p.read_text()):
  target=target.split('#',1)[0]
  if not target or'://'in target:continue
  assert(p.parent/target).exists(),(str(p),target)
  count+=1
subprocess.run(['git','diff','--check'],cwd=root,check=True)
print('REVISED_GOLEM_FINAL_SCOPE_OK',count,'links;395 game +33 art;runtime/alpha unchanged;staging unchanged:',staging_same)
