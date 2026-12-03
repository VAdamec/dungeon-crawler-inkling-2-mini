"""Summarize earned finale observations; preserve failed policies separately."""
from pathlib import Path
import collections, gzip, json
p=Path(__file__).resolve().parent
rows=[]
for tag in ['20261202','42-key-first','20261202-adaptive','42-key-first-adaptive','20261202-rapid','42-key-first-rapid']:
 d=json.loads((p/f'{tag}-result.json').read_text());c=next((x for x in d['checkpoints'] if x['label']=='dragon-first-sight'),None)
 a=json.loads(gzip.open(p/f'{tag}-actions.json.gz').read());sub=a[c['step']:] if c else []
 rows.append({'tag':tag,'source':d['source'],'inputMs':d.get('inputMs',200),'tactic':d['tactic'],'outcome':d['outcome'],'actions':d['actions'],'firstSight':c,'after':d['final'],'dragonInputCounts':dict(collections.Counter(x.get('key',x['kind']) for x in sub)),'firstSightToDefeatActiveSeconds':d['final']['activeTime']-c['activeTime'] if c else None})
(p/'summary.json').write_text(json.dumps({'rows':rows,'nativeGR09':'unverified','scope':'Original200ms policies, failed adaptive prototypes and separate100ms rapid-input earned victories. Imports restart receiver RNG; no controlled causality/human completion-rate claim.'},indent=2)+'\n')
print('DRAGON_SUMMARY_OK originals and faster-input finale branches kept separate')
