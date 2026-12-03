"""Final scope/evidence check; no game, save or staging mutation."""
from pathlib import Path
import ast,gzip,hashlib,json,re,subprocess
root=Path(__file__).resolve().parents[3];out=Path(__file__).resolve().parent
sha=lambda b:hashlib.sha256(b).hexdigest()
before=json.loads((out/'before-hashes.json').read_text())
for f,h in before.items():
 if f!='tests/game.test.cjs':assert sha((root/f).read_bytes())==h,f
assert subprocess.check_output(['git','diff','--cached','--binary'],cwd=root)==Path('/tmp/dungeon-earned-early-staging.patch').read_bytes()
text=(out/'game-tests.txt').read_text();assert 'ℹ tests 385' in text and 'ℹ pass 385' in text and 'ℹ fail 0' in text
assert 'ℹ pass 33' in (out/'art-tests.txt').read_text() and 'ℹ fail 0' in (out/'art-tests.txt').read_text()
s=json.loads((out/'summary.json').read_text());wins=[r for r in s['runs']if r['outcome']=='bartender-defeated'];assert len(wins)==5 and len(s['runs'])==6 and len(s['encounters'])==20
assert all(r['won']==[10,15,20,25]for r in wins);assert len(s['checkpoints'])==117
for c in s['checkpoints']:
 data=gzip.decompress((out/c['file']).read_bytes());assert sha(data)==c['sha256'];assert json.loads(data)['run']['campaignId']=='milestones-20-v2'
for r in s['runs']:
 assert sha((out/r['result']).read_bytes())==r['resultSha256'];assert sha((out/(r['tag']+'-actions.json.gz')).read_bytes())==r['actionsGzipSha256'];assert sha((out/r['controller']).read_bytes())==r['controllerSha256']
browser=json.loads((out/'browser.json').read_text());assert len(browser['rows'])==4 and all(r['outcome']=='win'for r in browser['rows']);assert not browser['errors']and not browser['external']
for f in browser['runtime']:assert sha((root/f['file']).read_bytes())==f['sha256']
assert len(json.loads((out/'recovery.json').read_text())['rows'])==4
exit25=json.loads((out/'exit25.json').read_text());assert len(exit25['rows'])==5 and all(r['outcome']=='reached26'for r in exit25['rows'])
for r in exit25['rows']:
 dto=json.loads(gzip.decompress((out/r['file']).read_bytes()));run=dto['run'];assert run['campaignId']=='milestones-20-v2'and run['depth']==26
 for d in range(1,26):assert run['floors'][str(d)]['floorKey']['collected']and run['floors'][str(d)]['descentRewarded']
assert json.loads((out/'controller-diagnosis.json').read_text())['correctedAction']['kind']=='confirmTrade'
a=root/'docs/alpha/2026-12-03-human';m=json.loads((a/'manifest.json').read_text());assert sha((root/m['archive']).read_bytes())==m['archiveSha256']
for f in out.glob('*.py'):ast.parse(f.read_text())
result={'date':'2026-12-03','gameTests':{'passed':385,'failed':0,'newGroups':3,'report':'game-tests.txt'},'artTests':{'passed':33,'failed':0,'report':'art-tests.txt'},'syntax':'syntax.txt','nonWritingBake':'bake.txt','freshRuns':{'completedFourBosses':5,'retainedControllerStop':1,'report':'summary.json','encounters':20,'checkpoints':117},'controllerDiagnosis':'controller-diagnosis.json','paidRecoveryBranches':4,'earnedKey25ExitsTo26':5,'browser':'browser.json','runtimeUnchangedAgainstBefore':{f:h for f,h in before.items()if f!='tests/game.test.cjs'},'testSourceSha256':sha((root/'tests/game.test.cjs').read_bytes()),'stagingPreserved':True,'previousAlphaArchiveUnchanged':True,'oldExternalSmoke':'unavailable; not claimed run','nativeGR09':'unverified','remaining':['Refreshed separately identified revised-profile human alpha pack','Human comfortable-input/scarce-supply/melee fairness and early economy','Native file URL and OS chooser','Current second engine and physical devices','Listening/final subjective visuals','Full revised100-floor human campaign acceptance'],'commitsOrPublishing':False}
(out/'verification.json').write_text(json.dumps(result,indent=2)+'\n')
files=[out/'README.md',root/'tasks.md',root/'handover.md',root/'DOCUMENTATION.md',root/'agents.md'];count=0
for p in files:
 for target in re.findall(r'(?<!!)\[[^\]]+\]\(([^)]+)\)',p.read_text()):
  target=target.split('#',1)[0]
  if not target or '://'in target:continue
  assert(p.parent/target).exists(),(str(p),target)
  count+=1
subprocess.run(['git','diff','--check'],cwd=root,check=True)
print('EARNED_EARLY_FINAL_SCOPE_OK',count,'links; runtime/staging/archive preserved;385 game +33 art')
