"""An original six-movement miniature for Bhargavi, plus nine sound cues.

Run python studio/score.py to regenerate dist/audio, or pass individual stems
such as cake and pop. Requires numpy, scipy and ffmpeg with libmp3lame.
All instruments, excitation signals, and the room impulse are synthesized here.
Music is mixed and reverberated on a circular buffer so tails cross the seam.
"""
import functools
import subprocess
import sys
from pathlib import Path
import numpy as np
from scipy import signal

DEST = Path(__file__).resolve().parents[1] / "dist" / "audio"
SR = 44100
TAU = 2 * np.pi
rng = np.random.default_rng(2026)


def clock(seconds):
    return np.arange(round(seconds * SR), dtype=np.float32) / SR


def filt(y, low, high):
    return signal.sosfilt(signal.butter(2, [low, high], 'bandpass', fs=SR, output='sos'), y, axis=0).astype('f')


def hiss(t, low=400, high=6000):
    y = filt(rng.standard_normal(len(t), dtype='f'), low, high)
    return y / (np.std(y) + 1e-8)


def rise(t, seconds):
    return 1 - np.exp(-t * (3 / seconds))


def hz(n):
    return 440 * 2 ** ((n - 69) / 12)


# Amplitudes and very slight inharmonicity evoke a felt piano, a musical
# comb, pizzicato strings, and the thinner overtones of a glass celesta.
@functools.lru_cache(180)
def pluck(kind, key):
    f = hz(key)
    t = clock(4.0 if kind == 'piano' else 2.7 if kind != 'pizz' else 1.1)
    theta = (TAU * f) * t
    v = np.zeros_like(t)
    if kind == 'piano':
        b = .00019 + .00045 * ((key - 57) / 30) ** 2
        # Neighborhood of the soundboard modes, varying hammer hardness,
        # and slightly spread unison strings with different decay rates.
        base = 1.45 * (275 / f)**.42
        for k, a in enumerate([1, .64, .31, .22, .105, .05, .025, .018, .032, .023, .010, .008], 1):
            if k * f > 9200:
                break
            w = theta * (k * (1 + .5*b*(k*k-1)))
            decay = base / (1 + .53*(k-1))
            gain = a * ((1.1 if k > 1 else .69) if key < 53 else 1)
            phi = rng.uniform(-.4, .4)
            vib = np.sin(w+phi) + .51*np.sin(w*1.00078 + phi+.026) + .37*np.sin(w*.99889 + phi-.017)
            v += gain * vib * np.exp(-t/decay) * (.36+.64*np.exp(-t*5/decay))
        v *= rise(t, .018) * .6
        v += .038 * hiss(t, 170, 2400) * rise(t, .008) * np.exp(-t*60)
    elif kind == 'pizz':
        for k, a in enumerate([1, .54, .19, .12, .14, .08, .06, .035], 1):
            v += a * np.sin(theta*k * (1+.00003*k*k) + .32*np.exp(-t*28)) * np.exp(-t*(5+k*3)*(f/300)**.27)
        v *= rise(t, .009)
        v += .105 * hiss(t, 150, 2050) * rise(t, .004) * np.exp(-t*98)
    else:
        modes = [(1, .83, .57), (1.002, .4, .75), (2.014, .093, .12),
                 (5.56, .054, .054), (8.71, .015, .029)] if kind == 'box' else [
                 (1, .84, .77), (.998, .33, .66), (2.002, .15, .36),
                 (3.99, .045, .12), (6.07, .025, .056)]
        for m, a, decay in modes:
            if m*f < 9950:
                v += a * np.sin(theta*m) * np.exp(-t*(f/720)**.42/decay)
        v *= rise(t, .011 if kind == 'box' else .021)
        v += .036 * hiss(t, 600, 4400) * rise(t, .002) * np.exp(-t*122)
    v[-1600:] *= np.linspace(1, 0, 1600)
    return v


