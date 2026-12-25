"""Build two original soft teddy GLBs. Run with blender -b -t 4 --python studio/bears.py
Optionally add -- /your/output/folder to also render inspection images (Cycles).
The model is drawn in three.js coordinates here, Y up and facing +Z.
Each animated piece has an unrotated pivot at the corresponding joint.
"""
import bpy, sys
from pathlib import Path
import numpy as np
from math import sin,cos,atan2,pi,sqrt,exp
from mathutils import Vector

OUT=Path(__file__).resolve().parent.parent/'site'/'models'
OUT.mkdir(parents=True,exist_ok=True)
CHECK=Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv else None
def bco(p): return (p[0],-p[2],p[1])
def clr(c):
    if isinstance(c,str): return np.array(tuple(bytes.fromhex(c)),dtype=float)/255
    return np.array(c)
def sat(x): return min(1,max(0,x))
def mix(a,b,k): return clr(a)*(1-sat(k))+clr(b)*sat(k)

# A periodic soft pile texture and its normal map. Slightly different angles
# of short hanks of fibers keep the surface natural at close distances.
def plush_maps(m):
    n=160
    rng=np.random.default_rng(412)
    y,x=np.indices((n,n))
    angle=0.6*np.sin(4*pi*y/n)*np.cos(6*pi*x/n)+0.4*np.sin(10*pi*(x+y)/n)
    field=np.zeros_like(angle)
    for width,weight in [(1,.16),(4,.4),(7,.6),(12,.26)]:
        source=rng.normal(size=(n,n))
        for k in range(width):
            field+=weight*source[(y+np.round(k*np.cos(angle)).astype(int))%n,
                (x+np.round(k*np.sin(angle)).astype(int))%n]/sqrt(width)
    field=(field-field.mean())/field.std()
    field=np.clip(field,-2.7,2.5)
    h=np.clip(.93+.053*field,0,1)
    normal=np.stack([.20*(np.roll(field,1,ax)-np.roll(field,-1,ax)) for ax in [1,0]]+[np.ones_like(h)],axis=2)
    normal=.5+.5*normal/np.linalg.norm(normal,axis=2,keepdims=True)
    nodes=m.node_tree.nodes
    link=m.node_tree.links.new
    shader=nodes['Principled BSDF']
    for i,img in enumerate([np.repeat(h[:,:,None],3,axis=2)**2.2,normal]):
        title=['Pile','Nap'][i]
        image=bpy.data.images.new(title,n,n,alpha=False)
        if i: image.colorspace_settings.name='Non-Color'
        image.pixels.foreach_set(np.concatenate([img,np.ones((n,n,1))],axis=2).astype('f').ravel())
        image.update()
        image.pack()
        t=nodes.new('ShaderNodeTexImage')
        t.image=image
        if i:
            normals=nodes.new('ShaderNodeNormalMap')
            normals.inputs['Strength'].default_value= .52
            link(t.outputs['Color'],normals.inputs['Color'])
            link(normals.outputs['Normal'],shader.inputs['Normal'])
        else:
            v=nodes.new('ShaderNodeVertexColor')
            v.layer_name='Dye'
            mult=nodes.new('ShaderNodeMixRGB')
            mult.blend_type='MULTIPLY'
            mult.inputs[0].default_value=1
            link(v.outputs['Color'],mult.inputs[1])
            link(t.outputs['Color'],mult.inputs[2])
            link(mult.outputs['Color'],shader.inputs['Base Color'])

def material(name,roughness,pile=False):
    m=bpy.data.materials.new(name)
    m.use_nodes=True
    p=m.node_tree.nodes['Principled BSDF']
    p.inputs['Roughness'].default_value=roughness
    if pile: plush_maps(m)
    else:
        v=m.node_tree.nodes.new('ShaderNodeVertexColor')
        v.layer_name='Dye'
        m.node_tree.links.new(v.outputs[0],p.inputs['Base Color'])
    return m

