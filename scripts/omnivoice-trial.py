# Tạo thử giọng OmniVoice để so sánh với giọng macOS (chạy bằng .venv-tts/bin/python)
import sys, time
import soundfile as sf
import torch
from omnivoice import OmniVoice

OUT = sys.argv[1]
VI = [
    'Xin chào các bé! Chào mừng đến với Bé Giỏi Mọi Môn!',
    'Bảy cộng năm bằng mấy?',
    'Nic có tám viên bi, Ny cho Nic thêm hai viên bi. Hỏi Nic có tất cả bao nhiêu viên bi?',
    'Ối giời ơi! Ny Đen Đen thông minh hơn cả cô giáo luôn!',
    'Sai be bét rồi Nic Sún Răng ơi! Hì hì!',
]
EN = ['Hello Nic! Let\'s learn English!', 'elephant', 'This is my school bag.', 'Great job, Ny!', 'What color is it? It is yellow.']

t0 = time.time()
model = OmniVoice.from_pretrained('k2-fsa/OmniVoice', device_map='mps', dtype=torch.float16)
print(f'model loaded in {time.time() - t0:.0f}s', flush=True)

def gen(name, text, **kw):
    t = time.time()
    audio = model.generate(text=text, **kw)
    sf.write(f'{OUT}/{name}.wav', audio[0], 24000)
    print(f'{name}: {time.time() - t:.1f}s', flush=True)

for i, s in enumerate(VI):
    gen(f'vi{i+1}-auto', s)
    gen(f'vi{i+1}-design', s, instruct='female, young adult, high pitch')
for i, s in enumerate(EN):
    gen(f'en{i+1}-design', s, instruct='female, young adult, high pitch, american accent')
