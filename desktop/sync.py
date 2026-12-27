# 由遊戲源碼抄去電腦版：除去 網頁版設定，字體改用內置
import re,glob,shutil,sys
G=sys.argv[1]+'/';O=sys.argv[2]+'/'
for f in glob.glob(G+'*.js')+glob.glob(G+'*.webp')+[G+'style.css']: shutil.copy(f,O)
shutil.copytree(G+'press',O+'press',dirs_exist_ok=True)
s=open(G+'index.html').read()
s=s.replace(' data-host="claude"','').replace('claude:search','description')
s=re.sub(r'<link rel="preconnect"[^>]*>\n','',s);s=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>','<link rel="stylesheet" href="fonts/fonts.css">',s)
assert 'googleapis' not in s
open(O+'index.html','w').write(s)
