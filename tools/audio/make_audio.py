"""Records the texts listed by jobs.mjs with the free Kokoro voices (Apache 2.0). See README.md here."""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro

jobs_file, model_dir = sys.argv[1], Path(sys.argv[2])
part, parts = (int(x) for x in (sys.argv[3] if len(sys.argv) > 3 else '0/1').split('/'))
out = Path(__file__).resolve().parents[2] / 'public' / 'audio'

# Minh asked for an American man's voice. Women in the Listening dialogues get an American woman's voice.
MAN, WOMAN = 'am_michael', 'af_heart'
SPEED = {'word': 0.9, 'answer': 0.95, 'script': 0.95}
WOMEN = {'Woman', 'Mia', 'Officer', 'Interviewer', 'Adviser'}
VIETNAMESE = re.compile('[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽềếểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]', re.I)
SAY = [(r'Hà Giang', 'Ha Zahng'), (r'Đà Lạt', 'Dah Laht'), (r'\bVND\b', 'V.N.D.'), (r'\bsb\b', 'somebody'), (r'\bsth\b', 'something'), (r'\+ V\b', ''), (r'\(V-ing\)', ''), (r'\(noun\)', ''), (r'\bkWh\b', 'kilowatt hours')]

def clean(text):
    text = re.sub(r'\([^)]*\)', lambda m: '' if VIETNAMESE.search(m[0]) else m[0], text)
    if '→' in text:  # "Vietnamese sentence → English sentence": only the English is read
        text = ', '.join(p for p in text.split('→') if not VIETNAMESE.search(p)) or text
    for a, b in SAY:
        text = re.sub(a, b, text)
    text = re.sub(r'\[[A-Z/ ]{3,}\]', '', text)
    text = re.sub(r'\s*[/|·]\s*', ', ', text)
    return re.sub(r'\s+', ' ', re.sub(r'[\[\]“”]', '', text)).strip()

# With several parts running side by side, one thread each is fastest
options = ort.SessionOptions()
options.intra_op_num_threads = 0 if parts == 1 else 1
session = ort.InferenceSession(str(model_dir / 'kokoro-v1.0.onnx'), options, providers=['CPUExecutionProvider'])
kokoro = Kokoro.from_session(session, str(model_dir / 'voices-v1.0.bin'))
jobs = json.load(open(jobs_file))[part::parts]
for n, job in enumerate(jobs):
    chunks = []
    for turn in job['turns']:
        name = WOMAN if turn['speaker'] in WOMEN else MAN
        for para in turn['words'].split('\n'):
            para = clean(para)
            if not re.search(r'[A-Za-z0-9]', para):
                continue
            samples, rate = kokoro.create(para, voice=name, speed=SPEED[job['kind']], lang='en-us')
            chunks += [samples, np.zeros(int(rate * 0.35), dtype=np.float32)]
    if not chunks:
        print('nothing to read:', job['key'], job['turns'][0]['words'][:60])
        continue
    target = out / f"{job['key']}.mp3"
    tmp = target.with_suffix('.part')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '40k', '-f', 'mp3', str(tmp)],
                   input=np.concatenate(chunks).astype(np.float32).tobytes(), check=True)
    tmp.rename(target)
    if n % 20 == 0:
        print(n, '/', len(jobs), flush=True)
print('done')
