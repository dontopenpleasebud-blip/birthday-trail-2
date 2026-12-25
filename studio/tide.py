"""Render the fallback film with the very same shader as the live scene.
Requires NumPy, Pillow, moderngl with EGL, and FFmpeg. Pass a directory
to render a contact sheet's worth of sample frames instead of the movie.
"""
from pathlib import Path
import sys, subprocess
import numpy as np
from PIL import Image
import moderngl as gl
root=Path(__file__).resolve().parents[1]
ctx=gl.create_standalone_context(backend='egl')
vert='''#version 330
in vec2 pos;
void main(){gl_Position=vec4(pos,0.,1.);}'''
frag='#version 330\n'+(root/'src/tide.glsl').read_text().replace('precision highp float;','')
prog=ctx.program(vertex_shader=vert,fragment_shader=frag)
buf=ctx.buffer(np.array([-1,-1,3,-1,-1,3],'f').tobytes())
vao=ctx.vertex_array(prog,[(buf,'2f','pos')])
sky=Image.open(root/'site/night.webp').convert('RGB').transpose(Image.Transpose.FLIP_TOP_BOTTOM)
tex=ctx.texture(sky.size,3,sky.tobytes())
tex.repeat_x=tex.repeat_y=False
tex.use(0)
prog['skyMap']=0
def noise():
    n=95431
    for _ in range(256*256*3):
        n=(1664525*n+1013904223)%4294967296
        yield n>>24
cloud=ctx.texture((256,256),3,bytes(noise()))
cloud.use(1)
prog['noiseMap']=1
def camera(size):
    prog['size']=size
    fb=ctx.simple_framebuffer(size,components=3)
    fb.use()
    def image(time):
        prog['sec']=time
        vao.render()
        return fb.read(components=3,alignment=1)
    return image
if len(sys.argv)>1:
    folder=Path(sys.argv[1])
    folder.mkdir(exist_ok=True,parents=True)
    for w,h in [(300,596),(496,280)]:
        image=camera((w,h))
        for i,t in enumerate([.6,1.36,1.78,2.21,2.45,2.62,2.78,2.88,3.23,3.81,4.54,5.31]):
            frame=Image.frombytes('RGB',(w,h),image(t)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            frame.save(folder/(str(w)+'-%02d'%i+'.png'))
else:
    w,h=1280,820
    image=camera((w,h))
    cmd=['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',str(w)+'x'+str(h),'-framerate','30','-i','-','-vf','vflip','-an','-c:v','libx264','-threads','2','-preset','fast','-crf','25','-pix_fmt','yuv420p','-movflags','+faststart',str(root/'site'/'tide.mp4')]
    with subprocess.Popen(cmd,stdin=subprocess.PIPE) as out:
        for i in range(177):
            out.stdin.write(image(i/30))
    if out.returncode:raise RuntimeError('Encoding failed')