# A small wavetable for each register folds the bow and body spectrum into
# a single oscillator. Each voice has its own phase, bow onset and vibrato.
@functools.lru_cache(50)
def wave(kind, band):
    phase = np.arange(16384) * TAU / 16384
    w = np.zeros_like(phase)
    for k in range(1, 31):
        partial = k*hz(band)
        if partial > 9000:
            break
        if kind == 'pad':
            a = .56**(k-1) / k
        elif kind == 'flute':
            a = [1, .114, .08, .052, .01][k-1] if k <= 5 else 0
        else:
            formant = 1 + .52*np.exp(-((partial-565)/150)**2) + .7*np.exp(-((partial-1360)/460)**2)
            a = formant * np.sinc(k/10.8) * np.exp(-partial/4400) / k**1.02
        w += a*np.sin(k*phase)
    return w.astype('f')


def bow(kind, key, seconds, length):
    count = dict(pad=3, strings=6, flute=1)[kind]
    t = clock(seconds)
    w = wave(kind, int(key/4)*4+2)
    s = np.zeros_like(t)
    for i in range(count):
        spread = ((i/(count-1))-.5) if count > 1 else 0
        f = hz(key) * (1 + spread*(.009 if kind=='strings' else .005))
        vibrato = rng.uniform(.036,.085) * rise(t, .46) * np.sin(TAU*rng.uniform(4.55,5.63)*t + rng.uniform(-2,2))
        drift = rng.uniform(.05,.15)*np.sin(TAU*t*rng.uniform(.37,.89)+rng.uniform(-2,2))
        phase = t*f + (vibrato+drift)*f/380 + rng.random()
        env = rise(t, .078 if kind=='flute' else rng.uniform(.30,.67))
        s += env * w[(phase*16384).astype(np.int32) % 16384]
    s /= np.sqrt(count)
    s += (.028 if kind=='flute' else .009) * hiss(t, 500, 4400) * rise(t,.16)
    s *= (1 - .19*np.cos(TAU*t/max(length, .2)))
    return s


def room(wet, circular, length):
    # Independent late reflections, shared early arrivals and a warmer tail.
    t = clock(length)
    out = np.zeros_like(wet)
    for side in range(2):
        late = hiss(t, 160, 6300) * np.exp(-t*6/length)
        late += hiss(t, 180, 2500) * np.exp(-t*4/length)
        late *= rise(t, .145) * np.clip((t-.024)*50, 0, 1)
        late *= .68 / np.linalg.norm(late)
        for ms, gain in [(19,.21),(42,.16),(64,.115),(110,.08),(168,.055)]:
            late[round((ms+rng.uniform(-4,4))*.001*SR)] += gain
        impulse = signal.fftconvolve(wet[:,side]*.7+wet[:,1-side]*.3, late)
        out[:,side] = impulse[:len(out)]
        if circular:
            out[:len(impulse)-len(out),side] += impulse[len(out):]
    return out


