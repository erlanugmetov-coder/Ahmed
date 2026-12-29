# Проверочные виды зданий: python vid.py geo out имя
import sys,time; import bpy; sys.path.insert(0,__import__('os').path.dirname(__file__)); from gorod_b import *
bpy.ops.wm.read_factory_settings(use_empty=True); J,r=gorod(sys.argv[1]); nebo(); gory('/home/user/w/room/tex/vysoty_almaty.json'); cycles(6,38,4); m=J['mesta']
A=dict(tsirk=((-26,m['tsirk']-50,7),(60,m['tsirk']+6,15),58),stadion=((-9,m['stadion']-38,4),(50,m['stadion']+2,12),62),biblioteka=((-9,m['biblioteka']-40,4),(46,m['biblioteka']+4,10),62),final=((4.5,425,2.2),(-12,560,38),70),gost=((-20,470,30),(-46,540,62),66),dvor=((8,500,4),(13,558,14),70))
for n in sys.argv[3:]:
    kamera(*A[n]); bpy.context.scene.render.filepath=sys.argv[2]+n+'.png'; t=time.time(); bpy.ops.render.render(write_still=True); print(n,round(time.time()-t,1))
