"""Rebuild the display font using fontTools and brotli with the original variable font as argv[1]."""
from pathlib import Path
import sys
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
text = ''.join(path.read_text(encoding='utf-8') for folder in ('app','content','components')
               for path in (root / folder).glob('*.ts*'))
font = TTFont(sys.argv[1])
options = subset.Options()
sub = subset.Subsetter(options)
sub.populate(text=text, unicodes=range(32,127))
sub.subset(font)
for record in font['name'].names:
    if record.nameID in (1,3,4,6,16,25) or record.nameID >= 256:
        name = record.toUnicode().replace('Pretendard Variable', 'Field Sans').replace('PretendardVariable','FieldSans')
        record.string = name.encode(record.getEncoding())
font.flavor = "woff2"
font.save(root / 'public' / 'field-sans.woff2')
