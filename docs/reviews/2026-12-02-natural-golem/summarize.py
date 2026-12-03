"""Summarize earned Golem observations without modifying runtime data."""
from pathlib import Path
import collections, gzip, json
p=Path(__file__).resolve().parent
rows=[]
for tag in ['42','713','20261202','42-key-first','713-key-first','42-spacing','713-spacing','713-key-first-spacing']:
 d=json.loads((p/f'{tag}-result.json').read_text());c=next((x for x in d['checkpoints'] if x['label']=='golem-first-sight'),None)
 a=json.loads(gzip.open(p/f'{tag}-actions.json.gz').read());sub=a[c['step']:] if c else []
 rows.append({'tag':tag,'source':d['source'],'policy':d['policy'],'tactic':d['tactic'],'outcome':d['outcome'],'actions':d['actions'],'firstSight':c,'after':d['final'],'golemInputCounts':dict(collections.Counter(x.get('key',x['kind']) for x in sub)),'golemActiveSeconds':d['final']['activeTime']-c['activeTime'] if c else None})
(p/'summary.json').write_text(json.dumps({'rows':rows,'nativeGR09':'unverified','scope':'Five original risk-aware continuations from public earned Wizard victories, plus three separate spacing replays with fresh receiver RNG; no failures removed or same-RNG causality claim.'},indent=2)+'\n')
print('GOLEM_SUMMARY_OK five original continuations and three separate spacing failures retained')
