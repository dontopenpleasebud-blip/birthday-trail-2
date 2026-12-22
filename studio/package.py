"""Export the project without repository credentials or recursive downloads."""
from pathlib import Path
import subprocess
from zipfile import ZipFile,ZIP_DEFLATED
root=Path(__file__).resolve().parent.parent
portable=subprocess.check_output(['node','studio/portable.mjs'],cwd=root)
offline=root/'dist'/'birthday-offline.html'
offline.write_bytes(portable)
with ZipFile(root/'dist'/'birthday-kit.zip','w',compression=ZIP_DEFLATED,compresslevel=9) as archive:
    archive.writestr('START HERE.html',portable)
    for filename in ['READ ME FIRST.txt','README.md','package.json','package-lock.json','.gitignore']:
        archive.write(root/filename,filename)
    for folder in ['dist','src','studio']:
        for item in sorted((root/folder).rglob('*')):
            if not item.is_file() or item.suffix=='.zip' or '__pycache__' in item.parts:
                continue
            if item==offline:
                continue
            if item.name=='studio.html':
                import re
                page=re.sub(r'<a href="(?:birthday-kit.zip|birthday-offline.html)"[^>]*>.*?</a>','',item.read_text())
                archive.writestr(str(item.relative_to(root)),page)
            else:
                archive.write(item,item.relative_to(root))
with ZipFile(root/'dist'/'birthday-kit.zip') as archive:
    assert archive.testzip() is None
    print('Verified',len(archive.namelist()),'files')

