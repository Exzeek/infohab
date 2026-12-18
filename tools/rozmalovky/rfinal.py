import sys, os, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import svyata, cairosvg
from PIL import Image
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
for i,fn in enumerate(svyata.PAGES,1):
    svg=fn().svg(); tmp='/tmp/sv_full.png'
    cairosvg.svg2png(bytestring=svg.encode(), write_to=tmp, output_width=1800, output_height=2545, background_color='white')
    im=Image.open(tmp).convert('L')
    im.quantize(16).save(os.path.join(out,'%02d.png'%i), optimize=True)
    im.resize((240,339), Image.LANCZOS).quantize(16).save(os.path.join(out,'%02d-m.png'%i), optimize=True)
print('ok', len(svyata.PAGES))