class Part:
    def __init__(self,name,origin,parent=None):
        self.name=name
        self.p=np.array(origin)
        self.v,self.f,self.uv,self.colors,self.ids=[],[],[],[],[]
        self.seams=[]
        self.parent=parent
        pieces.append(self)
    def pt(self,p,c,u=0,v=0):
        self.v.append(bco(p-self.p))
        self.colors.append(clr(c))
        self.uv.append((u,v))
        return len(self.v)-1
    def surf(self,n,m,func,mat=0,wrapped=True,flip=False,repeats=None):
        # Cylindrical indexing. Use loop UVs so position normals across
        # the back seam stay smooth while the repeated fabric tiles wrap.
        rows=[[func(i/n,j/m) for i in range(n+int(not wrapped))] for j in range(m+1)]
        for j in range(m):
            for i in range(n):
                k=(i+1)%len(rows[j])
                face=(rows[j][i],rows[j][k],rows[j+1][k],rows[j+1][i])
                self.f.append(face[::-1] if flip else face)
                self.ids.append(mat)
                if i==n-1 and repeats is not None: self.seams.append((len(self.f)-1,repeats))
    def ball(self,p,r,c,n=24,m=15,mat=0,rotate=0,shape=None,fuzz=0,shade=.12,uv=1):
        # Smooth rounded volumes in world coordinates with independent
        # sculpting and contact-occlusion colour functions.
        co,si=cos(rotate),sin(rotate)
        urep=max(1,round(max(r[0],r[2])*2*pi*3.5))
        vrep=max(1,round((r[1]+max(r[0],r[2]))*pi*1.65))
        def fn(u,v):
            a,t=(u-.5)*2*pi,(v-.5)*pi*.999
            x,y,z=cos(t)*sin(a),sin(t),cos(t)*cos(a)
            d=1+fuzz*rng.uniform(-1,1)
            X,Y,Z=shape(x,y,z) if shape else (x,y,z)
            X,Y,Z=X*r[0]*d,Y*r[1]*d,Z*r[2]*d
            col=clr(c(x,y,z) if callable(c) else c)*(1-shade*sat(.30-.7*y-.15*z))
            return self.pt((p[0]+co*X-si*Y,p[1]+si*X+co*Y,p[2]+Z),
                            col,urep*u,vrep*v*uv)
        self.surf(n,m,fn,mat,repeats=urep)
    def cord(self,points,r,c,mat=1,sides=6):
        def fn(u,v):
            i=round(v*(len(points)-1))
            a=2*pi*u
            p=points[i]
            w=points[min(i+1,len(points)-1)]
            b=points[max(i-1,0)]
            t=atan2(w[1]-b[1],w[0]-b[0])
            rr=(r(v) if callable(r) else r)
            return self.pt((p[0]-rr*sin(t)*sin(a),p[1]+rr*cos(t)*sin(a),
                p[2]+rr*cos(a)),c,u,v)
        self.surf(sides,len(points)-1,fn,mat,flip=True)
    def heart(self,p,r,c,mat=1):
        # A raised heart-shaped suede pad with rounded edges.
        def fn(u,v):
            a=-2*pi*u
            d=sin(pi*v*.999+.001)
            return self.pt((p[0]+r*d*sin(a)**3,p[1]+r*d*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)+1.7)/16,p[2]-r*.28*cos(v*pi)),c)
        self.surf(20,6,fn,mat)
    def build(self):
        mesh=bpy.data.meshes.new(self.name)
        mesh.from_pydata(self.v,[],self.f)
        mesh.update()
        obj=bpy.data.objects.new(self.name,mesh)
        bpy.context.collection.objects.link(obj)
        self.obj=obj
        obj.location=bco(self.p-(self.parent.p if self.parent else 0))
        if self.parent: obj.parent=self.parent.obj
        mats=sorted(set(self.ids))
        for k in mats: mesh.materials.append(materials[k])
        mesh.polygons.foreach_set('use_smooth',np.ones(len(self.f),dtype=bool))
        mesh.polygons.foreach_set('material_index',np.array([mats.index(k) for k in self.ids],dtype=np.int32))
        uv=mesh.uv_layers.new(name='Cloth')
        texcoords=np.asarray(self.uv,dtype='f')[np.asarray(self.f)]
        for i,repeats in self.seams: texcoords[i,1:3,0]=repeats
        uv.data.foreach_set('uv',texcoords.ravel())
        dye=mesh.color_attributes.new('Dye','BYTE_COLOR','POINT')
        dye.data.foreach_set('color_srgb',np.column_stack((np.clip(self.colors,0.,1.),np.ones(len(self.v)))).astype('f').ravel())
        mesh.color_attributes.active_color=dye
        mesh.update()

