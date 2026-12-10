# Tạo thử giọng VieNeu-TTS để so sánh (chạy bằng .venv-vieneu/bin/python)
import sys, time
from vieneu import Vieneu

OUT = sys.argv[1]
VOICES = {'trucly': 'Trúc Ly', 'ngochuyen': 'Ngọc Huyền', 'quynhanh': 'Quỳnh Anh', 'thuydung': 'Thùy Dung'}
VI = [
    'Xin chào các bé! Chào mừng đến với Bé Giỏi Mọi Môn!',
    'Bảy cộng năm bằng mấy?',
    'Nic có tám viên bi, Ny cho Nic thêm hai viên bi. Hỏi Nic có tất cả bao nhiêu viên bi?',
    'Ối giời ơi! Ny Đen Đen thông minh hơn cả cô giáo luôn!',
    'Sai be bét rồi Nic Sún Răng ơi! Hì hì!',
]
EN = ["Hello Nic! Let's learn English!", 'elephant', 'This is my school bag.', 'Great job, Ny!', 'What color is it? It is yellow.']

tts = Vieneu()
for key, voice in VOICES.items():
    for lang, lines in (('vi', VI), ('en', EN)):
        for i, text in enumerate(lines, 1):
            t = time.time()
            audio = tts.infer(text, voice=voice)
            tts.save(audio, f'{OUT}/{lang}{i}-{key}.wav')
            print(f'{key} {lang}{i}: {time.time() - t:.1f}s', flush=True)
