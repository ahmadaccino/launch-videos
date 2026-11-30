"""Original instrumental cue for the 27-second edit. Requires numpy."""
from pathlib import Path
import wave
import numpy as np

rate = 44100
mix = np.zeros((27 * rate, 2))
beat = 0.5

def tone(start, midi, duration, gain, pan, pad=False):
    i = int(start * rate)
    n = min(int(duration * rate), len(mix) - i)
    if n <= 0:
        return
    t = np.arange(n) / rate
    hz = 440 * 2 ** ((midi - 69) / 12)
    phase = 2 * np.pi * hz * t
    env = np.minimum(t / (0.22 if pad else 0.014), 1) * np.minimum((n / rate - t) / (0.45 if pad else 0.09), 1)
    signal = (np.sin(phase) + 0.20 * np.sin(2 * phase + .14) + 0.08 * np.sin(3 * phase)) * env
    if not pad:
        signal *= np.exp(-3.2 * t)
    mix[i:i+n] += (signal * gain)[:, None] * np.array([np.cos(pan*np.pi/2), np.sin(pan*np.pi/2)])

chords = [(50,57,61,66), (47,54,57,62), (43,50,59,66), (45,52,59,64)]
for bar in range(13):
    start = bar * 4 * beat
    notes = chords[bar % 4] if bar < 12 else chords[0]
    for j,note in enumerate(notes):
        tone(start, note, 2.25 if bar < 12 else 2.9, .07, .23 + j*.18, True)
    for j,offset in enumerate([0,.75,1.5,2.5,3.25] if 1 < bar < 12 else [0,1.5]):
        note = notes[(bar + j) % 4]+12
        tone(start+offset*beat, note, 1, .13, .38+.2*(j%2))
        tone(start+offset*beat+.19, note, .65, .033, .75)
    if 1 < bar < 12:
        tone(start,notes[0]-12,.65,.22,.5)
        tone(start+1,notes[0]-12,.38,.14,.5)
mix *= np.minimum(np.arange(len(mix))[::-1] / (rate * .75),1)[:,None]
with wave.open(str(Path(__file__).parent/'public/score.wav'), 'wb') as f:
    f.setparams((2,2,rate,0,'NONE','not compressed'))
    f.writeframes((mix / np.max(np.abs(mix)) * 22500).astype('<i2').tobytes())