class Mix:
    def __init__(self, sec, units=0, verb=.42, tail=2.72):
        self.name = name
        self.period = sec
        self.circular = bool(units)
        self.unit = sec / max(units,1)
        self.verb, self.tail = verb, tail
        self.bus = np.zeros((round(SR*sec), 2), 'f')
        self.fx = np.zeros_like(self.bus)

    def emit(self, y, when, amp=1, pan=0, wet=1):
        start = round(when * SR)
        if self.circular:
            start %= len(self.bus)
        if start < 0 or start >= len(self.bus):
            return
        pan = np.clip(pan,-1,1)
        l, r = np.sqrt((1-pan)*.5), np.sqrt((1+pan)*.5)
        for side, gain in enumerate([l,r]):
            sig = (gain*amp*y).astype('f')
            count = min(len(sig),len(self.bus)-start)
            self.bus[start:start+count,side] += sig[:count]
            self.fx[start:start+count,side] += sig[:count]*wet
            if self.circular and count < len(sig):
                self.bus[:len(sig)-count,side] += sig[count:]
                self.fx[:len(sig)-count,side] += sig[count:]*wet

    def note(self, kind, beat, key, dur, vol, pan=0):
        long = kind in ('strings','pad','flute')
        length = self.unit * dur
        release = (.46 if kind != 'flute' else .17) if long else (.13 if kind=='piano' else .34)
        total = length + release
        y = bow(kind,key,total,length) if long else pluck(kind,key)[:round(total*SR)]
        t = clock(len(y)/SR)
        y = y * np.cos(np.clip((t-length)/release,0,1)*np.pi/2)**2
        when = (beat+.037*np.sin(beat*np.pi/8))*self.unit + rng.uniform(-.012,.012)
        pos = pan + (key-64)*.008 + rng.uniform(-.052,.052)
        self.emit(y, when, vol*rng.uniform(.92,1.05), pos, wet=1.4 if long else .95)

    def line(self, kind, beat, notes, vol, dur, pan=0):
        for event in notes:
            at, key, *opts = event
            length = opts[0] if opts else dur
            vel = opts[1] if len(opts)>1 else 1.0
            self.note(kind, beat+at, key, length, vel*vol, pan)

    def save(self):
        y = self.bus + room(self.fx,self.circular,self.tail)*self.verb
        if self.circular:
            # Roll the splice just ahead of the downbeat. Warm the filter
            # with the end of the circular mix before sampling beat one.
            y = np.roll(y, round(.028*SR), axis=0)
            prefix = SR // 8
            y = filt(np.concatenate((y[-prefix:],y)), 49, 11800)[prefix:]
        else:
            y = filt(y, 33, 15100)
            y[-1600:] *= np.linspace(1,0,1600)[:,None]
        # Mildly round only the transient peaks.
        rms = np.mean(y*y)**.5
        y *= (.131 if self.circular else .117) / max(rms,1e-9)
        y = np.tanh(y*1.12)*.81
        if self.circular:
            # Match the waveform on the two sides of the MP3 splice. A tiny
            # fade (3 ms each way) suppresses boundary noise on phone decoders.
            edge = np.sin(np.linspace(0,np.pi/2,round(.003*SR)))[:,None]**2
            y[:len(edge)] *= edge
            y[-len(edge):] *= edge[::-1]
        path = DEST/(self.name+'.mp3')
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),
                        '-ac','2','-i','-','-c:a','libmp3lame','-b:a','128k','-write_xing','1',str(path)],
                       input=y.astype('<f4').tobytes(),check=True)
        print(self.name, round(self.period,3), path.stat().st_size, flush=True)


# Bass, open fifth or octave, and three inner voices. The same F major
# palette and A-C-F pickup return in different registers across scenes.
chords = {
    'F': [41,48,53,57,60], 'F6': [41,48,57,60,62],
    'F/A':[45,53,57,60,65], 'Dm':[38,45,53,57,60],
    'Bb':[34,41,53,58,62], 'B9':[34,41,53,60,62],
    'Gm':[43,50,53,58,62], 'C':[36,43,52,55,60],
    'Cs':[36,43,53,55,60], 'Am':[45,52,55,60,64],
    'C/E':[40,48,55,60,64], 'C7':[36,43,52,55,58],
}


def bed(m, at, c, n, gain, kind='pad'):
    for i in (0,2,3,4):
        m.note(kind, at+.055*i, c[i] + (12 if i==0 else 0), n-.1,
               gain*(.86 if i==0 else 1), [-.15,0,-.40,.12,.45][i])


def lock():
    m = Mix(24,48,.50,3.1)
    lines = [
        [(0,69),(1,72),(2,77,3),(4.5,76,1.2,.67)],
        [(0,72),(2,67),(3,72,3)],
        [(0,69),(1,72),(2,74,2.8),(4,69)],
        [(0,65),(1.5,69),(3,72,3,.7)],
        [(0,70),(1,74),(2,77,3),(5,74,1.75,.7)],
        [(0,72,3),(2,69),(3,65,2.8)],
        [(0,67),(1,70),(2,74),(3,77,2.8,.8)],
        [(0,76,2),(1,72),(3,67,1.8),(5,64,1,.62)]
    ]
    for b, label in enumerate('F C/E Dm Am Bb F/A Gm C'.split()):
        a, c = b*6, chords[label]
        bed(m,a,c,6,.086)
        for i, j in enumerate([0,1,2,4,3,2]):
            m.note('piano',a+i,c[j]+(12 if j < 2 else 0),[4,3,2.5,2.5,2,1.5][i],
                   [.36,.19,.17,.26,.17,.17][i],-.26)
        m.line('box',a,lines[b],.49,2.3,.08)
        if b in (1,3,5,7):
            m.note('box',a+4.5,c[4]+24,2,.114,.42)
    m.save()


