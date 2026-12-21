"""Procedural instant camera. Front faces -Y. Run with blender -b -P studio/camera.py."""
from pathlib import Path
import bpy,math
from math import pi,sin,cos
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
base=Path(__file__).resolve().parents[1]/'dist'
def paint(name,h,metal=0,rough=.31):
    m=bpy.data.materials.new(name);m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=tuple((v/255)**2.2 for v in bytes.fromhex(h))+(1,)
    p.inputs['Metallic'].default_value=metal
    p.inputs['Roughness'].default_value=rough
    return m
cream=paint('Ivory','fff0d4',.09)
case=paint('Rose leather','da526d',.08,.48)
pink=paint('Shutter','ff355d',.15,.21)
truffle=paint('Bakelite','3c2330',.16)
gold=paint('Brass','efad56',.74,.23)
black=paint('Graphite','21192a',.34,.21)
lens=paint('Optical coating','263965',.37,.15)
iris=paint('Iris','13142b',.18,.26)
white=paint('Pearl','fffcea',.12,.15)
glass=paint('Refraction','789fc3',.33,.18)
def empty(name,loc=(0,0,0)):
    a=bpy.data.objects.new(name,None);bpy.context.collection.objects.link(a)
    a.location=loc;return a
baseObj=empty('Instant')
def finish(name,m,bevel=0,parent=baseObj):
    o=bpy.context.object;o.name=name
    o.data.materials.append(m);o.parent=parent
    if bevel:
        b=o.modifiers.new('Rolled edge','BEVEL')
        b.width=bevel;b.segments=2 if bevel<.04 else 3
        for p in o.data.polygons:p.use_smooth=True
        o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return o
def box(name,m,x,y,z,w,d,h,r=0,parent=baseObj):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
    bpy.context.object.dimensions=(w,d,h)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(name,m,r,parent)
def disk(name,m,x,y,z,r,d,bevel=.014,n=48,parent=baseObj):
    bpy.ops.mesh.primitive_cylinder_add(vertices=n,radius=r,depth=d,location=(x,y,z),rotation=(pi/2,0,0))
    return finish(name,m,bevel,parent)
box('Housing',cream,0,0,.02,3.26,1.17,2.07,.213)
box('Wrap',case,0,-.022,-.197,3.286,1.196,1.13,.115)
for z in [.326,-.724]:
    box('Piping',gold,0,-.02,z,3.246,1.19,.048,.023)
box('Foot',truffle,0,.01,-1.01,2.99,1.01,.14,.063)
box('PrintRim',gold,0,-.563,-.855,2.55,.097,.203,.048)
box('PrintSlot',black,0,-.616,-.853,2.42,.05,.115,.022)
box('Lip',truffle,0,-.641,-.893,2.26,.018,.027,.007)
box('StrobeRim',gold,-1.025,-.58,.686,.88,.111,.489,.05)
box('Strobe',white,-1.025,-.64,.686,.796,.068,.406,.032)
for i in range(16):
    box('Prism',cream,-1.383+i*.048,-.679,.685,.016,.018,.335)
for z in [.59,.69,.79]:
    box('Glint',white,-1.025,-.691,z,.76,.009,.015)
for m,y,w in [(gold,-.585,.51),(black,-.647,.44),(lens,-.688,.318)]:
    box('Finder',m,1.16,y,.685,w,.094,w*.895,.044)
box('Reflection',glass,1.112,-.742,.739,.14,.008,.034)
for i,c in enumerate(['ef4365','ff9b52','ffca56','73c6af','6493be']):
    box('Spectrum',paint('Tint',c),.46+.062*i,-.592,.7,.062,.018,.64)
for i in range(7):
    box('Grille',truffle,-.384+i*.062,-.589,.793,.028,.019,.194,.008)
for name,m,x,z,r,y in [('Mount',gold,-1.108,-.039,.241,-.643),('Trim',truffle,-1.108,-.039,.19,-.687),('Release',pink,-1.108,-.039,.165,-.746),('Meter',gold,.975,-.025,.119,-.631),('Cell',black,.975,-.025,.083,-.682),('LED',white,1.28,-.025,.052,-.641)]:
    disk(name,m,x,y,z,r,.086,.021,28)
# Concentric metal barrel, recessed blue glass and engraved focusing ring
# Lens carrier and its rotating collar have independent travel.
carrier=empty('Bellows',(0,0,-.042));carrier.parent=baseObj
rotor=empty('FocusWheel');rotor.parent=carrier
for name,m,r,y,d in [('Socket',truffle,.745,-.621,.18),('Collar',gold,.706,-.741,.13)]:
    disk(name,m,0,y,-.042,r,d,.014,48)
