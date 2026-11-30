"""Frame-cued score and foley for the motion edit. All sounds synthesized here."""
from pathlib import Path
import wave
import numpy as np

sr = 48000
audio = np.zeros((635 * sr // 30, 2))
rng = np.random.default_rng(2084)

def layer(frame, signal, pan=.5):
    start = round(frame * sr / 30)
    n = min(len(signal),len(audio)-start)
    if n>0:
        audio[start:start+n] += signal[:n,None] * [np.cos(pan*np.pi/2),np.sin(pan*np.pi/2)]

def note(f,midi,seconds=.42,amp=.15,pan=.5):
    t=np.arange(int(sr*seconds))/sr
    a=2*np.pi*440*2**((midi-69)/12)*t
    env=(1-np.exp(-t*330))*np.exp(-t*4.8)*np.minimum(1,(seconds-t)/.06)
    layer(f,(np.sin(a+.75*np.sin(2*a)*np.exp(-t*15))+.13*np.sin(3*a))*env*amp,pan)

def tick(f,low,amp,pan=.5):
    t=np.arange(int(sr*.12))/sr
    layer(f,(np.sin(2*np.pi*(low*t+.7*(1-np.exp(-55*t))))+rng.normal(0,.4,len(t)))*np.exp(-t*87)*amp,pan)

def air(f,frames):
    n=int(frames*sr/30)
    noise=rng.standard_normal(n)
    sm=np.convolve(noise,np.ones(22)/22,'same')
    layer(f,sm*np.sin(np.linspace(0,np.pi,n))**1.8*.47,.46)

for frame in range(0,530,15):
    if frame>=145:
        tick(frame,65,.16)
    if frame%30==15 and frame>=255:
        tick(frame+7,2500,.052,.68)
for i,f in enumerate([0,34,86,125,158,204,242,266,306,359,388,413,466,500,538,590]):
    root=[50,50,47,47,43,43,45,45,47,47,50,50,43,45,50,50][i]
    note(f,root,1.1,.23)
    for j,interval in enumerate([7,14,16]):
        note(f+j*2,root+interval,1.24,.075,.25+j*.24)
for i,f in enumerate(range(4,48,3)):tick(f,830+i%4*110,.06,.35+i*.019)
for i in range(5):note(96+i*4,69+i,.12,.085)
for f,n in [(59,74),(69,54),(177,74),(184,78),(194,81),(315,78),(319,85),(401,78),(521,75),(588,74),(594,81)]:
    note(f,n,.55,.17)
for f,d in [(61,20),(145,19),(242,22),(281,24),(340,19),(389,20),(428,34),(497,22),(520,18),(579,14)]:air(f,d)
for j,m in enumerate([50,57,66,69,74]):
    note(592+j*2,m,1.5,.12,.22+j*.12)
audio=np.tanh(audio*1.6)
audio *= np.clip(np.arange(len(audio))[::-1]/(sr*.5),0,1)[:,None]
with wave.open(str(Path(__file__).parent/"public/v2/sound.wav"),"wb") as w:
    w.setparams((2,2,sr,0,"NONE","not compressed"))
    w.writeframes((audio/np.abs(audio).max()*25000).astype("<i2").tobytes())