def portrait():
    m = Mix(26,64,.40,2.85)
    lines = [
        [(0,69,2.8),(2.5,72,1.6,.77),(4,77,3.8),(7,76,1,.74)],
        [(0,72,3),(3,67,1.2,.75),(4,64,2.6),(6.5,67,1.3,.72)],
        [(0,69,3),(2.5,72,1.5,.78),(4,74,3.3),(7,72,1,.64)],
        [(0,70,4.3),(4,65,3),(7,67,1,.68)],
        [(0,69,2.3),(2,72,1.6),(3.5,77,1.9),(5.5,81,2.1,.77)],
        [(0,79,2.7),(2,77,2.2,.85),(4,74,3.6)],
        [(0,72,2.1),(2,70,1.9),(4,69,2.1),(6,65,1.7,.72)],
        [(0,67,3.4),(4,64,3.5)]
    ]
    for b, label in enumerate('F C/E Dm Bb F/A Gm Bb C'.split()):
        a, c = b*8, chords[label]
        bed(m,a,c,8,.051 if b<4 else .072,'strings')
        for i,j in enumerate([0,1,2,3,4,3,2,1]):
            m.note('piano',a+i,c[j], 6.4 if i<2 else 3,
                   [.56,.27,.36,.22,.33,.22,.22,.16][i],-.20)
        m.line('piano',a,lines[b],.82,2,.06)
        if b in (0,4,5):
            m.note('celesta',a+4.03,lines[b][2][1],3,.092,.40)
    m.save()


def balloons():
    m = Mix(23.4,72,.37,1.92)
    lines = [
        [(0,69),(1.5,72),(2,77),(4,77)],
        [(0,76),(1.5,74),(2,72),(4,67)],
        [(0,69),(2,72),(3,74),(4.5,77)],
        [(0,74,2.7),(3,70),(4,65)],
        [(0,67),(1,70),(2,74),(4,77)],
        [(0,76),(2,72),(3,67),(5,67)],
        [(0,69),(1.5,72),(2,77),(3.5,79),(4,81)],
        [(0,79),(1,76),(2,72),(4,67)],
        [(0,69),(2,72),(3,74),(4.5,77)],
        [(0,74),(2,70),(4,65)],
        [(0,67),(1,70),(2,74),(4,72)],
        [(0,67),(1.5,64),(3,60,1.8)]
    ]
    for b, label in enumerate('F C Dm Bb Gm C F C/E Dm Bb Gm C'.split()):
        a,c = b*6,chords[label]
        bed(m,a,c,6,.045)
        for i,j in enumerate([0,3,1,4,2,3]):
            m.note('pizz',a+i,c[j],.82,[.94,.31,.49,.42,.36,.26][i],-.24)
        m.line('pizz',a,lines[b],.80,1,.11)
        m.line('celesta',a,lines[b],.22,.99,.05)
        if b in (3,5,9,11):
            m.note('flute',a+.04,lines[b][0][1],2.75,.144,.23)
        if b in (0,2,4,6,8,10):
            m.note('box',a+3.69,c[4]+24,1.4,.123,-.18)
    m.save()


