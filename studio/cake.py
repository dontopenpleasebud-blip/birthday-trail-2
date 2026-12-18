"""Procedural strawberry shortcake. Run with blender -b -t 2 -P studio/cake.py.
Optional -- render in arguments renders the completed cake on a pink cyclorama.
Z axis in the studio becomes Three.js Y. The slice occupies angles 0 through pi/4.
"""
from pathlib import Path
from math import sin, cos, pi, atan2
from mathutils import Vector as V, Matrix as M
from mathutils.geometry import tessellate_polygon
import bpy, sys, tempfile
import numpy as np

root = Path(__file__).resolve().parent.parent
out = root/'dist'/'models'/'cake.glb'
tmp = tempfile.TemporaryDirectory()
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
rng = np.random.default_rng(81)
TAU = 2*pi
flat = V((0,0,0))
def polar(a,r=1,z=0):
    return V((sin(a)*r, -cos(a)*r, z))
def linear(rgb):
    return [((int(rgb[i:i+2],16)/255+.055)/1.055)**2.4 for i in (0,2,4)]
def material(name, color, roughness=.45, metal=0, field=None):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.use_backface_culling = True
    nt = mat.node_tree
    bs = nt.nodes.get('Principled BSDF')
    bs.inputs['Base Color'].default_value = (*linear(color),1)
    bs.inputs['Roughness'].default_value = roughness
    bs.inputs['Metallic'].default_value = metal
    if field is not None:
        H,W,_=field.shape
        rgba = np.ones((H,W,4),dtype=np.float32)
        rgba[:,:,:3] = np.clip(field/255,0,1)
        img=bpy.data.images.new(name, width=W, height=H, alpha=False)
        img.pixels.foreach_set(rgba.flatten())
        img.filepath_raw=str(Path(tmp.name)/f'{name}.png')
        img.file_format='PNG'
        img.save()
        img.pack()
        tex=nt.nodes.new('ShaderNodeTexImage')
        tex.image=img
        nt.links.new(tex.outputs[0],bs.inputs['Base Color'])
    return mat
