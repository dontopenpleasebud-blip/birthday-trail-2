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
    if item in ('balloon','honey','lilac','mint'):
        item='balloon'
        for o in parts:
            o.animation_data_clear()
            if o.name.startswith("Shred"):o.hide_render=True
            if o.name in ['Flight','Drift','Inflated','Tie','Trail','Tip']:
                o.rotation_quaternion=(1,0,0,0)
                o.scale=(1,1,1)
                if o.name in ['Flight','Drift','Inflated']:o.location=(0,0,0)
                if o.name=='Tie':o.location=(0,0,-1.052)

    if item=="cake":
        bpy.data.objects['Knife'].hide_render=True
        mode=name.split('-')[-1]
        if mode in ['plate','base','syrup','fruit','orchard','middle','top','wicks','knife','bare','filling1','filling2']:
            layers={'syrup':['Glaze','GlazePiece'],'fruit':[f'Berry{i}' for i in (0,1,6,7)],'orchard':[f'Berry{i}' for i in (2,3,4,5)],'plate':['Plate'],'base':['Layer1'],'middle':['Layer2'],'top':['Layer3'],'filling1':['Cream1'],'filling2':['Cream2'],'wicks':['Candle1','Candle2','Candle3','Candle4'],'knife':['Knife']}
            for o in parts:
                tag=o.name.removeprefix('Slice')
                o.hide_render=tag not in layers[mode] if mode!='bare' else (tag.startswith('Candle') or tag=='Knife')
            if mode=='syrup':
                mask=bpy.data.materials.new('Hide syrup behind the rosettes')
                mask.use_nodes=True
                tree=mask.node_tree
                tree.links.new(tree.nodes.new('ShaderNodeHoldout').outputs[0],tree.nodes['Material Output'].inputs[0])
                for o in parts:
                    if o.name.removeprefix('Slice')=='Layer3':
                        o.hide_render=False
                        for slot in o.material_slots:slot.material=mask
            if mode=='knife':
                ob=bpy.data.objects['Knife']
                ob.location.z=1.86
                ob.rotation_euler=(0,-.24,-.48)
        if mode=='open':
            for ob in parts:
                ob.hide_render=ob.name.startswith(('Candle','Slice')) or ob.name in ('Knife','GlazePiece','Berry0')
        if mode in ['gift','bite']:
            group=bpy.data.objects.new('Dessert',None)
            sc.collection.objects.link(group)
            for o in parts:
                if o.name=='Plate' and mode=='gift':
                    o.scale=(.68,.68,1)
                elif o.parent and o.parent.name=='SliceLayer3':
                    continue
                elif o.name.startswith('Slice'):
                    o.parent=group
                    o.location-=Vector((.29,-.69,0))
                else:
                    o.hide_render=True
            group.rotation_euler.z=.78
        if name.endswith('-slice'):
            for o in parts:
                if o.name.startswith('Slice'):
                    o.location+=Vector((.43,-1,.04))
    if item=='lock':
        visible={'Key'} if name=='lock-key' else {'East','West'}
        for group in ['Key','East','West']:
            node=bpy.data.objects[group]
            for child in [node,*node.children_recursive]:child.hide_render=group not in visible
    if item=='lock' and name.endswith('-open'):
        hoop=bpy.data.objects['Shackle'];hoop.location.z+=.31;hoop.rotation_euler.z+=.97
    def point(obj,dest):
        obj.rotation_euler=(Vector(dest)-obj.location).to_track_quat('-Z','Y').to_euler()
    w={'lock':3.22,'balloon':4.2,'cake':4.1,'envelope':2.42,'star':2.1,'heart':2.4}.get(item,2.42)
    z={'lock':.41,'balloon':-.758,'cake':1.19,'envelope':0,'star':0,'heart':-.046,'posy':0,'butterfly':0}.get(item,1.0)
    v={'lock':(-1.94,-10,1.6),'cake':(0,-10,1.19+10*math.tan(.345)),'cocoa':(-2.9,-10,2.26),'mochi':(2.9,-10,2.26),'balloon':(0,-10,-.2)}.get(item,(.8,-10,.83))
    if item=='cake' and mode in ['gift','bite']:
        v=(0,-10,4.3);z=1.03;w=3.0
    if item=='camera':v=(0,-10,.15);z=0;w=3.8
    bpy.ops.object.camera_add(location=v)
    cam=bpy.context.object;sc.camera=cam;point(cam,(0,0,z))
    cam.data.type='ORTHO';cam.data.ortho_scale=w
    if item=='lock':
        cam.location=(0,-10,z);point(cam,(0,0,z))
        if name=='lock-key':
            cam.location=(.60,-10,.01);point(cam,(.6,0,0))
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
    sc.render.engine='CYCLES';sc.cycles.samples=22 if item in ('lock','cake') else 9
    sc.cycles.max_bounces=4; sc.cycles.use_denoising=False
    sc.render.resolution_x=sc.render.resolution_y=840 if item in ('lock','cake','camera') else (280 if item=='star' else 480)
    if item=='lock':
        sc.render.resolution_x=836;sc.render.resolution_y=632
        cam.data.ortho_scale=3.22*836/632
        if name=='lock-key':
            sc.render.resolution_x=432;sc.render.resolution_y=216;cam.data.ortho_scale=1.32
    if item=='butterfly':sc.render.resolution_x=sc.render.resolution_y=360
    if item=='cake' and mode not in ['cake','slice']:
        sc.render.resolution_x=sc.render.resolution_y=710
    sc.render.resolution_percentage=100
    sc.view_settings.view_transform='Standard';sc.view_settings.exposure=-.38
    sc.render.image_settings.file_format='WEBP';sc.render.image_settings.color_mode='RGBA';sc.render.image_settings.quality=83 if item=='camera' else 94
    if item=='cake':
        sc.render.image_settings.quality=88
        sc.view_settings.exposure=-.68
    if name=='cake-open':
        sc.render.resolution_x=sc.render.resolution_y=580
        sc.render.image_settings.quality=80
    sc.render.filepath=str(base/'stills'/(name+'.webp'))
    if item=='lock':sc.render.image_settings.quality=83
    bpy.ops.render.render(write_still=True)
for key in sys.argv[sys.argv.index('--')+1:]:show(key)
