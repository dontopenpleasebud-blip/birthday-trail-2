"""The walnut writing desk. blender -b -t 3 -P studio/desk.py"""
import bpy,math,random
from math import sin,cos,pi
from mathutils import Vector
from pathlib import Path
base=Path(__file__).resolve().parents[1]/'site'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
rng=random.Random(292)
def mat(name,c,metal=0,rough=.44):
    m=bpy.data.materials.new(name);m.use_nodes=True
    bs=m.node_tree.nodes['Principled BSDF']
    bs.inputs['Base Color'].default_value=(*[(int(c[i:i+2],16)/255)**2.2 for i in [0,2,4]],1)
    bs.inputs['Metallic'].default_value=metal
    bs.inputs['Roughness'].default_value=rough
    return m
wood=mat('Walnut','8a4231')
edge=mat('Carved edge','542333')
burled=mat('Chestnut','af5834')
gold=mat('Honey gold','ffb345',.68,.24)
foil=mat('Chased gold','ffe096',.48,.31)
wine=mat('Oxblood leather','812043',.03,.36)
ink=mat('Midnight ink','452059',.37,.15)
wax=mat('Beeswax','ffe5af',0,.28)
parts=[]
def put(m):
    ob=bpy.context.object
    ob.data.materials.append(m)
    parts.append(ob)
    return ob
def box(m,p,dim,r):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p)
    o=put(m);o.dimensions=dim
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    b=o.modifiers.new("Polish","BEVEL");b.width=r;b.segments=3;b.harden_normals=True
    bpy.ops.object.modifier_apply(modifier=b.name)
def bead(m,p,r):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=7,location=p)
    ob=put(m);ob.scale=r
    for f in ob.data.polygons:f.use_smooth=True
def line(m,points,d):
    path=bpy.data.curves.new('Chasing','CURVE');path.dimensions='3D'
    path.bevel_depth=d;path.bevel_resolution=0
    sp=path.splines.new('POLY');sp.points.add(len(points)-1)
    for a,p in zip(sp.points,points):a.co=(*p,1)
    o=bpy.data.objects.new('Thread',path)
    sc.collection.objects.link(o)
    bpy.context.view_layer.objects.active=o
    o.select_set(True)
    bpy.ops.object.convert(target='MESH')
    put(m)
def join(name,origin):
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:o.select_set(True)
    bpy.context.view_layer.objects.active=parts[0]
    bpy.ops.object.join()
    sc.cursor.location=origin
    bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
    ob=bpy.context.object;ob.name=name
    bpy.ops.object.transform_apply(location=False,rotation=True,scale=True)
    parts.clear()
    return ob
def spin(m,x,y,z,profile,n=24):
    verts=[(x+r*sin(i*pi*2/n),y-r*cos(i*pi*2/n),z+h) for r,h in profile for i in range(n)]
    faces=[]
    for k in range(0,len(verts)-n,n):
        for i in range(n):
            a=k+i;b=k+(i+1)%n
            faces.append((a,b,b+n,a+n))
    mesh=bpy.data.meshes.new('Turned')
    mesh.from_pydata(verts,[],faces)
    for f in mesh.polygons:f.use_smooth=True
    ob=bpy.data.objects.new('Detail',mesh);sc.collection.objects.link(ob)
    mesh.materials.append(m);parts.append(ob)
for side in [-1,1]:
    for y in [-.56,.52]:
        x=side*1.71
        spin(edge,x,y,-.251,[(.025,0),(.09,.05),(.064,.12),(.144,.31),(.138,.36),(.163,.4)],14)
        bead(gold,(x,y,-.181),(.096,.096,.029))
box(edge,(0,0,.225),(3.82,1.45,.375),.072)
box(wood,(0,0,.36),(3.98,1.56,.13),.046)
box(gold,(0,0,.422),(4.01,1.59,.04),.019)
box(wood,(0,0,.498),(4.05,1.63,.136),.062)
box(gold,(0,0,.569),(3.58,1.35,.021),.009)
box(wine,(0,0,.58),(3.53,1.30,.021),.009)
for side in [-1,1]:
    x=.91*side
    box(burled,(x,-.746,.197),(1.74,.071,.254),.035)
    box(wood,(x,-.791,.197),(1.60,.032,.173),.015)
    for j in range(6):
        z=.12+j*.028
        line(burled,[(x+i*.108,-.808,z+.008*sin(i*.77+j)) for i in range(-7,8)],.003)
    bead(gold,(x,-.841,.2),(.099,.06,.079))
    bead(foil,(x,-.894,.2),(.054,.026,.052))
    for d in [-1,1]:
        line(gold,[(x+.25*d,-.816,.2),(x+.44*d,-.816,.2),(x+.52*d,-.816,.251),(x+.69*d,-.816,.2),(x+.52*d,-.816,.149),(x+.44*d,-.816,.2)],.009)
    bead(gold,(side*1.926,-.793,.507),(.068,.048,.077))
