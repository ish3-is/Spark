import pymupdf as fitz
from pathlib import Path
from PIL import Image,ImageDraw
out=Path('deliverables/pdf-review');out.mkdir(exist_ok=True)
for f in Path('deliverables/wasl').glob('*.pdf'):
 doc=fitz.open(f);thumbs=[]
 for i,p in enumerate(doc):
  pix=p.get_pixmap(matrix=fitz.Matrix(.65,.65));im=Image.frombytes('RGB',[pix.width,pix.height],pix.samples);im.thumbnail((300,420));thumbs.append(im)
 sheet=Image.new('RGB',(1200,((len(thumbs)+3)//4)*460),'#ddd');d=ImageDraw.Draw(sheet)
 for i,im in enumerate(thumbs):sheet.paste(im,((i%4)*300,(i//4)*460+25));d.text(((i%4)*300+5,(i//4)*460+5),str(i+1),fill='black')
 sheet.save(out/(f.stem+'.png'))
