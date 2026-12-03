"""Verify/extract the local ZIP without altering its runtime/save contents."""
from pathlib import Path
import gzip, hashlib, json, tempfile, zipfile
root=Path(__file__).resolve().parents[3];out=Path(__file__).resolve().parent;m=json.loads((out/'manifest.json').read_text());archive=root/m['archive'];sha=lambda b:hashlib.sha256(b).hexdigest()
assert sha(archive.read_bytes())==m['archiveSha256'];prefix='dungeon-crawler-human-alpha-2026-12-03/'
work=Path(tempfile.mkdtemp(prefix='dungeon-human-alpha-verify-'))
with zipfile.ZipFile(archive)as z:
 assert z.testzip()is None
 assert sorted(z.namelist())==sorted(prefix+e['file']for e in m['entries'])
 assert all(not n.startswith('/')and'..'not in Path(n).parts for n in z.namelist());z.extractall(work)
base=work/prefix
for e in m['entries']:assert sha((base/e['file']).read_bytes())==e['sha256']
for f in m['runtime']:assert(root/f['file']).read_bytes()==(base/'game'/f['file']).read_bytes()
for s in m['saves']:
 source=root/s['source'];data=gzip.decompress(source.read_bytes());assert sha(source.read_bytes())==s['sourceGzipSha256'];assert data==(base/s['file']).read_bytes();assert sha(data)==s['sha256']
result={'archiveCrcExtractionExactEntries':True,'exactRuntimeCopies':True,'exactDecompressedSaves':True,'extractPath':str(base),'archiveSha256':m['archiveSha256'],'runtimeFingerprint':m['runtimeFingerprint'],'nativeGR09':'unverified'}
(out/'package-check.json').write_text(json.dumps(result,indent=2)+'\n');print('PACK_ARCHIVE_OK '+str(base))