def cake():
    m = Mix(25.2,72,.47,3.15)
    lines = [
        [(0,69,2.5),(2,72),(3,74,2.3)],
        [(0,72,2),(2,67),(4,64)],
        [(0,65,2),(2,70),(3,74,2.6)],
        [(0,72,2.6),(3,67,2.6)],
        [(0,69),(1.5,72),(2,74),(3,77,2.6)],
        [(0,76,3),(3,72,2.6)],
        [(0,74),(1,77),(2,81,2.8),(5,77)],
        [(0,79,2.2),(2,76),(3,72,2.7)],
        [(0,77),(1,79),(2,81),(3,84,2.6)],
        [(0,82,2.4),(2,79),(3,77,2.8)],
        [(0,74,2.5),(2,70),(3,67,2.8)],
        [(0,72,2.6),(3,67,2.6)]
    ]
    for b,label in enumerate('Dm Am Bb C Dm C/E Bb C F Gm Bb C7'.split()):
        a,c=b*6,chords[label]
        bed(m,a,c,6,.069+b*.003,'strings')
        m.note('piano',a,c[0],4.5,.79,-.1)
        m.note('pizz',a,c[0],1.5,.42,-.03)
        for i in [2,4]:
            for k in (2,3,4):
                m.note('pizz',a+i+k*.016,c[k],1,.31 if i==2 else .239,-.21)
            m.note('piano',a+i,c[1],1.9,.23,-.05)
        m.line('celesta',a,lines[b],.395,1.9,.03)
        if b>=4:
            m.line('strings',a,[(n[0],n[1]-12,n[2] if len(n)>2 else 1.1) for n in lines[b]],.156,1.9,.29)
        if b in (1,3,7,11):
            for i,k in enumerate([1,2,3,4]):
                m.note('box',a+4+i*.5,c[k]+12,1.45,.125+.025*i,.23)
    m.save()


def wish():
    m = Mix(27,48,.56,4.0)
    lines = [
        [(0,65,2.5),(2,69,1.5),(3.5,72,2.2)],
        [(0,70,2.75),(3,65,2.5)],
        [(0,69,2.4),(2,72,1),(3,77,2.8)],
        [(0,76,2.75),(3,72,2.5)],
        [(0,74,3.5),(4,70,2)],
        [(0,69,2.45),(2,65,2),(4.4,60,1.4,.76)],
        [(0,62,2.4),(2,67,1.75),(4,70,1.7,.71)],
        [(0,67,2.2),(2,64,3.1)]
    ]
    for b,label in enumerate('Dm Bb F C Gm F/A Gm C'.split()):
        a,c=b*6,chords[label]
        bed(m,a,c,6,.076)
        for i,j in enumerate([0,1,2,4]):
            m.note('piano',a+i,c[j],5-i*.48,[.52,.24,.23,.16][i],-.20)
        m.line('piano',a,lines[b],.61,2,.04)
        if b in (1,2,5):
            m.note('celesta',a+3.1,lines[b][-1][1]+12,2.9,.071,.28)
    m.save()


def finale():
    m = Mix(27.2,64,.46,3.72)
    lines = [
        [(0,69,2.4),(2,72,2),(4,77,3.5),(7.5,76,1,.71)],
        [(0,72,3.3),(3,67,1),(4,76,3.4)],
        [(0,77,2.7),(2.5,81,1.3),(4,79,2),(6,77,2)],
        [(0,74,2.8),(2.5,72,1.5),(4,70,3.5)],
        [(0,69,1.9),(2,72,1.9),(4,77,1.9),(6,81,2.1,.82)],
        [(0,79,2.7),(2.5,77,1.3),(4,74,2.3),(6,70,2,.8)],
        [(0,72,1.8),(2,77,1.9),(4,76,2),(6,72,1.8)],
        [(0,77,5.8),(6,72,1.8,.68)]
    ]
    for b,label in enumerate('F C/E Dm Bb F/A Gm Cs F'.split()):
        a,c=b*8,chords[label]
        bed(m,a,c,8,.094 if b<4 else .124,'strings')
        for i,j in enumerate([0,1,2,3,4,3,2,1]):
            m.note('piano',a+i,c[j], 6.6 if i<2 else 3.6,
                   [.71,.36,.40,.31,.44,.31,.27,.23][i],-.14)
        m.line('piano',a,lines[b],.81,2,.08)
        m.line('strings',a,[(n[0],n[1]-12,n[2]) for n in lines[b]],.204,2,.22)
        if b==6:
            m.note('piano',a+4,52,3.5,.43)
        for j in range(2):
            m.note('celesta',a+4.05+j*1.5,c[3+j]+12,2.7,.177,.43)
    m.save()


