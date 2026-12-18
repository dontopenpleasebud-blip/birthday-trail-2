"""Export a portable project, leaving out any local Site credentials and the hosted review page."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
root=Path(__file__).resolve().parent.parent
with ZipFile(root/'dist'/'birthday-kit.zip','w',compression=ZIP_DEFLATED,compresslevel=7) as archive:
    for filename in ['README.md','package.json','package-lock.json','.gitignore']:
        archive.write(root/filename,filename)
    for folder in ['dist','src','studio']:
        for item in sorted((root/folder).rglob('*')):
            if item.is_file() and item.name not in ['studio.html','birthday-kit.zip'] and '__pycache__' not in item.parts:
                archive.write(item,item.relative_to(root))
with ZipFile(root/'dist'/'birthday-kit.zip') as archive:
    assert archive.testzip() is None
    print('Verified',len(archive.namelist()),'files')

