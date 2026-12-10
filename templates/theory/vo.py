# Narration for a Theory of the Day video. usage: python3 vo.py scripts/<id>.json <projdir>
# Each line is spoken sentence by sentence with short pauses (clear, not rushed), female voice af_bella.
# The "say" text is the "show" text with names respelled from pronounce.json (or an explicit "say" per line).
import json, re, sys, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
HERE = os.path.dirname(os.path.abspath(__file__))
S = json.load(open(sys.argv[1])); P = sys.argv[2]; os.makedirs(P + '/audio', exist_ok=True)
VOICE, SPEED = S.get('voice', 'af_bella'), S.get('speed', 0.98)
PR = {k: v for k, v in json.load(open(HERE + '/pronounce.json')).items() if not k.startswith('_')}
KEYS = sorted(PR, key=len, reverse=True)
def respell(s):
    for k in KEYS: s = re.sub(r'(?<![A-Za-z])' + re.escape(k) + r'(?![A-Za-z])', PR[k], s)
    return s
k = Kokoro(os.path.expanduser('~/tts/kokoro-v1.0.onnx'), os.path.expanduser('~/tts/voices-v1.0.bin'))
def syl(w):
    if re.search(r'\d', w): return 3
    w2 = re.sub(r'[^a-z]', '', w.lower()) or 'a'; n = len(re.findall(r'[aeiouy]+', w2)); n -= 1 if w2.endswith('e') and n > 1 else 0
    return max(1, n) + (1.2 if re.search(r'[.,!?:]+$', w) else 0) + (1.5 if w.endswith('...') else 0)
SPLIT = r'(?<=[.!?:])\s+'
t = 0.3; lines = []
for i, L in enumerate(S['lines']):
    show = L['show']; say = L.get('say') or respell(show)
    ps, qs = re.split(SPLIT, say), re.split(SPLIT, show); assert len(ps) == len(qs), (ps, qs)
    parts = []; W = []; c = 0.0
    for p, q in zip(ps, qs):
        a, sr = k.create(p, voice=VOICE, speed=SPEED, lang='en-us'); a = np.asarray(a, np.float32)
        ix = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, ix[0] - 200):ix[-1] + 900]
        d = len(a) / sr; ws = q.split(); tot = sum(syl(w) for w in ws); cc = c + 0.03
        for w in ws: dd = (d - 0.08) * syl(w) / tot; W.append({'w': w, 't': round(t + cc, 3), 'e': round(t + cc + dd, 3)}); cc += dd
        parts += [a, np.zeros(int(0.22 * sr), np.float32)]; c += d + 0.22
    a = np.concatenate(parts[:-1]); sf.write(f'{P}/audio/vo{i}.wav', a, sr); d = len(a) / sr
    lines.append({'i': i, 't': round(t, 3), 'd': round(d, 3), 'words': W, 'card': L.get('card'), 'say': say}); t += d + 0.35
json.dump({'id': S['id'], 'lines': lines, 'dur': round(t + 1.3, 2)}, open(P + '/timeline.json', 'w'), indent=0, ensure_ascii=False)
print('vo ok', [l['d'] for l in lines], 'total', round(t + 1.3, 2)); [print('  say:', l['say']) for l in lines]
