# Tạo giọng đọc bằng VieNeu-TTS v3 Turbo (chạy qua: npm run audio:vieneu).
# Đọc danh sách câu từ file JSON [{key, lang, text}], đọc bằng giọng có sẵn (mặc định "Thùy Dung" cho cả Việt và Anh),
# ghi file .m4a vào public/audio. Câu nào xong thì ghi vào scripts/.vieneu-done.txt để chạy lại làm tiếp được.
import json, os, subprocess, sys, tempfile, time
from vieneu import Vieneu

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', 'public', 'audio')
DONE = os.path.join(HERE, '.vieneu-done.txt')
VOICE = {'vi': os.environ.get('VIENEU_VOICE_VI', 'Thùy Dung'), 'en': os.environ.get('VIENEU_VOICE_EN', 'Thùy Dung')}

items = json.load(open(sys.argv[1]))
t0 = time.time()
tts = Vieneu()
print(f'Đã nạp mô hình ({time.time() - t0:.0f}s). Cần tạo {len(items)} câu, giọng {VOICE}.', flush=True)

tmp = tempfile.mkdtemp(prefix='vieneu-')
failed = 0
t0 = time.time()
with open(DONE, 'a') as done:
    for i, it in enumerate(items, 1):
        try:
            audio = tts.infer(it['text'], voice=VOICE[it['lang']])
            wav = os.path.join(tmp, it['key'] + '.wav')
            tts.save(audio, wav)
            out = os.path.join(OUT, it['key'] + '.m4a')
            subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '40000', '-c', '1', wav, out], check=True)
            os.remove(wav)
            done.write(it['key'] + '\n')
            done.flush()
        except Exception as e:  # câu lỗi thì giữ file cũ, chạy tiếp
            failed += 1
            print(f'\n⚠️  Lỗi "{it["text"]}": {e}', flush=True)
        if i % 50 == 0 or i == len(items):
            el = time.time() - t0
            print(f'{i}/{len(items)} · còn khoảng {el / i * (len(items) - i) / 60:.0f} phút', flush=True)
print(f'Xong, lỗi {failed}.', flush=True)