def noise(h,w,k):
    # Smooth periodic random material patterns at three different scales
    y,x=np.mgrid[:h,:w]/k
    grid=rng.standard_normal((h//k,w//k))
    iy,ix=y.astype(int),x.astype(int)
    a,b=y-iy,x-ix
    a,b=a*a*(3-2*a),b*b*(3-2*b)
    fetch=lambda u,v:grid[(iy+u)%(h//k),(ix+v)%(w//k)]
    return (1-a)*((1-b)*fetch(0,0)+b*fetch(0,1))+a*((1-b)*fetch(1,0)+b*fetch(1,1))
def sponge():
    h,w=128,384
    y,x=np.mgrid[:h,:w]
    pores = noise(h,w,3)*.7+noise(h,w,1)*.2+noise(h,w,2)*.7
    cavity = np.clip(pores-1,.0,1.3)
    tint = (noise(h,w,8)*6 + noise(h,w,2)*8 + noise(h,w,1)*5 - cavity*63 +
            np.roll(cavity,2,axis=0)*13)
    crust = np.clip((abs(y/h-.5)-.34)/.16,0,1)**1.7
    return (np.array([251.,213,147]) + tint[:,:,None]*np.array([.67,1,1.12]) -
            crust[:,:,None]*np.array([42,74,69]))
def berry_texture():
    h=w=192
    y,x=np.mgrid[:h,:w]
    fruit=np.zeros((h,w,3))
    fruit[:]=[233,16,47]
    fruit+=(y/h)[:,:,None]**1.7*np.array([26,44,4])
    fruit+=noise(h,w,6)[:,:,None]*np.array([7.,3,6])
    u,v=x/w,y/h
    for i in range(9):
        n=[5,9,11,12,13,12,11,9,7][i]
        for j in range(n):
            xc = (j+.5+i*.5+rng.random()*.27)/n
            yc = (i+.9+rng.random()*.3)/10
            dx=((u-xc+.5)%1-.5)*n*5.2
            dy=(v-yc)*38
            rr=dx*dx+dy*dy
            fruit-=np.exp(-rr*.6)[:,:,None]*np.array([113,17,29])
            fruit+=np.exp(-(rr-2.8)**2*.23)[:,:,None]*np.array([14,8,8])
            col=np.exp(-rr*1.85)[:,:,None]
            fruit=(1-col)*fruit+col*np.array([255,197,97])
    return fruit
def gradient(*colors):
    stops=np.array([[int(c[i:i+2],16) for i in (0,2,4)] for c in colors])
    g=np.array([np.interp(np.linspace(0,len(stops)-1,48),np.arange(len(stops)),a) for a in stops.T])
    return np.repeat(g.T[:,None,:],8,axis=1)
sponge_mat=material('Butter sponge','ffffff',.84,0,sponge())
berry_mat=material('Wild strawberries','ffffff',.32,0,berry_texture())
cream=material('Vanilla chantilly','ffffff',.56,0,gradient('dda98f','ffead2','fff3df','fffbef','fff8eb'))
icing=material('Pearl icing','fff6e6',.49)
jam=material('Berry confit','cc2445',.24)
strawberry=material('Strawberry pieces','fa3455',.48)
mint=material('Pistachio','709644',.56)
gold=material('Brushed gold','ffb442',.216,.77)
plate_mat=material('Rose porcelain','ffe4e7',.26)
pearl=material('China','fff6ec',.31)
rose=material('Strawberry enamel','ee4a7c',.22,.11)
wick=material('Wick','532a22',.82)

class Builder:
    """All parts in one GLTF node share one mesh with named material slots."""
    def __init__(self,name,origin=(0,0,0)):
        self.name=name; self.origin=V(origin)
        self.v=[]; self.f=[]; self.fp=[]; self.mats=[]; self.uv=[]
    def add(self,pt,uv=(0,.65)):
        self.v.append(tuple(pt))
        self.uv.append(uv)
        return len(self.v)-1
    def face(self,ids,mat,smooth=True):
        if mat not in self.mats:self.mats.append(mat)
        self.f.append(tuple(ids))
        self.fp.append((self.mats.index(mat),smooth))
    def obj(self):
        m=bpy.data.meshes.new(self.name)
        m.from_pydata(self.v,[],self.f)
        for mat in self.mats:m.materials.append(mat)
        for poly,(idx,smooth) in zip(m.polygons,self.fp):
            poly.material_index=idx
            poly.use_smooth=smooth
        if any(mat in [cream,sponge_mat,berry_mat] for mat in self.mats):
            uvs=m.uv_layers.new(name="UVMap")
            uvdata=np.array(self.uv,dtype='float32')
            vertices=np.zeros(len(m.loops),dtype=np.int32)
            m.loops.foreach_get("vertex_index",vertices)
            uvs.data.foreach_set('uv',uvdata[vertices].flatten())
        ob=bpy.data.objects.new(self.name,m)
        scene.collection.objects.link(ob)
        ob.location=self.origin
        return ob
    def surface(self,mat,n,m,func,start=0,end=TAU,closed=False,uv=None,flip=False):
        rows=[]
        for j in range(m+1):
            row=[]
            for i in range(n+(0 if closed else 1)):
                a=start+(end-start)*i/n
                p=func(a,j,j/m)
                row.append(self.add(p,uv(a,j,i/n,j/m,p) if uv else (i/n,.05+.90*j/m)))
            # A lathe pole needs only one vertex and a fan of triangles.
            if all((V(self.v[k])-V(self.v[row[0]])).length_squared<1e-14 for k in row):
                del self.v[row[0]+1:]
                del self.uv[row[0]+1:]
                row=[row[0]]*len(row)
            rows.append(row)
        for j in range(m):
            p,q=rows[j],rows[j+1]
            for i in range(n):
                k=(i+1)%len(p)
                f=tuple(dict.fromkeys((p[i],p[k],q[k],q[i])))
                if len(f)<3:continue
                self.face(f[::-1] if flip else f,mat)
        return rows
    def lathe(self,mat,profile,n=80,origin=flat,R=None):
        def fn(a,j,t):
            p=polar(a,*profile[j])
            return origin+(R@p if R else p)
        return self.surface(mat,n,len(profile)-1,fn,closed=True)
    def ball(self,mat,origin,sizes,n=12,m=7,R=None):
        if isinstance(sizes,(int,float)):sizes=(sizes,)*3
        def fn(a,j,t):
            r=sin(t*pi)
            p=V((sin(a)*sizes[0]*r,-cos(a)*sizes[1]*r,-cos(t*pi)*sizes[2]))
            return origin+(R@p if R else p)
        self.surface(mat,n,m,fn,closed=True)
    def ring(self,mat,r,z,d,n=96):
        self.lathe(mat,[(r+cos(a*pi/4)*d,z+sin(a*pi/4)*d) for a in range(9)],n)
    def wedge(self,mat,profile,start,end,n,dynamic=None):
        """Spin profile over angular sector, physically cap both exposed cut faces."""
        ys=[z for r,z in profile]
        lo,hi=min(ys),max(ys)
        def param(a,j):
            r,z=profile[j]
            if dynamic:return dynamic(a,r,z,j)
            return r,z
        def fn(a,j,t):return polar(a,*param(a,j))
        def uv(a,j,u,t,p):return (a*1.165,.005+.99*(p.z-lo)/(hi-lo))
        self.surface(mat,n,len(profile)-1,fn,start,end,False,uv)
        for sign,a in [(-1,start),(1,end)]:
            contour=[V(param(a,j)) for j in range(len(profile)-1)]
            idx=[self.add(polar(a,v.x,v.y),(v.x,.005+.99*(v.y-lo)/(hi-lo))) for v in contour]
            for tri in tessellate_polygon([contour]):
                ids=[idx[v] for v in tri]
                d,e,f=[V(self.v[i]) for i in ids]
                front=(e-d).cross(f-d).dot(polar(a+pi/2))
                self.face(ids if sign*front>0 else ids[::-1],mat,False)

def plate():
    b=Builder('Plate')
    b.lathe(plate_mat,[(0,.045),(.76,.045),(.8,.014),(.824,0),(.88,0),(.914,.035),(1.1,.05),(1.42,.075),(1.57,.124),(1.618,.163),(1.62,.18),(1.608,.193),(1.57,.196),(1.45,.171),(1.35,.16),(.0,.16)],112)
    b.ring(gold,1.598,.19,.014,112)
    b.ring(gold,1.484,.18,.006,112)
    b.ring(gold,.872,.009,.009)
    b.obj()

def swirl(b,a,r,h,radius,base):
    # Extruded fluted star nozzle with a spiral and a bent tip
    origin=polar(a,r,base)
    profile=[(.76,0),(.99,.095),(1,.25),(.94,.42),(.82,.59),(.65,.72),(.46,.83),(.27,.91),(.13,.962),(.01,1)]
    def func(b,j,t):
        w,y=profile[j]
        d=radius*w*(1+.175*cos(6*b-6*y))
        return origin+polar(b,d,h*y)+polar(a+.9,.068*y**3)
    b.surface(cream,24,len(profile)-1,func,closed=True)

def berry(b,a):
    R=M.Rotation(a,3,'Z')@M.Rotation(.33,3,'X')
    org=polar(a,.99,.573)
    def fn(theta,j,t):
        w=sin(t*pi)**.59
        p=polar(theta,.16*w*(.68+.67*t),.326*t)
        p.y-=.03*t*t
        return org+R@p
    b.surface(berry_mat,18,13,fn)
    for i in range(6):
        phi=TAU*i/6
        def leaf(t,j,u):
            w=(.02+sin(pi*u))*.049*(1-abs(u-.42)) 
            return org+R@(V((0,-.03,.315))+polar(phi,u*.162,.027*sin(pi*u)-.043*u*u+.012*cos(t*pi))+polar(phi+pi/2,w*t))
        b.surface(mint,2,4,leaf,-1,1,flip=True)
    b.lathe(mint,[(.016,0),(.012,.034),(.001,.04)],6,org+R@V((0,-.03,.32)),R)

def decorate(b,wedges):
    # Clear radial lanes around both knife paths
    for k in wedges:
        a=(k+.5)*pi/4
        swirl(b,a-.095,1.015,.261,.224,.467)
        berry(b,a+.07)
        swirl(b,a+.267,1.067,.172,.093,.47)
        b.ball(gold,polar(a+.267,1.064,.646),.037,10,6)
        b.ball(icing,polar(a-.25,.84,.524),.072)
        b.ball(gold,polar(a-.16,.75,.507),.033,10,6)
        b.ball(rose,polar(a+.275,.826,.51),.034,9,5)
        for delta in (.03,-.041):
            b.ball(gold,polar(a+delta,1.19,.497),.019,8,5)

def squeeze(ob, phase):
    # Freshly piped filling has a taller profile and a smaller footprint.
    # Squeezing it about 30% spreads it by a similar volume, with subtle
    # individual peaks and troughs driven by the angle around the sponge.
    initial=ob.shape_key_add(name='Fresh',from_mix=False)
    final=ob.shape_key_add(name='Squeeze',from_mix=False)
    for base,vert in zip(initial.data,ob.data.vertices):
        x,y,z=vert.co
        a=atan2(x,-y)
        rim=min(1.,(x*x+y*y)*.65)**2
        ripple=sin(12*a+phase)*.022+cos(21*a-phase*2.)*.012
        radius=.856 + rim*(ripple-.008*cos(z*39.27))
        rise=1.4 + rim*(.105*sin(12*a+phase-.3)+.04*cos(27*a))
        base.co=vert.co=(x*radius,y*radius,z*rise)
    final.value=1
    ob.data.update()

def build():
    plate()
    for sliced in (False,True):
        prefix='Slice' if sliced else ''
        start,end,n,wedges=((0,pi/4,18,range(1)) if sliced else (pi/4,TAU,126,range(1,8)))
        for i in range(3):
            y=.16+.52*i
            b=Builder(f'{prefix}Layer{i+1}',(0,0,y))
            def crumb(a,r,h,j):
                if j in (1,6,7,8):
                    return r,h
                return (r+(sin(47*a+j*.43)*.004+sin(36*a+i)*.005+cos(11*a+j)*.003) if r else 0,h)
            b.wedge(sponge_mat,[(0,0),(1.219,0),(1.247,.012),(1.261,.033),(1.266,.10),(1.267,.21),(1.26,.31),(1.247,.347),(1.23,.36),(0,.36),(0,0)],start,end,n,crumb)
            if i==0:
                for k in wedges:
                    for j in range(6):
                        a=(k+(j+.5)/6)*pi/4
                        b.ball(cream,polar(a,1.245,.054),(.088,.095,.082),9,6,M.Rotation(a,3,'Z'))
            if i==2:
                def drips(a,r,z,j):
                    t=(.5+.5*cos(16*a+.35))**2.15
                    drop=(.05+.12*(.5+.5*sin(5*a+1.3)))*t
                    blend=[0,0,0,0,.82,1,1,1,.78,.39,.05,0,0,0,0][j]
                    return r,z-drop*blend
                b.wedge(icing,[(0,.36),(1.23,.36),(1.247,.347),(1.26,.31),(1.277,.275),(1.28,.245),(1.29,.24),(1.303,.255),(1.31,.293),(1.31,.374),(1.298,.428),(1.268,.464),(1.206,.48),(0,.48),(0,.36)],start,end,n*2,drips)
                decorate(b,wedges)
            b.obj()
            if i<2:
                b=Builder(f'{prefix}Cream{i+1}',(0,0,y+.36))
                def cream_edge(a,r,z,j):
                    if z in (0,.16):return r,z
                    w=sin(a*11+i*2)*.5 +.28*cos(a*17+1)-.22*cos(a*35)
                    return (r+.017*w if r else 0,z+.013*w if r else z)
                b.wedge(cream,[(0,0),(1.23,0),(1.26,-.008),(1.288,.015),(1.298,.039),(1.292,.055),(1.268,.076),(1.14,.062),(0,.058),(0,0)],start,end,n,cream_edge)
                b.wedge(jam,[(0,.058),(1.14,.062),(1.268,.076),(1.275,.089),(1.26,.104),(1.13,.1),(0,.1),(0,.058)],start,end,n,cream_edge)
                b.wedge(cream,[(0,.1),(1.13,.1),(1.26,.104),(1.28,.099),(1.291,.114),(1.287,.143),(1.267,.167),(1.219,.16),(0,.16),(0,.1)],start,end,n,cream_edge)
                for k in wedges:
                    for q in range(4):
                        a=(k+(q+.5)/4)*pi/4
                        b.ball(strawberry,polar(a,1.244,.086),(.082,.053,.034),7,5,M.Rotation(a,3,'Z'))
                squeeze(b.obj(),i*2.18)

def candles():
    for i,(x,z,hexcolor) in enumerate([(-.51,-.01,'ff739e'),(-.17,-.11,'ffd17c'),(.17,-.11,'c098ef'),(.51,-.01,'ff82ad')]):
        wax=material('Candy wax '+str(i+1),hexcolor,.38)
        b=Builder('Candle'+str(i+1),(x,-z,1.68))
        b.lathe(wax,[(0,-.025),(.061,-.025),(.066,.003),(.066,.681),(.063,.707),(.05,.718),(.028,.703),(0,.701)],20)
        b.lathe(wick,[(.006,.698),(.011,.702),(.011,.779),(.003,.79)],8)
        def stripe(a,j,t):
            return polar(a*TAU*3,.0669,.018+a*.617+t*.04)
        b.surface(pearl,60,1,stripe,0,1)
        def stripe2(a,j,t):
            return polar(a*TAU*3,.0671,.069+a*.617+t*.009)
        b.surface(gold,60,1,stripe2,0,1)
        b.obj()

def make_knife():
    b=Builder('Knife')
    # Each cross section moves clockwise around the blade, loft along +X
    section=[(.001,.026,.018,.002),(.037,.062,0,.01),(.162,.137,0,.018),(.35,.182,0,.02),(.7,.209,.002,.021),(1.20,.197,.001,.022),(1.34,.185,0,.022),(1.376,.167,.035,.021),(1.393,.152,.058,.019),(1.46,.151,.063,.019)]
    pts=[]
    for x,top,bottom,r in section:
        z=top*.55+bottom*.45
        points=[(x,0,bottom),(x,r*.73,bottom+.016),(x,r,z),(x,r,top-.006),(x,r*.76,top),(x,-r*.76,top),(x,-r,top-.006),(x,-r,z),(x,-r*.73,bottom+.016)]
        pts.append([b.add(pt) for pt in points])
    b.face(pts[0][::-1],gold,False)
    b.face(pts[-1],gold,False)
    for p,q in zip(pts,pts[1:]):
        for j in range(9):b.face((p[j],p[(j+1)%9],q[(j+1)%9],q[j]),gold,False)
    R=M.Rotation(pi/2,3,'Y')
    off=V((0,0,.106))
    b.lathe(gold,[(0,1.4),(.098,1.416),(.116,1.436),(.1,1.468),(.084,1.47),(.08,1.523),(.0,1.526)],18,off,R)
    b.lathe(rose,[(0,1.486),(.079,1.50),(.078,1.645),(.09,1.94),(.102,2.22),(.092,2.244),(0,2.256)],18,off,R)
    b.lathe(gold,[(.065,2.197),(.105,2.211),(.105,2.25),(.075,2.271),(.024,2.334),(0,2.342)],18,off,R)
    for d,r in [(1.53,.081),(1.58,.08),(2.16,.102)]:
        b.lathe(gold,[(r-.003,d-.009),(r+.002,d-.004),(r+.002,d+.005),(r-.004,d+.009)],16,off,R)
    return b.obj()

def camera_render(test):
    ob=bpy.data.objects.get("Knife")
    ob.hide_render=True
    if 'fresh' in sys.argv:
        for node in bpy.data.objects:
            if 'Cream' in node.name:node.data.shape_keys.key_blocks['Squeeze'].value=0
            if 'Layer2' in node.name:node.location.z+=.35
            if 'Cream2' in node.name:node.location.z+=.35
            if 'Layer3' in node.name:node.location.z+=.7
            if 'Candle' in node.name:node.location.z+=.7
    if test:
        for node in bpy.data.objects:
            if node.name.startswith('Slice'):
                node.location+=polar(.393,.99,.065)
    def point(ob,dest):
        ob.rotation_euler=(V(dest)-ob.location).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add(location=(-1.92,-8.3,4.03) if test else (.19,-8.8,3.68))
    cam=bpy.context.object
    cam.data.type='ORTHO'
    cam.data.ortho_scale=4.27 if test else 3.88
    point(cam,(0,-.1,1.04))
    scene.camera=cam
    def lamp(pos,power,radius,tint):
        bpy.ops.object.light_add(type='AREA',location=pos)
        light=bpy.context.object
        light.data.shape='DISK'
        light.data.size=radius
        light.data.energy=power
        light.data.color=tint
        point(light,(0,0,1))
    lamp((-3.5,-3.5,5.5),240,4,(1,.88,.8))
    lamp((3,2,5),340,3,(1,.91,.75))
    lamp((4,-3,3.5),80,3,(1,.83,.92))
    scene.world=bpy.data.worlds.new('Sky')
    scene.world.color=(.59,.585,.59)
    bpy.ops.mesh.primitive_plane_add(size=40,location=(0,0,-.005))
    bpy.context.object.data.materials.append(material('Clouds','ffbdd1',.62))
    scene.render.engine='CYCLES'
    scene.cycles.samples=12
    scene.cycles.max_bounces=3
    scene.cycles.use_denoising=False
    scene.render.resolution_percentage=100
    scene.render.resolution_x=660
    scene.render.resolution_y=580
    scene.view_settings.view_transform="Standard"
    if 'fresh' in sys.argv:
        cam.data.ortho_scale=4.8
        point(cam,(0,-.1,1.39))
    scene.view_settings.exposure=-.55
    scene.render.filepath=str(Path.cwd()/('fresh.png' if 'fresh' in sys.argv else 'slice.png' if test else 'cake.png'))
    bpy.ops.render.render(write_still=True)
build()
candles()
make_knife()
out.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',export_animations=False,export_morph=True,export_morph_normal=True,export_yup=True,export_extras=False,export_image_format='AUTO')
print('Cake bytes:',out.stat().st_size)
if 'render' in sys.argv:
    camera_render('slice' in sys.argv)
