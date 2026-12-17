"""Build the updater-compatible, data-free Medical_Forms.zip from a Git commit."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import stat
import subprocess
import tarfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
LINUX_DIR = 'node-v22.23.3-linux-x64'
LINUX_ARCHIVE_SHA = '1084aa36196bba4c3a5e69a1ee388a6e4ff729dad09445fbcd434b28fe3c24af'
LINUX_SHA = 'fde6a4bf8d0562f7751d1a2d6cb9b417c4cfe107bbcb0aa3e9a24e125e348f48'
WINDOWS_SHA = '9c9245166b4a8e182e0b797da9c20136117ff24368eaff1fec8343a123c8db0e'
FILES = frozenset('''
README.md README.txt README-Evangelion.txt README-calculator.txt
start.sh start.cmd start.bat calculator.html medication-sheet.html version.json
server.cjs windows-launcher.cjs event-template-database.cjs file-database.cjs patient-database.cjs
sheet-template-database.cjs release-update.cjs update-archive.cjs update-supervisor.cjs
assets/medical-forms-icon.png assets/medical-forms-icon.svg runtime/NOTICE.txt
runtime/win-x64/LICENSE runtime/win-x64/node.exe dist/starter-data-v1.zip
'''.split())


def require(condition, message):
    if not condition:
        raise ValueError(message)


def git(*args):
    return subprocess.check_output(['git', '-C', str(ROOT), *args])


def digest(value):
    return hashlib.sha256(value).hexdigest()


def build(commit, tag, linux_archive, output):
    require(re.fullmatch(r'v(?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8})\.(?:0|[1-9]\d{0,8})', tag), 'Expected a stable version tag')
    commit = git('rev-parse', '--verify', commit + '^{commit}').decode().strip()
    tracked = {}
    for row in git('ls-tree', '-r', '-z', commit).split(b'\0'):
        if not row:
            continue
        meta, name = row.decode().split('\t', 1)
        mode, kind, oid = meta.split()
        if name in FILES or re.fullmatch(r'dist/[a-zA-Z0-9][a-zA-Z0-9-]*\.(?:html|css|js|txt)', name):
            require(mode in {'100644', '100755'} and kind == 'blob', 'Unexpected non-file: ' + name)
            tracked[name] = oid
    require(FILES <= tracked.keys() and 'dist/index.html' in tracked, 'Required release files missing')
    entries = {name: git('cat-file', 'blob', oid) for name, oid in tracked.items()}
    require(json.loads(entries['version.json']) == {'version': tag, 'protocol': 1}, 'Release version does not match version.json')
    require(digest(entries['runtime/win-x64/node.exe']) == WINDOWS_SHA, 'Windows runtime checksum mismatch')
    with linux_archive.open('rb') as f:
        require(hashlib.file_digest(f, 'sha256').hexdigest() == LINUX_ARCHIVE_SHA, 'Linux archive checksum mismatch')
    with tarfile.open(linux_archive, 'r:gz') as source:
        for member, dest, limit in [('bin/node', 'node', 160 * 1024 * 1024), ('LICENSE', 'LICENSE', 2 * 1024 * 1024)]:
            info = source.getmember(f'{LINUX_DIR}/{member}')
            require(info.isfile() and 0 < info.size <= limit, 'Invalid runtime file')
            stream = source.extractfile(info)
            if stream is None:
                raise ValueError('Missing runtime file')
            with stream:
                entries[f'runtime/linux-x64/{dest}'] = stream.read()
    require(digest(entries['runtime/linux-x64/node']) == LINUX_SHA, 'Linux runtime checksum mismatch')
    require(sum(map(len, entries.values())) <= 384 * 1024 * 1024 and len(entries) <= 3000, 'Unpacked archive exceeds updater limits')
    with zipfile.ZipFile(output, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=6, allowZip64=False) as archive:
        for name, data in sorted(entries.items()):
            info = zipfile.ZipInfo(name, (1980, 1, 1, 0, 0, 0))
            info.create_system = 3
            mode = 0o755 if name in {'start.sh', 'runtime/linux-x64/node'} else 0o644
            info.external_attr = (stat.S_IFREG | mode) << 16
            archive.writestr(info, data, compress_type=zipfile.ZIP_DEFLATED, compresslevel=6)
    require(output.stat().st_size <= 128 * 1024 * 1024, 'ZIP exceeds updater download limit')
    with output.open('rb') as f:
        print(f'{hashlib.file_digest(f, "sha256").hexdigest()}  {output.name} ({commit})')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('commit')
    parser.add_argument('tag')
    parser.add_argument('linux_archive', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    build(args.commit, args.tag, args.linux_archive, args.output)
