# Recorded audio

The Listen buttons play `public/audio/<key>.mp3`. The files are made ahead of time with
[Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0, free, no account). A text without a file is read by the browser's own voice.

Voices: `am_michael` (American man) for everything, and `af_heart` for women in the Listening dialogues.

What gets a Listen button is decided in `src/components/sayText.js`: every full English sentence or paragraph, and vocabulary words
(the first column of `Word | Meaning` tables, and `- **phrase** — meaning` lists). Wrong examples, fill-in templates and Vietnamese are left out.

`src/ipa.json` holds the American IPA for every vocabulary word, without slashes, keyed by the word in lower case.
`jobs.mjs` lists the words that still need IPA and exits with an error until they are added.

After adding or changing lessons, from the repository root:

```
python3 -m venv /tmp/tts && /tmp/tts/bin/pip install kokoro-onnx
# once: download kokoro-v1.0.onnx and voices-v1.0.bin into /tmp/tts from
# https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
node tools/audio/jobs.mjs /tmp/jobs.json
/tmp/tts/bin/python tools/audio/make_audio.py /tmp/jobs.json /tmp/tts
```

To go faster, run it once per CPU core at the same time with a last argument of `0/4`, `1/4` and so on.

Only missing recordings are made. ffmpeg is needed.
