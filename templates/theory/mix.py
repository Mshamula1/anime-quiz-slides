import json, numpy as np, soundfile as sf
SR=24000; S=json.load(open('sim.json')); TL=json.load(open('timeline.json')); DUR=TL['dur']; N=int(SR*DUR)
rng=np.random.default_rng(5); mus=np.zeros(N); fx=np.zeros(N); vo=np.zeros(N)
def add(b,x,t,g=1):
    i=int(t*SR); j=min(N,i+len(x))
    if 0<=i<N: b[i:j]+=x[:j-i]*g
nf=lambda m:440*2**((m-69)/12)
def lp1(x):
    y=np.copy(x)
    for _ in range(3): y=np.convolve(y,np.ones(6)/6,'same')
    return y*4
def pluck(f,d=0.35):
    n=int(d*SR); t=np.arange(n)/SR; x=np.sin(2*np.pi*f*t)+0.15*np.sin(4*np.pi*f*t)
    return x*np.exp(-t*9)*np.minimum(1,t*400)
# bounce = next note of a looping melody (the satisfying "musical ball" sound)
mel=[72,76,79,84,79,76,74,77,81,86,81,77,72,76,79,83,86,83,79,76]
import os
DRONE=os.environ.get('BG')=='drone'
if DRONE:
    # FPV motor whine that follows the drone's speed (same profile as drone.js), quiet under the voice
    tt=np.arange(N)/SR; v=48+16*np.sin(tt*0.55)+8*np.sin(tt*1.7+1); f0=140+5.5*(v-30)+np.sin(tt*31)*3
    ph=2*np.pi*np.cumsum(f0)/SR; w=np.sin(ph)+0.5*np.sin(2*ph)+0.3*np.sin(3.01*ph)+0.2*np.sin(4*ph)
    w=w*(0.75+0.25*np.sin(tt*2*np.pi*9))+rng.uniform(-1,1,N)*0.25
    w=np.convolve(w,np.ones(5)/5,'same'); fx+=w*0.045
k=0
for e in ([] if DRONE else S['events']):
    if e['kind']=='bounce': add(fx,pluck(nf(mel[k%len(mel)]-12),0.25),e['t'],0.07+0.04*e['v']); k+=1
    elif e['kind']=='break':
        n=int(0.5*SR); t=np.arange(n)/SR; glass=rng.uniform(-1,1,n)*np.exp(-t*14); glass=np.diff(np.concatenate([[0],glass]))
        add(fx,lp1(glass),e['t'],0.07)
        for m in (72,76,79): add(fx,pluck(nf(m),0.4),e['t'],0.035)
    elif e['kind']=='level':
        for i,m in enumerate([72,76,79,84,88]): add(fx,pluck(nf(m),0.4),e['t']+i*0.07,0.08)
# soft beat underneath (100 bpm): kick, hat, sub bass
B=60/100; t=0.0; s=0
while t<DUR-1:
    n=int(0.2*SR); tt=np.arange(n)/SR
    root=[45,41,43,40][(s//8)%4]; nn=int(B/2*SR); add(mus,np.sin(2*np.pi*nf(root)*np.arange(nn)/SR)*np.exp(-np.arange(nn)/SR*3),t,0.25)
    t+=B/2; s+=1
for l in TL['lines']:
    x,_=sf.read(f"audio/vo{l['i']}.wav"); add(vo,x,l['t'])
env=np.convolve(np.abs(vo),np.ones(2400)/2400,'same'); duck=1-0.5*np.clip(env/0.04,0,1)
mix=(mus*0.55+fx)*duck+vo*1.4
mix=np.tanh(mix*1.1)/np.tanh(1.1); rms=np.sqrt(np.mean(mix**2)); mix*=min(10**(-16/20)/rms,0.98/np.max(np.abs(mix)))
f=int(0.5*SR); mix[-f:]*=np.linspace(1,0,f)
sf.write('mix.wav',mix.astype(np.float32),SR); print('ok',20*np.log10(np.sqrt(np.mean(mix**2))))
