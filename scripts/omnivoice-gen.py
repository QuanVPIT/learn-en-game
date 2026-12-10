# Tạo giọng đọc bằng OmniVoice (chạy qua: npm run audio:omni).
# Đọc danh sách câu từ file JSON [{key, lang, text}], nhân bản giọng từ scripts/voices/<lang>-ref.wav,
# ghi file .m4a vào public/audio. Câu nào xong thì ghi vào scripts/.omni-done.txt để chạy lại làm tiếp được.
import json, os, subprocess, sys, tempfile, time
import soundfile as sf
import torch
from omnivoice import OmniVoice

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'public', 'audio')
DONE = os.path.join(HERE, '.omni-done.txt')
# Số bước tạo giọng: 32 = đẹp nhất, 16 = nhanh gần gấp đôi (mặc định)
STEPS = int(os.environ.get('OMNI_STEPS', '16'))

items = json.load(open(sys.argv[1]))
refs = json.load(open(os.path.join(HERE, 'voices', 'refs.json')))

t0 = time.time()
model = OmniVoice.from_pretrained('k2-fsa/OmniVoice', device_map='mps', dtype=torch.float16)
prompts = {
    lang: model.create_voice_clone_prompt(ref_audio=os.path.join(HERE, 'voices', r['audio']), ref_text=r['text'])
    for lang, r in refs.items()
}
print(f'Đã nạp mô hình ({time.time() - t0:.0f}s). Cần tạo {len(items)} câu.', flush=True)

tmp = tempfile.mkdtemp(prefix='omni-')
failed = 0
with open(DONE, 'a') as done:
    for i, it in enumerate(items, 1):
        try:
            audio = model.generate(text=it['text'], voice_clone_prompt=prompts[it['lang']], num_step=STEPS)
            wav = os.path.join(tmp, it['key'] + '.wav')
            sf.write(wav, audio[0], 24000)
            out = os.path.join(OUT, it['key'] + '.m4a')
            subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '32000', '-c', '1', wav, out], check=True)
            os.remove(wav)
            done.write(it['key'] + '\n')
            done.flush()
        except Exception as e:  # câu lỗi thì giữ file cũ, chạy tiếp
            failed += 1
            print(f'\n⚠️  Lỗi "{it["text"]}": {e}', flush=True)
        if i % 10 == 0 or i == len(items):
            el = time.time() - t0
            print(f'{i}/{len(items)} · còn khoảng {el / i * (len(items) - i) / 60:.0f} phút', flush=True)
print(f'Xong, lỗi {failed}.', flush=True)