def noise(m, at, dur, low, high, gain, attack, decay, pan=0):
    t = clock(dur)
    m.emit(hiss(t,low,high)*rise(t,attack)*np.exp(-t/decay)*np.clip((dur-t)*28,0,1),
           at,gain,pan)


def pitch(m, at, f, final, amp, length, decay, slide=.026, pan=0):
    t = clock(length)
    phase = TAU * (t*final+(f-final)*slide*(1-np.exp(-t/slide)))
    m.emit(np.sin(phase)*rise(t,.006)*np.exp(-t/decay)*np.clip((length-t)*200,0,1),
           at,amp,pan)


def unlock():
    m = Mix(2.45,verb=.27,tail=1.68)
    for i, at in enumerate([.01,.058,.208,.31]):
        noise(m,at,.11,640,6400,.184,.004,.015)
        pitch(m,at,1030+i*135,535+i*124,.21,.13,.023)
        pitch(m,at,305,215,.76 if i>1 else .47,.23,.056,.012)
        pitch(m,at,2352,2348,.067,.29,.071)
    noise(m,.25,.70,395,4200,.033,.27,.24)
    for i, key in enumerate([65,69,72,77,84]):
        m.emit(pluck('box',key), .36+i*.089,.27-i*.026,-.27+i*.13)
    m.save()


def pop():
    m = Mix(.58,verb=.15,tail=.42)
    noise(m,.006,.13,150,5400,.41,.003,.022)
    noise(m,.008,.24,135,1300,.40,.008,.036)
    pitch(m,.003,556,93,1,.19,.033,.014)
    pitch(m,.005,1310,310,.45,.116,.017,.01)
    noise(m,.016,.23,1400,7000,.091,.01,.028)
    m.save()


def thump():
    m = Mix(.69,verb=.125,tail=.54)
    pitch(m,.009,186,72,1.05,.4,.119,.028)
    pitch(m,.016,287,112,.30,.21,.071,.029)
    noise(m,.01,.37,85,820,.24,.018,.062)
    noise(m,.048,.29,700,3200,.047,.068,.083)
    pitch(m,.09,460,970,.102,.15,.046,.068)
    m.save()


def chime():
    m = Mix(1.86,verb=.38,tail=1.27)
    for offset,k,g in [(0,77,.51),(.098,81,.41),(.24,84,.23)]:
        m.emit(pluck('celesta',k), offset, g)
    m.save()


def fire():
    m = Mix(1.69,verb=.26,tail=1.27)
    noise(m,.02,.94,150,810,.24,.21,.29)
    noise(m,.16,.96,60,249,.68,.14,.21)
    noise(m,.12,.83,740,4600,.125,.11,.21)
    pitch(m,.173,230,68,.45,.82,.16,.062)
    for i in range(30):
        x = rng.uniform(.20,1.12)
        noise(m,x,.058,1450,7400,rng.uniform(.021,.11),.003,.009,rng.uniform(-.7,.7))
    m.save()


def puff():
    m = Mix(1.34,verb=.16,tail=.89)
    for i in range(4):
        noise(m,.03+i*.117,.64,185+50*i,950+320*i,.2,.14,.15,-.33+i*.2)
        noise(m,.06+i*.122,.59,630,5800,.056,.18,.14,-.3+i*.18)
    m.save()


