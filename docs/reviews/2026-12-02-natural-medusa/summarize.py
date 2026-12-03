"""Summarize existing observations; no game/repository runtime mutation."""
from pathlib import Path
import collections, gzip, json
p=Path(__file__).resolve().parent
rows=[]
for tag in ['42','713','20261202','42-key-first','713-key-first']:
 d=json.loads((p/f'{tag}-result.json').read_text());c=next(c for c in d['checkpoints'] if c['label']=='medusa-first-sight')
 a=json.loads(gzip.open(p/f'{tag}-actions.json.gz').read());counts=dict(collections.Counter(x.get('key',x['kind']) for x in a[c['step']:]))
 rows.append({'tag':tag,'seed':d['seed'],'policy':d.get('policy','explore-all'),'outcome':d['outcome'],'actions':d['actions'],'arrival':next(x for x in d['checkpoints'] if x['label']=='arrival-40'),'firstSight':c,'after':d['final'],'encounterInputCounts':counts,'encounterActiveSeconds':d['final']['activeTime']-c['activeTime'],'netPotionChange':d['final']['potions']-c['potions']})
(p/'summary.json').write_text(json.dumps({'rows':rows,'nativeGR09':'unverified'},indent=2)+'\n')
initial=json.loads((p/'browser-initial.json').read_text());focused=json.loads((p/'browser-focused.json').read_text())
(p/'browser.json').write_text(json.dumps({'initial':initial,'focusedReplay':focused,'nativeGR09':'unverified','scope':'Retains initial desktop victory and touch-emulated death. Focused replay follows last observed boss instead of further exploration; it does not erase the earlier death. These are native-timer imported encounters, not a forty-floor browser or human playthrough.'},indent=2)+'\n')
print('SUMMARIZED five earned runs; initial and focused browser outcomes retained')
