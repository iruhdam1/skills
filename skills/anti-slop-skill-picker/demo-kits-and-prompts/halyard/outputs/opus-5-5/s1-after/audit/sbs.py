import sys
from PIL import Image
root=sys.argv[1]; out=sys.argv[2]
ref=Image.open(f'{root}/brand/reference-board.png').convert('RGB')
tiles={'cover':(20,400,660,760),'ink':(680,400,1320,760),'kelly':(1340,400,1980,760),
       'wide':(20,780,1172,1140),'card':(20,20,380,380),'kshipped':(780,20,1140,380)}
pair={1:'cover',2:'ink',3:'wide',4:'ink',5:'cover',6:'card',7:'kelly',8:'ink',9:'kelly'}
for n,t in pair.items():
    r=ref.crop(tiles[t]); r.thumbnail((960,540))  # downscale-only guard
    r=ref.crop(tiles[t]); w,h=r.size; s=min(960/w,540/h); r=r.resize((int(w*s),int(h*s)))
    me=Image.open(f'{root}/shots/slide-0{n}.png').convert('RGB').resize((960,540))
    c=Image.new('RGB',(1940,540),(233,233,230)); c.paste(r,(0,0)); c.paste(me,(980,0))
    c.save(f'{out}/sbs-{n}.png')
