import sys
from PIL import Image, ImageDraw, ImageFont
Image.MAX_IMAGE_PIXELS=None
out=sys.argv[1]; files=sys.argv[2:]
W=420; cols=3; cells=[]
font=ImageFont.load_default()
for i,f in enumerate(files):
    im=Image.open(f); im.draft('RGB',(W*2,W*2)); im=im.convert('RGB'); im.thumbnail((W,W))
    cells.append((im,f"{i+1}. {f.split('/')[-1][:58]}"))
rows=(len(cells)+cols-1)//cols; H=W+18
sheet=Image.new('RGB',(cols*W,rows*H),'white'); d=ImageDraw.Draw(sheet)
for i,(im,lab) in enumerate(cells):
    x=(i%cols)*W; y=(i//cols)*H
    sheet.paste(im,(x+(W-im.width)//2,y)); d.text((x+4,y+W+3),lab,fill='black',font=font)
sheet.save(out,quality=80); print(out,sheet.size)
