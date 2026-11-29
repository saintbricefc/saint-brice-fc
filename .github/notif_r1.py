import sys,os,json,re,urllib.request
def p(f):
    o={'buts':[]}
    try: lines=open(f,encoding='utf-8').read().splitlines()
    except Exception: return o
    for l in lines:
        m=re.match(r'\s*([^:]+?)\s*:\s*(.*?)\s*$',l)
        if not m: continue
        k,v=m.group(1).lower(),m.group(2)
        if k.startswith('but'): o['buts'].append((('adv' in k) or v.lower().startswith('adv'),v))
        else: o[k]=v
    return o
a,b=p(sys.argv[1]),p(sys.argv[2])
if 'r1' not in b.get('equipe','').lower(): sys.exit(0)
H,A=b.get('domicile','Saint-Brice FC'),b.get('extérieur',b.get('exterieur',''))
home=H.lower().startswith('saint-brice')
sc=b.get('score','0-0');sa=a.get('score','0-0') if a.get('date')==b.get('date') else '0-0'
st,sto=b.get('statut','').lower(),a.get('statut','').lower() if a.get('date')==b.get('date') else ''
score=f"{H} {sc} {A}"
msgs=[]
def nums(s):
    m=re.match(r'\s*(\d+)\s*-\s*(\d+)',s or '');return (int(m.group(1)),int(m.group(2))) if m else (0,0)
if st.startswith('direct') and not sto.startswith(('direct','mi')) and not b.get('reprise'):
    msgs.append(("Coup d'envoi !",f"{H} – {A} : c'est parti ! Suivez le match en direct sur le site."))
n,o=nums(sc),nums(sa)
if n!=o and st.startswith(('direct','mi','fin')):
    sb_new=(n[0]>o[0]) if home else (n[1]>o[1])
    ours=[v for adv,v in b['buts'] if not adv]
    if sb_new:
        who=ours[-1] if ours else ''
        msgs.append(("⚽ BUT pour Saint-Brice !",f"{score}"+(f" · {who}e" if re.search(r'\d$',who) else (f" · {who}" if who else ''))))
    else:
        msgs.append((f"But pour {A if home else H}",score))
if st.startswith('mi') and not sto.startswith('mi'): msgs.append(("Mi-temps",score))
if b.get('reprise') and not a.get('reprise') and st.startswith('direct'): msgs.append(("Reprise","C'est reparti pour la 2e mi-temps ! "+score))
if st.startswith(('fin','termin')) and not sto.startswith(('fin','termin')): msgs.append(("Fin du match",score))
key=os.environ.get('OS_KEY')
for t,body in msgs:
    print('->',t,'|',body)
    if not key: continue
    req=urllib.request.Request('https://api.onesignal.com/notifications',method='POST',headers={'Content-Type':'application/json','Authorization':'Key '+key},
        data=json.dumps({'app_id':'dbe295c3-4500-4d38-a698-d27273c1de0a','target_channel':'push','included_segments':['Total Subscriptions'],'headings':{'en':t,'fr':t},'contents':{'en':body,'fr':body},'url':'https://saintbricefc.fr/','chrome_web_icon':'https://saintbricefc.fr/icon-192.png'}).encode())
    try: print(urllib.request.urlopen(req,timeout=20).read().decode()[:200])
    except Exception as e: print('ERR',e)
