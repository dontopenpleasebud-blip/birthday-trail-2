"""Blender fallback artwork. blender -b -t 4 -P studio/frames.py"""
from pathlib import Path
import bpy, tempfile, subprocess,json,math,sys
sleep='--sleep' in sys.argv
tasting='--tasting' in sys.argv
seated='--seated' in sys.argv
from mathutils import Matrix,Vector
root=Path(__file__).resolve().parents[1]
temp=tempfile.TemporaryDirectory(dir=Path.cwd())
folder=Path(temp.name)
subprocess.run(['node','studio/tasting.mjs' if tasting else 'studio/frames.mjs',str(folder/'frames.json'),*(['--sleep'] if sleep else ['--seated'] if seated else [])],cwd=root,check=True)
frames=json.loads((folder/'frames.json').read_text())
m=Matrix.Rotation(math.pi/2,4,'X')
for name,rows in frames.items():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(root/'site/models'/(name+'.glb')))
    if tasting:
        bpy.ops.import_scene.gltf(filepath=str(root/'site/models/cake.glb'))
        for obj in bpy.context.scene.objects:
            if obj.name not in rows[0]['all']:obj.hide_render=True
        for j in range(3):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=14,ring_count=8)
            dab=bpy.context.object
            dab.name='Dab'+str(j)
            dab.data.materials.append(bpy.data.materials['Pearl icing'])
    elif name=='cocoa':
        bpy.ops.import_scene.gltf(filepath=str(root/'site/models/camera.glb'))
        bpy.data.objects['Instant'].parent=bpy.data.objects['Bear']
    sc=bpy.context.scene
    bpy.ops.object.camera_add(location=(0,-8,.37))
    cam=bpy.context.object
    cam.rotation_euler=(-cam.location).to_track_quat('-Z','Y').to_euler()
    cam.data.type='ORTHO';cam.data.ortho_scale=2.42;sc.camera=cam
    for pos,w,size in [((-4,-4,5),340,4),((4,-3,2),127,3),((2,2,4),370,3)]:
        bpy.ops.object.light_add(type='AREA',location=pos)
        a=bpy.context.object
        a.data.energy=w;a.data.size=size;a.rotation_euler=(-a.location).to_track_quat('-Z','Y').to_euler()
    sc.world=bpy.data.worlds.new('Peach')
    sc.world.color=(.59,.57,.54)
    sc.render.engine='CYCLES';sc.cycles.samples=24 if tasting or seated or sleep else 8;sc.cycles.max_bounces=2;sc.cycles.use_denoising=False
    sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.view_settings.exposure=-.38
    sc.render.resolution_x=sc.render.resolution_y=120 if sleep else 132 if seated else 152
    sc.render.resolution_percentage=100
    sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
    files=[]
    for j,row in enumerate(rows):
        for key,(el,visible) in row['all'].items():
            obj=bpy.data.objects[key]
            obj.hide_render=not visible
            if key=='Instant':
                for sub in obj.children_recursive:sub.hide_render=not visible
            obj.matrix_basis=m@Matrix([el[i:i+4] for i in range(0,16,4)]).transposed()@m.inverted()
        filename=folder/(name+str(j)+'.png')
        sc.render.filepath=str(filename)
        bpy.ops.render.render(write_still=True)
        files.append(str(filename))
    if sleep:
        subprocess.run(['magick','montage',*files,'-background','none','-tile','5x','-geometry','120x120+0+0','-quality','66',str(root/'site/stills'/(name+'-sleep.webp'))],check=True)
        continue
    if seated:
        subprocess.run(['magick','montage',*files,'-background','none','-tile','5x','-geometry','132x132+0+0','-quality','68',str(root/'site/stills'/(name+'-seated.webp'))],check=True)
        continue
    if tasting:
        subprocess.run(['magick','montage',*files,'-background','none','-tile','8x','-geometry','152x152+0+0','-quality','68',str(root/'site/stills'/(name+'-tasting.webp'))],check=True)
        continue
    subprocess.run(['magick','montage',*files,'-background','none','-tile','12x','-geometry','152x152+0+0','-quality','64',str(root/'site/stills'/(name+'-poses.webp'))],check=True)
