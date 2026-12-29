# Зимние вещи для героев и машины: меховой ворот Ерлану, колпак и шарф роботу, цветная гирлянда на рамке стекла и по борту.
import math,random
from erlan import *
sn,cs=math.sin,math.cos
def ogon(n,c,k=6): return mat('ogon_'+n,c,.4,var=0,emit=k,spec=0)
def odet(G,RB):
    TZ=F3(90,1026,345); ME=fmat('e_meh','#f6f1ea',.95,spec=.05,rim=.9); rn=random.Random(4)
    # мех по краю капюшона: комочки вдоль линии от груди за шею
    for sd in(-1,1):
        P_=[(83,940,372),(76,934,370),(68,926,366),(62,920,356),(58,916,344),(56,914,332),(60,911,322),(72,908,317),(88,907,316)]; Q=[]
        for a,b in zip(P_,P_[1:]):
            for t in(0,.25,.5,.75): Q.append([p+(q-p)*t for p,q in zip(a,b)])
        for q in Q:
            c=P3(tuple(q) if sd<0 else mir(q))-TZ; r=(1.02+rn.random()*.34)*.98; v=[]
            for i in range(9): a=i*2.4; z=1-2*(i+.5)/9; w=math.sqrt(1-z*z); v.append(c+V((sn(a)*w,cs(a)*w,z))*r*(1+rn.random()*.25))
            hull('meh',v,ME,G.tors,.05)
    # робот: колпак вместо антенны, шарф
    for o in bpy.data.objects:
        if o.name in('r_ant0','r_ant','r_ant2') and o.type=='MESH' or o.name.startswith(('r_ant0','r_ant2','r_ant.')) and o.type=='MESH': o.hide_render=True
    KR=fmat('r_kolpak','#cf1f2e',.85,spec=.1,rim=.9); BL=fmat('r_opushka','#fbf7f0',.95,spec=.05,rim=.9); ZE=fmat('r_sharf','#1f8a4c',.85,spec=.1,rim=.9); ZE2=fmat('r_sharf2','#f3efe6',.85,spec=.1)
    kr=lambda cx,cy,z,rx,ry,n=10,ax=0: [(cx+rx*cs(i/n*2*math.pi),cy+ry*sn(i/n*2*math.pi),z+ax*cs(i/n*2*math.pi)) for i in range(n)]
    z0=146+143; H=RB.H; g=RB.gol
    H('kol_op',kr(0,-17,z0-14,118,92)+kr(0,-17,z0+4,132,104)+kr(0,-17,z0+30,126,98)+kr(0,-17,z0+42,104,80),BL,g,3)
    S_=[(0,z0+36,100,78,0),(6,z0+92,78,62,-6),(28,z0+142,54,44,-18),(66,z0+172,34,30,-26),(112,z0+168,20,19,-24)]
    for a,b in zip(S_,S_[1:]): H('kol',kr(a[0],-17,*[a[1],a[2],a[3]],10,a[4])+kr(b[0],-17,b[1],b[2],b[3],10,b[4]),KR,g,2)
    H('pompon',[(140+34*x,-17+34*y,z0+146+34*z) for x,y,z in[(sn(i*2.4)*math.sqrt(1-((i+.5)/11-1)**2) if 0 else sn(i*2.4)*math.sqrt(max(0,1-(1-2*(i+.5)/22)**2)),cs(i*2.4)*math.sqrt(max(0,1-(1-2*(i+.5)/22)**2)),1-2*(i+.5)/22) for i in range(22)]],BL,g,2)
    H('sharf',kr(0,0,-14,70,62,12)+kr(0,0,4,80,72,12)+kr(0,0,24,68,60,12),ZE,RB.sh,3)
    for i,(a,b,m) in enumerate(((0,-34,ZE),(-34,-46,ZE2),(-46,-80,ZE),(-80,-92,ZE2),(-92,-108,ZE))): H('sharf_k',[(x,y,z) for z in(a,b) for x in(26,62) for y in(-86,-74)],m,RB.sh,1)
def girl(KUZ):
    """цветные лампочки на рамке лобового стекла и по краю салона; возвращает список (лампа, номер) для мигания"""
    CV=[('kr','#ff2a1c'),('zh','#ffb01e'),('ze','#1fd84e'),('si','#2a7bff'),('ro','#ff3fae')]; MM=[ogon(n,c) for n,c in CV]; PR=mat('provod','#14301f',.7); r=[]
    # точки в осях машины Blender: x вправо, y вперёд, z вверх
    L1=[(-.80,.92,.95),(-.66,.42,1.32),(.66,.42,1.32),(.80,.92,.95)]; L2=[(-.80,.80,1.0),(-.80,-1.18,1.03),(.80,-1.18,1.03),(.80,.80,1.0)]
    for li,L_ in enumerate((L1,L2)):
        q=[];
        for a,b in zip(L_,L_[1:]):
            a,b=V(a),V(b); n=max(2,round((b-a).length/.11)); q+=[a+(b-a)*(i/n) for i in range(n)]
        q.append(V(L_[-1])); q=[p+V((0,0,.010*sn(i*1.9)-.004)) for i,p in enumerate(q)]
        v=[];f=[]
        for i,p in enumerate(q): v+=[tuple(p+V((0,.006,0))),tuple(p+V((0,-.006,.0))),tuple(p+V((0,0,.010)))]
        for i in range(len(q)-1):
            for k in range(3): a=i*3+k; b=i*3+(k+1)%3; f.append((a,b,b+3,a+3))
        obj('provod',v,f,PR,KUZ)
        for i,p in enumerate(q):
            r_=.020; vs=[(p.x+r_*x,p.y+r_*y,p.z+.012+r_*1.35*z) for x,y,z in((1,0,0),(0,1,0),(-1,0,0),(0,-1,0),(0,0,1),(0,0,-1),(.7,.7,.3),(-.7,.7,.3),(-.7,-.7,.3),(.7,-.7,.3))]
            o=hull('lampa',[V(w)/S for w in vs],MM[i%5],KUZ,0); r.append((o,i%5))
    return r
def chernye(MATS):
    """волосы чёрные, седина серая: кромка от заката больше не красит их в золото"""
    for n,m in MATS.items():
        if n.startswith('e_volosy') or n.startswith('e_sedin') or n.startswith('e_bryuk'):
            for q in m.node_tree.nodes:
                if q.type=='MIX' and any(l.from_node.label=='kromka' for i in q.inputs for l in i.links):
                    c=q.inputs[7].default_value; g=(.2126*c[0]+.7152*c[1]+.0722*c[2]); k=.42 if 'sedin' in n else .16 if 'bryuk' in n else .075; q.inputs[7].default_value=(g**.5*k*.93,g**.5*k*.96,g**.5*k*1.12,1)