def bow(part,p,s,theta,c,d):
    # Tucked satin loops and folded tails; blended highlights are deliberately
    # built into the dye so they remain visible under the app's ambient light.
    def pos(x,y,z):
        return (p[0]+s*(x*cos(theta)-y*sin(theta)),
                p[1]+s*(x*sin(theta)+y*cos(theta)),p[2]+s*z)
    for side in [-1,1]:
        def loop(u,v):
            a=u*2*pi
            d0=sin(pi*(v*.998+.001))**.4
            w=.044+.117*v
            r=cos(a)
            x=side*(.022+.242*v-.015*d0*sin(a)**2)
            y=w*d0*sin(a)+.039*v
            folds=cos(7*a+.55*sin(3*a))*exp(-6*(v-.23)**2)
            z=.017+.096*r*d0*(.65+.35*v)+.013*folds*d0
            col=mix(d,c,.34+.66*v+.43*r+.31*folds-.37*exp(-38*(v-.19)**2))
            col=mix(col,'fff6e5',.22*exp(-75*(v-.74)**2)*max(0.,r))
            return part.pt(pos(x,y,z),col)
        part.surf(24,11,loop,1,flip=(side==1))
        def tail(u,v):
            a=u*2*pi
            k=sin(a)
            x=side*(.01+.145*v+k*(.048+.018*v))
            y=-.224*v-.041*abs(k)*v**5+.034*k
            z=.026*cos(a)+.023*sin(2*pi*v)-.02+.015*v
            return part.pt(pos(x,y,z),mix(d,c,.2+.5*cos(a)+.3*sin(2*pi*v)))
        part.surf(14,8,tail,1,flip=(side==-1))
    part.ball(pos(0,0,.060),(.066*s,.078*s,.052*s),c,18,11,1,theta)
    part.heart(pos(0,0,.108),.034*s,'fff2ae' if cream else 'ff9366',1)

