# Packaged stills double as lightweight fallbacks on devices without WebGL.
import bpy, sys, math, os
from pathlib import Path
from mathutils import Vector
base=Path(__file__).resolve().parents[1]/"dist"
(base/"stills").mkdir(exist_ok=True)
def show(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene
    item=name.split('-')[0]
    bpy.ops.import_scene.gltf(filepath=str(base/"models"/(item+".glb")))
    parts=list(sc.objects)
    if item=="cake":
        bpy.data.objects['Knife'].hide_render=True
        if name.endswith('-slice'):
            for o in parts:
                if o.name.startswith('Slice'):
                    o.location+=Vector((.43,-1,.04))
    if name.endswith('-open'):
        hoop=bpy.data.objects['Shackle'];hoop.location.z+=.31;hoop.rotation_euler.z+=.97
    def point(obj,dest):
        obj.rotation_euler=(Vector(dest)-obj.location).to_track_quat('-Z','Y').to_euler()
    w={'lock':3.22,'balloon':4.2,'cake':4.1,'envelope':2.42,'star':2.1,'heart':2.4}.get(item,2.42)
    z={'lock':.41,'balloon':-.758,'cake':1.19,'envelope':0,'star':0,'heart':-.046}.get(item,1.0)
    v={'lock':(-1.94,-10,1.6),'cake':(-.8,-10,4.61),'cocoa':(-2.9,-10,2.26),'mochi':(2.9,-10,2.26),'balloon':(0,-10,-.2)}.get(item,(.8,-10,.83))
    bpy.ops.object.camera_add(location=v)
    cam=bpy.context.object;sc.camera=cam;point(cam,(0,0,z))
    cam.data.type='ORTHO';cam.data.ortho_scale=w
    if item=='lock':cam.rotation_euler.rotate_axis('Z',.065)
    def key(loc,size,power,color,height):
        bpy.ops.object.light_add(type='AREA',location=loc)
        o=bpy.context.object;o.data.shape='RECTANGLE';o.data.size=size;o.data.size_y=height
        o.data.energy=power;o.data.color=color;point(o,(0,0,z))
    key((-4,-3,6),4,300,(1,.96,.91),3)
    key((2,2,5),3,420,(1,.86,.78),1.4)
    key((3,-3,3),1.5,105,(1,.84,.87),3)
    key((-5,1,0),2,150,(1,.65,.49),5)
    key((1,-2,-4),5,65,(1,.58,.4),1)
    sc.world=bpy.data.worlds.new("Apricot")
    sc.world.color=(.49,.43,.42)
    sc.render.film_transparent=True
    sc.render.engine='CYCLES';sc.cycles.samples=9 if item!='lock' else 22
    sc.cycles.max_bounces=4; sc.cycles.use_denoising=False
    sc.render.resolution_x=sc.render.resolution_y=840 if item in ('lock','cake') else (280 if item=='star' else 480)
    sc.render.resolution_percentage=100
    sc.view_settings.view_transform='Standard';sc.view_settings.exposure=-.38
    sc.render.image_settings.file_format='WEBP';sc.render.image_settings.color_mode='RGBA';sc.render.image_settings.quality=94
    sc.render.filepath=str(base/'stills'/(name+'.webp'))
    bpy.ops.render.render(write_still=True)
for key in sys.argv[sys.argv.index('--')+1:]:show(key)
