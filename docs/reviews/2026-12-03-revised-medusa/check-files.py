"""Final evidence/scope verification; no gameplay, save, index or archive writes."""
from pathlib import Path
import ast,gzip,hashlib,json,re,subprocess
root=Path(__file__).resolve().parents[3];out=Path(__file__).resolve().parent;sha=lambda b:hashlib.sha256(b).hexdigest()
before=json.loads((out/'before-hashes.json').read_text())
for f,h in before.items():
 if f!='tests/game.test.cjs':assert sha((root/f).read_bytes())==h,f
alpha={str(f.relative_to(root)):sha(f.read_bytes())for f in sorted((root/'docs/alpha').rglob('*'))if f.is_file()};assert alpha==json.loads((out/'alpha-before.json').read_text())
git_before=json.loads((out/'git-before.json').read_text());index=subprocess.check_output(['git','diff','--cached','--binary'],cwd=root);head=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip();staging_same=sha(index)==git_before['stagedPatchSha256']
assert 'ℹ tests 388' in (out/'game-tests.txt').read_text()and'ℹ pass 388' in (out/'game-tests.txt').read_text()and'ℹ fail 0' in (out/'game-tests.txt').read_text()
assert 'ℹ pass 33' in (out/'art-tests.txt').read_text()and'ℹ fail 0' in (out/'art-tests.txt').read_text()
s=json.loads((out/'summary.json').read_text());assert len(s['runs'])==5 and len(s['encounters'])==10 and len(s['checkpoints'])==70
for r in s['runs']:
 assert r['outcome']=='medusa-defeated'and r['won']==[30,40];assert sha((root/r['source']['file']).read_bytes())==r['source']['gzipSha256'];assert sha((out/r['result']).read_bytes())==r['resultSha256'];assert sha((out/(r['tag']+'-actions.json.gz')).read_bytes())==r['actionsGzipSha256'];assert sha((out/r['controller']).read_bytes())==r['controllerSha256']
for c in s['checkpoints']:
 b=gzip.decompress((out/c['file']).read_bytes());assert sha(b)==c['sha256'];assert json.loads(b)['run']['campaignId']=='milestones-20-v2'
browser=json.loads((out/'browser.json').read_text());assert len(browser['rows'])==4 and all(r['outcome']=='win'for r in browser['rows']);assert not browser['errors']and not browser['external']
for f in browser['runtime']:assert sha((root/f['file']).read_bytes())==f['sha256']
assert len(json.loads((out/'recovery.json').read_text())['rows'])==2
contact=json.loads((out/'contact.json').read_text());assert len(contact['rows'])==3 and all(r['frozen']['frozen']and r['beforeScroll']['frozen']for r in contact['rows'])
frozen=json.loads((out/'frozen-load.json').read_text());assert len(frozen['rows'])==3 and all(r['exactPublicRoundTrip']and r['deadlineUnchanged']and r['movementBowBlocked']for r in frozen['rows'])
exits=json.loads((out/'exit40.json').read_text());assert len(exits['rows'])==5 and all(r['outcome']=='reached41'for r in exits['rows'])
for r in exits['rows']:
 d=json.loads(gzip.decompress((out/r['file']).read_bytes()));run=d['run'];assert run['campaignId']=='milestones-20-v2'and run['depth']==41
 for depth in range(1,41):assert run['floors'][str(depth)]['floorKey']['collected']and run['floors'][str(depth)]['descentRewarded']
 for depth in [10,15,20,25,30,40]:assert run['floors'][str(depth)]['bossDefeated']
for f in out.glob('*.py'):ast.parse(f.read_text())
result={'date':'2026-12-03','gameTests':{'passed':388,'failed':0,'newGroups':3,'report':'game-tests.txt'},'artTests':{'passed':33,'failed':0,'report':'art-tests.txt'},'syntax':'syntax.txt','nonWritingBake':'bake.txt','continuations':{'sources':5,'completedBoarAndMedusa':5,'encounters':10,'checkpoints':70,'report':'summary.json'},'ordinaryRecoveryBranches':2,'controlledContactRecoveryBranches':3,'exactPublicFrozenLoads':3,'realKey40ExitsTo41':5,'browser':'browser.json','runtimeUnchangedAgainstBefore':{f:h for f,h in before.items()if f!='tests/game.test.cjs'},'testSourceSha256':sha((root/'tests/game.test.cjs').read_bytes()),'bothAlphaTreesUnchanged':True,'alphaFiles':len(alpha),'git':{'stagingUnchanged':staging_same,'headUnchanged':head==git_before['head'],'head':head,'agentIndexOrCommitWrites':False},'oldExternalSmoke':'absent; not claimed run','nativeGR09':'unverified','remaining':['Human comfortable-input/warning/melee/scarce-supply/economy fairness','Future separately identified pack may add revised30/40 files','Later revised King50/Wizard60 and full100-floor earned progression','Native file/OS chooser/second engine/physical controls/listening/final-art/full human campaign acceptance'],'agentCommitsOrPublishing':False}
(out/'verification.json').write_text(json.dumps(result,indent=2)+'\n')
paths=[out/'README.md',root/'tasks.md',root/'handover.md',root/'DOCUMENTATION.md',root/'agents.md'];count=0
for p in paths:
 for target in re.findall(r'(?<!!)\[[^\]]+\]\(([^)]+)\)',p.read_text()):
  target=target.split('#',1)[0]
  if not target or'://'in target:continue
  assert(p.parent/target).exists(),(str(p),target)
  count+=1
subprocess.run(['git','diff','--check'],cwd=root,check=True)
print('REVISED_MEDUSA_FINAL_SCOPE_OK',count,'links;388 game +33 art;runtime/alpha unchanged;staging unchanged:',staging_same)