def cut():
    m = Mix(.95,verb=.16,tail=.72)
    noise(m,.01,.52,300,1800,.14,.18,.18)
    noise(m,.05,.32,1100,6100,.063,.135,.16)
    for i in range(15):
        noise(m,.054+i*.015,.068,900,3900,.035,.006,.019,rng.uniform(-.4,.4))
    noise(m,.33,.142,250,5000,.106,.004,.027)
    for f,g in [(750,.114),(1170,.108),(1680,.046),(2840,.02)]:
        pitch(m,.334,f,f-11,g,.51,.105)
    m.save()


def sparkle():
    m = Mix(2.67,verb=.61,tail=2.15)
    for i,k in enumerate([65,69,72,74,77,81,84,86,89,84,81]):
        m.emit(pluck('box',k), .01+i*.089,.22*(1-i*.051),-.52+i*.10)
    noise(m,.03,1.96,2350,7000,.022,.72,.54)
    m.save()


def dive():
    # Air, a droplet with a rising resonant pitch, a submerged rush,
    # then a soft C suspended chord resolving to the finale's F major.
    m=Mix(6.04,verb=.48,tail=2.05)
    for i,k in enumerate([77,81,84]):
        m.emit(pluck('celesta',k),.086+i*.167,.15,-.43+.38*i)
    noise(m,.08,1.32,540,6900,.047,.71,.47)
    pitch(m,1.36,540,1281,.33,.284,.072,.062)
    pitch(m,1.352,285,92,.45,.5,.124,.035)
    noise(m,1.36,.8,410,7600,.154,.022,.068)
    for i in range(77):
        a=rng.uniform(0,1)
        t=1.37+a*.37 if i<22 else 2.79+1.26*a
        f=rng.uniform(420,2090)*(1 if i<22 else .54)
        pitch(m,t,f,f*rng.uniform(1.19,1.69),.061*(1-a*.69),.21,rng.uniform(.017,.052),.036,rng.uniform(-.82,.82))
    for i, note in enumerate([48,55,62,67]):
        m.note('strings',1.22+i*.13,note,1.3,.089,.15*i-.3)
    t=clock(4.33)
    for side in [-.58,.58]:
        for gain,lo,hi,width in [(.08,48,200,.81),(.093,137,820,.51),(.052,470,6100,.32)]:
            crest=np.exp(-((t-2.78)/width)**2)
            m.emit(hiss(t,lo,hi)*crest,.0,gain,side)
    pitch(m,2.82,180,55,.34,1.26,.46,.13)
    noise(m,2.85,1.3,50,330,.12,.087,.49)
    for i,key in enumerate([60,67,72,74,77,81,84]):
        m.emit(pluck('box',key),3.58+i*.172,.091+.012*i,.53-i*.17)
    for i,k in enumerate([53,60,69,72]):
        m.note('pad',3.86+i*.103,k,1.01,.127,.17*i-.25)
    m.emit(pluck('celesta',89),4.99,.154,.03)
    m.save()


def shutter():
    m=Mix(1.64,verb=.095,tail=.38)
    # Mechanical latch, curtain, then the paper feed slowing to a stop.
    for at,f in [(.004,1600),(.043,640),(.109,1080)]:
        noise(m,at,.129,370,7400,.36,.001,.016)
        pitch(m,at,f,f*.58,.17,.092,.018)
    t=clock(1.29)
    v=np.minimum(1,t*21)*np.minimum(1,(1.29-t)*7)
    a=TAU*np.cumsum(124*v**.35*(1+.036*np.sin(TAU*13*t)))/SR
    m.emit(v*(.015*np.sin(a)+.022*np.sin(3*a)+.009*np.sin(7*a)+.018*hiss(t,800,3600)),.224,1)
    noise(m,1.515,.105,230,4100,.17,.003,.028)
    m.save()

if __name__ == '__main__':
    cues = [lock,portrait,balloons,cake,wish,finale,unlock,pop,thump,chime,fire,puff,cut,sparkle,dive,shutter]
    DEST.mkdir(exist_ok=True,parents=True)
    for seed,render in enumerate(cues):
        name = render.__name__
        if len(sys.argv)>1 and name not in sys.argv[1:]:
            continue
        pluck.cache_clear()
        rng = np.random.default_rng(7400+seed)
        render()