for j in range(10):
    line(burled,[(-1.83+i*.153,-.75,.456+.098*rng.random()) for i in range(25)],.002)
# A fluted brass saucer and a candle with an uneven wax lip.
x,y=-1.45,.01
spin(gold,x,y,.59,[(0,0),(.22,0),(.30,.055),(.31,.085),(.26,.06),(.11,.05),(.08,.18),(.17,.20),(.18,.24),(0,.24)])
spin(wax,x,y,.813,[(.156,0),(.156,.51),(.163,.546),(.157,.573),(.106,.577),(.086,.55),(0,.551)])
for i in range(8):
    a=i*2*pi/8
    h=.025+.09*rng.random()
    bead(wax,(x+.152*sin(a),y-.152*cos(a),1.38-h),(.028,.028,h))
line(edge,[(x,y,1.362),(x+.008,y,1.427)],.013)
# Lacquered inkwell.
x,y=1.411,0
spin(ink,x,y,.59,[(0,0),(.192,0),(.213,.07),(.196,.203),(.109,.269),(.10,.316),(.115,.33),(.078,.337),(.08,.28),(0,.28)],12)
spin(gold,x,y,.59,[(.206,.055),(.22,.07),(.21,.093)])
spin(foil,x,y,.59,[(.111,.286),(.132,.3),(.13,.33),(.091,.34)])
join('Bureau',(0,0,0))
# The shaft and curved vanes pivot about the ink bottle.
origin=(x,y,.895)
def rib(t):
    return Vector((x+.58*t-.235*t*t,y+.21*t*t,.895+1.247*t))
line(foil,[rib(i/24) for i in range(25)],.018)
for d in [-1,1]:
    for i in range(24):
        a=.144+i*.033
        w=.172*sin((a-.14)*pi/.82)**.65*(.68+rng.random()*.32)
        line(foil if i%5==0 else gold,[rib(a),rib(a+.055)+Vector((w*d*.68,.011,.018)),rib(a+.116)+Vector((d*w,.036,.012))],.022 if i<19 else .014)
join('Quill',origin)
bpy.ops.export_scene.gltf(filepath=str(base/'models'/'desk.glb'),export_format='GLB',export_animations=False,export_yup=True)
def aim(o):
    o.rotation_euler=(Vector((0,0,.72))-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(0,-10,3.72))
cam=bpy.context.object;sc.camera=cam;aim(cam)
cam.data.type='ORTHO';cam.data.ortho_scale=4.4
for pos,c,p in [((-4,-3,5),(1,.8,.62),310),((4,-3,3),(.97,.66,.72),198),((.5,3,4),(1,.68,.35),520)]:
    bpy.ops.object.light_add(type='AREA',location=pos)
    ob=bpy.context.object;aim(ob);ob.data.energy=p;ob.data.size=3;ob.data.color=c
bpy.ops.object.light_add(type='POINT',location=(-1.45,-.08,1.52))
light=bpy.context.object.data;light.energy=19;light.color=(1,.48,.11);light.shadow_soft_size=.22
sc.world=bpy.data.worlds.new('Dusk');sc.world.color=(.28,.19,.36)
sc.render.engine='CYCLES';sc.cycles.samples=26;sc.cycles.max_bounces=3;sc.cycles.use_denoising=False
sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.view_settings.exposure=-.76
sc.render.resolution_x=880;sc.render.resolution_y=600;sc.render.resolution_percentage=100
sc.render.image_settings.file_format='WEBP';sc.render.image_settings.color_mode='RGBA';sc.render.image_settings.quality=89
sc.render.filepath=str(base/'stills'/'desk.webp')
bpy.ops.render.render(write_still=True)
