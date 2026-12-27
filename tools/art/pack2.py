from PIL import Image
import glob,json,os
S=[(os.path.basename(f)[:-4],Image.open(f).convert('RGBA')) for f in glob.glob('spr2/*.png')]
# 同一裁切：保留錨點（原圖中心）
I=[]
for n,i in S:
    k=.62 if n[:2]!='f1' and n[0]!='f' or n=='fab1' else .7
    i=i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS);a=i.getchannel('A').point(lambda v:0 if v<9 else v);i.putalpha(a)
    b=i.getbbox() or (0,0,1,1);I.append((n,i.crop(b),i.width,i.height,b))
I.sort(key=lambda a:-a[1].height);W=2048;x=y=h=0;P={}
for n,c,w,H,b in I:
    if x+c.width+2>W:x=0;y+=h+2;h=0
    P[n]=(x,y,c,w,H,b);x+=c.width+2;h=max(h,c.height)
A=Image.new('RGBA',(W,y+h));M={}
for n,(x,y,c,w,H,b) in P.items():
    A.paste(c,(x,y));M[n]=[x,y,c.width,c.height,b[0]-w//2,b[1]-H//2,w,H]
A.save('sprites.webp',quality=86,method=6);
# 高樓鏡頭較高，錨點校返同一地面
for n,a in dict(d_tower=1.1,hq2=.95,test1=.8,wind1=1.05,pad1=1,pad2=1.4,site1=.8).items():M[n][5]-=round((a-.75)*.866*78.1*2*.62)
json.dump(M,open('sprites.json','w'),separators=(',',':'))
print(A.size,os.path.getsize('sprites.webp')//1024,'KB')
T=Image.new('RGB',(1600,1500),(150,165,150));x=y=0
for n,i in sorted(S):
    k=min(130/i.width,130/i.height);j=i.resize((int(i.width*k),int(i.height*k)));T.paste(j,(x,y),j);x+=133
    if x>1470:x=0;y+=134
T.crop((0,0,1600,y+134)).save('contact-sheet.jpg')
