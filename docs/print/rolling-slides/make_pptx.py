import sys, zipfile, shutil, re
from pptx import Presentation
from pptx.util import Emu
from lxml import etree
root = '/home/user/eduhub27/docs/print/'
imgs = [root+'day-overview-slide/EduHub-2027-day-overview-3840x2160.png',
        root+'pluxee-sign/Pluxee-Main-School-foyer-3840x2160.png',
        root+'speaker-areas/EduHub-speaker-areas-3840x2160.png']
out = root+'rolling-slides/EduHub-2027-rolling-slides.pptx'
SECS = 10
prs = Presentation()
prs.slide_width, prs.slide_height = Emu(12192000), Emu(6858000)
P = 'http://schemas.openxmlformats.org/presentationml/2006/main'
for im in imgs:
    s = prs.slides.add_slide(prs.slide_layouts[6])
    s.shapes.add_picture(im, 0, 0, prs.slide_width, prs.slide_height)
    # fade transition, advance automatically after SECS seconds
    tr = etree.SubElement(s._element, '{%s}transition' % P, spd='slow', advTm=str(SECS*1000))
    etree.SubElement(tr, '{%s}fade' % P)
    # transition must come after clrMapOvr / before timing; cSld is first, so move after clrMapOvr if present
    s._element.remove(tr); idx = 1
    for i, ch in enumerate(s._element):
        if ch.tag.endswith('clrMapOvr'): idx = i + 1
    s._element.insert(idx, tr)
prs.save(out)
# set the show to loop until Esc ("browsed at a kiosk" style looping)
tmp = out + '.tmp'
with zipfile.ZipFile(out) as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        if item.filename == 'ppt/presProps.xml':
            x = data.decode()
            show = '<p:showPr loop="1" showNarration="1"><p:present/><p:sldAll/><p:penClr><a:prstClr val="red"/></p:penClr></p:showPr>'
            x = re.sub(r'<p:showPr.*?</p:showPr>|<p:showPr[^>]*/>', '', x, flags=re.S)
            if 'xmlns:a=' not in x.split('>',2)[1]:
                x = x.replace('<p:presentationPr ', '<p:presentationPr xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" ', 1)
            x = re.sub(r'(<p:presentationPr[^>]*>)', r'\1' + show, x, count=1)
            data = x.encode()
        zout.writestr(item, data)
shutil.move(tmp, out)
print(out)
