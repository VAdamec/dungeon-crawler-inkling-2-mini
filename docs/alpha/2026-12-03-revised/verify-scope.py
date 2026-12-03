"""Check packaging scope and original-tree preservation; never edit game or saves."""
from pathlib import Path
import ast,hashlib,json,re,subprocess
root=Path(__file__).resolve().parents[3];out=Path(__file__).resolve().parent
sha=lambda b:hashlib.sha256(b).hexdigest()
b=json.loads((out/'scope-before.json').read_text());m=json.loads((out/'manifest.json').read_text())
for f,h in b['runtimeAndTests'].items():assert sha((root/f).read_bytes())==h,f
old=root/'docs/alpha/2026-12-03-human';actual={str(f.relative_to(root)):sha(f.read_bytes())for f in sorted(old.rglob('*'))if f.is_file()};assert actual==b['originalPack'],'original pack tree changed'
baseline_index=Path('/tmp/dungeon-refreshed-alpha-staging.patch').read_bytes();current_index=subprocess.check_output(['git','diff','--cached','--binary'],cwd=root)
git_observation={'baselineStagedPatchBytes':len(baseline_index),'currentStagedPatchBytes':len(current_index),'baselineSha256':sha(baseline_index),'currentSha256':sha(current_index),'indexUnchanged':baseline_index==current_index,'agentIndexOrCommitWrites':False,'note':'Pre-existing staging was cleared outside this task tool actions. No staging/commit commands run; current state left intact.','observedHead':subprocess.check_output(['git','log','-1','--format=%h %aI %s'],cwd=root,text=True).strip()}
pkg=json.loads((out/'package-check.json').read_text());det=json.loads((out/'determinism-check.json').read_text());browser=json.loads((out/'browser-check.json').read_text());saves=json.loads((out/'save-check.json').read_text())
assert m['archiveSha256']==pkg['archiveSha256']==det['archiveSha256']==browser['archiveSha256']==sha((root/m['archive']).read_bytes())
assert det['identicalConsecutiveArchiveBuilds']and pkg['exactRuntimeCopies']and pkg['exactDecompressedSaves']
assert len(m['saves'])==len(saves['rows'])==len(browser['previews'])==13
assert all(r['strictPublicParse']and r['publicCommit']and r['exactRoundTrip']for r in saves['rows'])
assert all(r['actualFileReaderPreview']and r['cancelPreservesLaunch']for r in browser['previews'])
assert not browser['errors']and not browser['external']and browser['downloadRestartAndReload']and browser['downloadRetains25KeysAnd4Defeats']
prior=json.loads((root/'docs/reviews/2026-12-03-earned-early/verification.json').read_text())
assert b['runtimeAndTests']['tests/game.test.cjs']==prior['testSourceSha256']
for f,h in prior['runtimeUnchangedAgainstBefore'].items():assert b['runtimeAndTests'][f]==h
for f in out.glob('*.py'):ast.parse(f.read_text())
result={'date':'2026-12-03','buildId':m['buildId'],'archiveSha256':m['archiveSha256'],'archiveBytes':m['archiveBytes'],'saves':13,'scenarios':8,'originalPack':{'allFilesUnchanged':True,'fileCount':len(actual),'scopeSnapshot':'scope-before.json'},'runtimeAndTestsUnchanged':b['runtimeAndTests'],'gitObservation':git_observation,'packageCheck':'package-check.json','determinism':'determinism-check.json','publicSaves':'save-check.json','browser':'browser-check.json','preparationSyntax':'Python AST/node --check pass','historicalGameSuite':{'passed':385,'rerunForPackaging':False,'matchingSourceHashes':True,'report':'docs/reviews/2026-12-03-earned-early/game-tests.txt'},'historicalArtTests':{'passed':33,'rerunForPackaging':False},'humanAcceptance':'not executed; preparation only','remaining':['Human scenario forms/fairness/onboarding/early economy','Native file:// and OS chooser','Current second engine and physical devices','Listening/final subjective visuals','Later/full revised earned and human100-floor campaign','Native GR-09 background/minimize: UNVERIFIED'],'nativeGR09':'unverified','runtimeChanges':False,'agentCommitsOrPublishing':False}
(out/'verification.json').write_text(json.dumps(result,indent=2)+'\n')
files=list(out.glob('*.md'))+[root/'tasks.md',root/'handover.md',root/'docs/alpha/README.md'];links=0
for p in files:
 for target in re.findall(r'(?<!!)\[[^\]]+\]\(([^)]+)\)',p.read_text()):
  target=target.split('#',1)[0]
  if not target or '://'in target:continue
  assert(p.parent/target).exists(),(str(p),target)
  links+=1
subprocess.run(['git','diff','--check'],cwd=root,check=True)
print('REVISED_ALPHA_FINAL_SCOPE_OK',links,'local links;13 saves; complete original tree/runtime/tests preserved; external index change recorded')
