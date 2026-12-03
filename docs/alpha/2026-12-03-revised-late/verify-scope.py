"""Verify packaging scope; write preparation evidence, never runtime or Git state."""
from pathlib import Path
import ast,gzip,hashlib,json,re,subprocess
root=Path(__file__).resolve().parents[3];out=Path(__file__).resolve().parent;sha=lambda b:hashlib.sha256(b).hexdigest();before=json.loads((out/'scope-before.json').read_text());m=json.loads((out/'manifest.json').read_text())
for f,h in before['files'].items():assert sha((root/f).read_bytes())==h,f
for f,h in before['preservedPacks'].items():assert sha((root/f).read_bytes())==h,f
old={str(f.relative_to(root)):sha(f.read_bytes())for name in ['2026-12-03-human','2026-12-03-revised']for f in sorted((root/'docs/alpha'/name).rglob('*'))if f.is_file()};assert old==before['preservedPacks']
index=subprocess.check_output(['git','diff','--cached','--binary'],cwd=root);head=subprocess.check_output(['git','rev-parse','HEAD'],cwd=root,text=True).strip();staging_same=sha(index)==before['stagedPatchSha256']
assert m['campaignId']=='milestones-20-v2'and len(m['saves'])==16
assert sha((root/m['archive']).read_bytes())==m['archiveSha256'];pc=json.loads((out/'package-check.json').read_text());assert pc['archiveSha256']==m['archiveSha256']and pc['exactRuntimeCopies']and pc['exactDecompressedSaves']and pc['archiveCrcExtractionExactEntries']
assert json.loads((out/'determinism-check.json').read_text())=={'repeatBuildSameArchiveAndManifest':True,'archiveSha256':m['archiveSha256'],'nativeGR09':'unverified'}
for row in m['saves']:
 src=(root/row['source']).read_bytes();assert sha(src)==row['sourceGzipSha256'];b=gzip.decompress(src);assert sha(b)==row['sha256'];assert (Path(pc['extractPath'])/row['file']).read_bytes()==b
s={r['id']:r for r in m['saves']};assert s['D79R']['potions']==0 and s['D79R']['depth']==79;assert s['D81R']['mp']==8 and s['D81R']['depth']==81;assert s['G80W']['bossDefeated']and not s['G80W']['keyCollected'];assert s['END']['bossDefeated']and s['END']['princessRescued']==False
saves=json.loads((out/'save-check.json').read_text());assert len(saves['rows'])==16 and all(r['strictPublicParse']and r['publicCommit']and r['exactRoundTrip']for r in saves['rows'])
browser=json.loads((out/'browser-check.json').read_text());assert browser['archiveSha256']==m['archiveSha256']and len(browser['previews'])==16 and all(r['actualFileReaderPreview']and r['cancelPreservesLaunch']for r in browser['previews']);assert [r['id']for r in browser['commits']]==['M40A','D79R','G80W','END','D81R'];assert browser['downloadRestartAndReload']and browser['downloadRetains80KeysAnd9Defeats']and browser['endingRewardHelpSkipRestart'];assert not browser['errors']and not browser['external']
prior=json.loads((root/'docs/reviews/2026-12-03-revised-dragon/verification.json').read_text());assert before['files']['tests/game.test.cjs']==prior['testSourceSha256'];assert all(before['files'][f]==h for f,h in prior['runtimeUnchangedAgainstBefore'].items());assert prior['gameTests']['passed']==399 and prior['artTests']['passed']==33
for f in out.glob('*.py'):ast.parse(f.read_text())
result={'date':'2026-12-03','buildId':m['buildId'],'archiveSha256':m['archiveSha256'],'archiveBytes':m['archiveBytes'],'saveCount':16,'scenarioCards':10,'archiveCrcExtractionSourceIdentity':True,'deterministicRebuild':True,'all16StrictPublicLoadsAndExactRoundTrips':True,'all16BrowserPreviewCancel':True,'browserConfirmedIds':[r['id']for r in browser['commits']],'browserEndingHelpSkipRestart':True,'browserDownloadRestartReloadPreserves80Keys9Defeats':True,'browserErrors':browser['errors'],'externalRequests':browser['external'],'runtimeAndTestsUnchanged':before['files'],'bothPriorPackTreesAndZipsUnchanged':True,'preservedPriorPackFiles':len(old),'gameTests':{'passed':399,'rerunForPackaging':False,'evidence':'docs/reviews/2026-12-03-revised-dragon/verification.json'},'artTests':{'passed':33,'rerunForPackaging':False,'evidence':'docs/reviews/2026-12-03-revised-dragon/verification.json'},'scope':'Preparation only: exact extracted runtime/save bytes, public VM loader and selected real-browser file UI on restricted loopback/offline after bootstrap/storage disabled; original timers/rAF. No new earned campaign replay, human scenarios, native file URL/OS chooser/physical input/listening/second-engine/final-art or native background observation.','git':{'headUnchanged':head==before['head'],'stagingUnchanged':staging_same,'agentIndexOrCommitWrites':False},'nativeGR09':'unverified','agentRuntimeChangesCommitsOrPublishing':False,'remaining':['Execute selected human cards at comfortable pace; preserve deaths/retries/hints/load disadvantage','Normal-rate/combined-threat/dragon one-hit/scarce-supply/healer/melee/economy and ending/art/audio human feedback','Native file/OS chooser/corrected Firefox/physical device/GR-09 direct observation; update only actually observed rows']}
(out/'verification.json').write_text(json.dumps(result,indent=2)+'\n')
paths=[out/'README.md',out/'BALANCE_REVIEW.md',root/'tasks.md',root/'handover.md',root/'docs/alpha/README.md'];count=0
for p in paths:
 for target in re.findall(r'(?<!!)\[[^\]]+\]\(([^)]+)\)',p.read_text()):
  target=target.split('#',1)[0]
  if not target or'://'in target:continue
  assert(p.parent/target).exists(),(str(p),target)
  count+=1
subprocess.run(['git','diff','--check'],cwd=root,check=True)
print('REVISED_LATE_PACK_SCOPE_OK',count,'links;',len(old),'prior pack files preserved;staging unchanged:',staging_same)
