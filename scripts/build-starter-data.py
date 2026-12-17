"""Build the public starter ZIP from explicitly authored, reviewed files only."""
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'starter-data'
OUTPUT = ROOT / 'dist' / 'starter-data-v1.zip'
MEMBERS = ('README.txt', 'medications.json', 'record-templates.json')


def main():
    blob = BytesIO()
    with ZipFile(blob, 'w') as archive:
        for name in MEMBERS:
            source = SOURCE / name
            if source.resolve() != source or not source.is_file():
                raise SystemExit(f'Expected an authored regular file: {source}')
            info = ZipInfo(name)  # Fixed timestamp; ZIP_STORED avoids compressor variation.
            info.create_system = 3
            info.external_attr = 0o100644 << 16
            archive.writestr(info, source.read_bytes())
    OUTPUT.write_bytes(blob.getvalue())


if __name__ == '__main__':
    main()
