"""Export the project without repository credentials or recursive downloads."""
from pathlib import Path
import subprocess
from zipfile import ZipFile,ZIP_DEFLATED
root=Path(__file__).resolve().parent.parent
portable=subprocess.check_output(['node','studio/portable.mjs'],cwd=root)
with ZipFile(root/'dist'/'birthday-kit.zip','w',compression=ZIP_DEFLATED,compresslevel=9) as archive:
    archive.writestr('START HERE.html',portable)
    for filename in ['README.md','package.json','package-lock.json','.gitignore']:
        archive.write(root/filename,filename)
    for folder in ['dist','src','studio']:
        for item in sorted((root/folder).rglob('*')):
            if not item.is_file() or item.suffix=='.zip' or '__pycache__' in item.parts:
                continue
            # The unused alternate cake-slice render can be regenerated with stills.py.
            if item==root/'dist/stills/cake-slice.webp':
                continue
            if item.name=='studio.html':
                import re
                page=re.sub(r'<a href="birthday-kit.zip"[^>]*>.*?</a>','',item.read_text())
                archive.writestr(str(item.relative_to(root)),page)
            else:
                archive.write(item,item.relative_to(root))
with ZipFile(root/'dist'/'birthday-kit.zip') as archive:
    assert archive.testzip() is None
    print('Verified',len(archive.namelist()),'files')