def character(white):
    global pieces,cream,materials,rng
    bpy.ops.wm.read_factory_settings(use_empty=True)
    rng=np.random.default_rng(187)
    pieces=[]
    cream=white
    materials=[material('Brushed plush',.89,True),material('Satin and thread',.45),material('Polished buttons',.21)]
    coat=clr('ffedcf' if white else 'ce8452')
    muzzle=clr('fffaeb' if white else 'ffdda6')
    shadow=clr('c77b54' if white else '723426')
    ear=clr('ffb9aa' if white else 'ec9272')
    pad=clr('fd8f9a' if white else 'fa958d')
    ink='4d2721' if white else '43201d'
    pose=lambda x,y,z:(x*(1-.16*y),y,z*(1-.16*y))
    root=Part('Bear',(0.,0.,0.))
    root.ball((0,.706,0),(.413,.481,.353),lambda x,y,z:mix(coat,shadow,1.23*sat(y*2-.41)+.24*abs(x)**5),32,21,shape=pose,fuzz=.008)
    root.ball((0,.652,.186),(.315,.335,.192),lambda x,y,z:mix(muzzle,shadow,.49*sat(y)),26,16,fuzz=.005)
    root.ball((0,.514,-.355),(.135,.13,.115),coat,18,11,fuzz=.04)
    # Seam on the tummy patch.
    for a in np.linspace(0,2*pi,20,endpoint=False):
        x,y,z=.232*sin(a),.637+.246*cos(a),.186+.192*sqrt(max(.001,1-(.232*sin(a)/.315)**2-((.246*cos(a)-.015)/.335)**2))
        root.ball((x,y,z),(.019,.0045,.006),'dda482' if white else 'b46c47',6,5,0,-a)
    if white:
        root.heart((0,.664,.366),.104,'ff8799')
        root.heart((0,.665,.392),.061,'ffd8d8')
    head=Part('Head',(0,1.015,0),root)
    # Cheek fullness, a feathered blush, and ambient shadow around insets.
    def face(x,y,z):
        if z<0: return coat
        dx=abs(x)
        shade=.42*exp(-26*((dx-.815)**2+(y-.71)**2))
        shade+=.50*exp(-120*((dx-.428)**2+(y-.018)**2))
        shade+=.40*exp(-19*(dx**2+(y+.23)**2))
        shade+=.17*exp(-19*(dx**2+(y+.73)**2))
        hue=mix(coat,shadow,shade)
        blush=exp(-((dx-.61)/.215)**2-((y+.231)/.137)**2)
        return mix(hue,'ff789a' if white else 'ff777b',blush*.96)
    def cheek(x,y,z):
        return (x*(1-.085*y+.052*exp(-7*(y+.25)**2)),y,z)
    head.ball((0,1.422,.018),(.641,.541,.507),face,80,45,shape=cheek,fuzz=.004,shade=.14)
    for side in [-1,1]:
        which='L' if side<0 else 'R'
        # Petal shaped ears with dark piping and recessed rosy centres.
        pinna=Part("Ear"+which,(side*.386,1.655,-.034),head)
        pinna.ball((side*.477,1.78,-.036),(.236,.241,.163),coat,25,17,fuzz=.013)
        pinna.ball((side*.493,1.785,.014),(.167,.166,.124),lambda x,y,z:mix(ear,shadow,.47*abs(y)**3+.40*sat(-side*x)),20,13,fuzz=.009)
        # Each embroidered eye including the highlight and lashes blinks as one piece.
        ex=side*.279
        eye=Part('Eye'+which,(ex,1.437,.482),head)
        eye.ball((ex,1.437,.479),(.082,.096,.061),lambda x,y,z:mix('321b18','aa5a2f',sat(-y-.18)),23,14,2)
        eye.ball((ex-.003,1.447,.496),(.069,.076,.049),'28151b',18,10,2)
        eye.ball((ex-.022,1.477,.539),(.0245,.026,.009),'fffefd',14,9,2)
        eye.ball((ex+.025,1.424,.542),(.010,.011,.006),'fff3e9',10,7,2)
        if white:
            for h in (0,.014):
                eye.cord([(ex+side*(.062+.039*v),1.477+h+.022*v*v,.500-.02*v) for v in np.linspace(0,1,7)],lambda v:.009*(1-.86*v),ink,2)
        # Rounded expressive eyebrows.
        brow=Part('Brow'+which,(side*.28,1.592,.43),head)
        brow.cord([(side*(.227+.109*v),1.582+.021*sin(pi*v)+(v-.5)*(.016 if white else -.012),.018+.507*sqrt(1-((.227+.109*v)/.63)**2-((.164+.021*sin(pi*v))/.541)**2)+.003) for v in np.linspace(0,1,12)],lambda v:(.012 if white else .017)*(.02+sin(pi*v))**.47, 'a46448' if white else '663420')
        # Blush highlights.
        for q in [0,1]:
            x=.419+.043*q
            y=1.307+.018*q
            z=.018+.507*sqrt(1-(x/.686)**2-((y-1.422)/.541)**2)
            head.ball((side*x,y,z),(.009,.022,.01),'ffe5d6',8,6,1,-.45)
        arm=Part('Arm'+which,(side*.356,.906,0),root)
        arm.ball((side*.445,.731,.077),(.144,.278,.157),lambda x,y,z:mix(coat,shadow,.48*sat(y)),21,14,rotate=side*.416,shape=pose,fuzz=.011)
        arm.ball((side*.503,.632,.168),(.099,.117,.079),muzzle,16,11,rotate=side*.42)
        arm.heart((side*.503,.632,.242),.055,pad)
        leg=Part('Leg'+which,(side*.202,.464,0),root)
        leg.ball((side*.217,.342,.017),(.182,.239,.174),lambda x,y,z:mix(coat,shadow,.30*sat(y)),18,12,rotate=side*.14,fuzz=.014)
        foot=(side*.232,.179,.111)
        leg.ball(foot,(.202,.179,.234),coat,24,14,fuzz=.012)
        leg.ball((side*.232,.177,.263),(.153,.142,.092),muzzle,17,12)
        leg.heart((side*.232,.152,.35),.070,pad)
        for toe in (-1,0,1):
            leg.ball((side*.232+.066*toe,.255-.022*abs(toe),.336-.004*abs(toe)),(.022,.026,.015),pad,9,6,1,-.41*toe)
    # Muzzle, velvet nose, the little curved smile.
    head.ball((0,1.311,.473),(.225,.162,.109),muzzle,29,18,fuzz=.006)
    head.ball((0,1.365,.581),(.077,.051,.043),ink,20,12,1,shape=lambda x,y,z:(x*(1+.38*y),y,z))
    head.ball((-.024,1.384,.618),(.018,.008,.004),'ffd1ad',12,7,1,.27)
    lips=Part('Smile',(0,1.28,.58),head)
    lips.cord([(0,1.329,.584),(0,1.291,.586)],.009,ink)
    lips.ball((0,1.269,.577),(.047,.042,.009),ink,18,10,1)
    lips.ball((0,1.254,.585),(.033,.019,.005),'fc8990',16,10,1)
    for side in [-1,1]:
        lips.cord([(side*.102*v,1.298-.030*sin(pi*v),.586-.013*v*v) for v in np.linspace(0,1,15)],lambda v:.0095*(1-.80*v**8),ink)
    pout=Part('Pout',(0,1.28,.58),head)
    pout.cord([(.115*v,1.292-.051*v*v,.588-.014*v*v) for v in np.linspace(-1,1,18)],lambda v:.015-.007*abs(v*2-1),ink,1,9)
    wink=Part('Lids',(0,1.43,.47),head)
    for sign in [-1,1]:
        wink.cord([(sign*(.274+.089*u),1.435-.025*(1-u*u),.49-.04*u) for u in np.linspace(-1,1,14)],.014,ink,1,9)
    # Tiny tufts on the crown.
    for x,t in [(-.082,.55),(-.008,-.09),(.053,-.53)]:
        h=.099 if abs(x)<.02 else .082
        tuft=lambda a,b,c:(a*(1-.25*b)+.28*b*b,b,c*(1-.25*b))
        head.ball((x,1.921,.076),(.057,h,.063),coat,13,9,rotate=t,shape=tuft,fuzz=.015)
    # Flush marks sit on the rounded surface and fade by sinking into the pile.
    flush=Part("Flush",(0,1.30,.40),head)
    for sign in [-1,1]:
        for i in range(3):
            x=.34+.045*i
            y=1.306+.018*i
            z=.018+.507*sqrt(1-(x/.686)**2-((y-1.422)/.541)**2)
            flush.ball((sign*x,y,z+.008),(.013,.035,.014),'f04669' if white else 'fe6a6a',10,7,1,-.38)
    if white: bow(Part("Ribbon",(.446,1.775,.316),head),(.446,1.775,.316),1.08,-.39,'ff8baa','ac285b')
    else: bow(Part("Ribbon",(0,.943,.389),root),(0,.943,.389),.95,.02,'ffc34f','a7490f')
    for obj in pieces:
        obj.build()
        if obj.name in ['Pout','Lids','Flush']:obj.obj.scale=(.0001,)*3
    name='mochi' if white else 'cocoa'
    bpy.ops.export_scene.gltf(filepath=str(OUT/(name+'.glb')),export_format='GLB',export_vertex_color='ACTIVE',export_animations=False,export_yup=True,export_image_format='AUTO')
    if CHECK: render(name)

def render(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(OUT/(name+".glb")))
    scene=bpy.context.scene
    scene.render.engine='CYCLES'
    scene.cycles.samples=8
    scene.cycles.max_bounces=3
    scene.cycles.use_denoising=False
    scene.render.resolution_x=640
    scene.render.resolution_y=640
    scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='PNG'
    scene.view_settings.view_transform='Standard'
    target=Vector((0,0,1))
    scene.world=bpy.data.worlds.new('Day')
    scene.world.color=(.65,.59,.56)
    bpy.ops.object.camera_add(location=(0,-6,1.19))
    cam=bpy.context.object
    cam.data.type='ORTHO'; cam.data.ortho_scale=2.23
    cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
    scene.camera=cam
    for p,power,size in [((-2,-3,5),200,3),((3,-3,2),80,3),((1,1,3),90,2)]:
        bpy.ops.object.light_add(type='AREA',location=p)
        lamp=bpy.context.object
        lamp.data.energy=power; lamp.data.size=size
        lamp.rotation_euler=(target-lamp.location).to_track_quat('-Z','Y').to_euler()
    scene.render.filepath=str(CHECK/(name+'.png'))
    bpy.ops.render.render(write_still=True)

for is_white in [True,False]:
    character(is_white)
