"""Summarize earned continuation observations without changing runtime data."""
from pathlib import Path
import collections, gzip, json
p=Path(__file__).resolve().parent
rows=[]
for tag in ['42','713','20261202','42-key-first','713-key-first','713-risk-aware','20261202-risk-aware','42-key-first-risk-aware']:
 d=json.loads((p/f'{tag}-result.json').read_text());c=next((x for x in d['checkpoints'] if x['label']=='wizard-first-sight'),None)
 a=json.loads(gzip.open(p/f'{tag}-actions.json.gz').read());sub=a[c['step']:] if c else []
 rows.append({'tag':tag,'seed':d['seed'],'tactic':d.get('tactic','baseline'),'policy':d['policy'],'source':d['source'],'outcome':d['outcome'],'actions':d['actions'],'firstSight':c,'after':d['final'],'wizardInputCounts':dict(collections.Counter(x.get('key',x['kind']) for x in sub)),'wizardActiveSeconds':d['final']['activeTime']-c['activeTime'] if c else None})
(p/'summary.json').write_text(json.dumps({'rows':rows,'nativeGR09':'unverified','scope':'Original five baseline continuations and three separate public-load tactical replays retained. Replays use fresh receiver RNG; no same-RNG causality or human completion rate claim.'},indent=2)+'\n')
print('WIZARD_SUMMARY_OK five baselines; three separate tactical replays')