for name,m,r,y,d in [('Sleeve',black,.602,-.673,.53),('Knurl',black,.644,-.818,.16),('Front',cream,.619,-.927,.124),('Bezel',gold,.54,-1,.055),('Barrel',black,.495,-1.04,.065),('Coating',lens,.396,-1.073,.035),('Lens',iris,.315,-1.1,.033)]:
    disk(name,m,0,y,0,r,d,.013,48,carrier)
for j in range(3):
    disk('BrassThread',gold,0,-.748+j*.061,0,.611,.018,0,48,carrier)
# The blades overlap slightly. A raised annular mask hides their pivots.
def surface(name,vertices,faces,material):
    me=bpy.data.meshes.new(name)
    me.from_pydata(vertices,[],faces);me.update()
    obj=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(obj)
    obj.data.materials.append(material);obj.parent=carrier
    return obj
leaves=[paint('Blued steel','52678d',.54,.23),paint('Gunmetal','364364',.46,.31)]
for j in range(8):
    a=j*pi/4
    verts=[(-.31,-.001,-.008)]
    for i in range(13):
        v=-.075+i*.078
        verts.append((.365*cos(v)-.3,0,.365*sin(v)))
    blade=surface('Leaf'+str(j),verts,[(0,i,i+1) for i in range(1,13)],leaves[j%2])
    blade.location=(.3*cos(a),-1.119-.001*j,.3*sin(a))
    blade.rotation_euler.y=-a
for r,R,y,m in [(.283,.437,-1.135,lens),(.278,.288,-1.138,gold),(.389,.405,-1.139,truffle)]:
    ring=[(radius*cos(i*pi/32),y,radius*sin(i*pi/32)) for i in range(64) for radius in (r,R)]
    surface('Annulus',ring,[(i,i+1,(i+3)%128,(i+2)%128) for i in range(0,128,2)],m)
for j in range(48):
    a=j*pi/24
    bar=box('Grip',truffle,.645*sin(a),-.831,.645*cos(a),.034,.102,.019,0,rotor)
    bar.rotation_euler.y=a
for j in range(12):
    a=j*pi/6
    dot=box('Mark',gold,.45*sin(a),-1.143,.45*cos(a),.013,.01,.045 if j%3==0 else .021,0,rotor)
    dot.rotation_euler.y=a
for x,z,r,m in [(-.153,.119,.072,glass),(-.22,.03,.034,white),(.129,-.253,.043,glass),(-.14,.145,.032,white)]:
    disk('Catchlight',m,x,-1.149-(.01 if m==white else 0),z+.042,r,.011,0,22,carrier)
# Raised gilt heart on the leather
for sign in [-1,1]:
    piece=box('Heart',gold,1.103+.055*sign,-.641-.004*sign,-.397,.169,.087,.27,.043)
    piece.rotation_euler.y=sign*.72
    disk('HeartRound',gold,1.182 if sign>0 else 1.024,-.65,-.349,.098,.088,.019,24)
# The top dial and strap eyelets
for x in [-1.21,1.18]:
    bpy.ops.mesh.primitive_cylinder_add(vertices=32,radius=.204,depth=.095,location=(x,0,1.073))
    finish('Dial',gold,.023)
for sign in [-1,1]:
    box('Lug',gold,sign*1.66,-.06,.12,.14,.25,.19,.062)
    bpy.ops.mesh.primitive_torus_add(major_radius=.104,minor_radius=.027,major_segments=24,minor_segments=8,location=(sign*1.732,-.091,.12),rotation=(pi/2,0,0))
    finish('StrapRing',gold)
# Batch fixed parts for mobile while keeping animation pivots separate.
for group,name in [(rotor,'GripMesh'),(carrier,'Optics'),(baseObj,'Body')]:
    bpy.ops.object.select_all(action='DESELECT')
    parts=[o for o in group.children if o.type=='MESH' and not o.name.startswith('Leaf') and o.name not in ['Release','Strobe','LED']]
    for o in parts:o.select_set(True)
    bpy.context.view_layer.objects.active=parts[0]
    bpy.ops.object.convert(target='MESH')
    bpy.ops.object.join()
    bpy.context.object.name=name
for j in range(8):
    bpy.data.objects['Leaf'+str(j)].rotation_euler.y+=.59
bpy.ops.export_scene.gltf(filepath=str(base/'models/camera.glb'),export_format='GLB',export_apply=True,export_texcoords=False,export_yup=True)
