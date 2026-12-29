from scena import *; import time
o,pc,sp=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); GB.cycles(sp,pc,4)
def salon():
    ehat(394,5.4); GOR.rotation_euler=(0,0,0); geroi(gol=(-6,0,-66),tors=(2,0,-24),mim=mimika(glL=.25,glR=.25,vz=(.3,.1))); RB.root.location.z=.88; RB.root.rotation_euler=(0,0,25*D2R); RB.poza(dict(rot=1,rotO=.7,pr=(150,10,10,14),le=(24,5,0,8),gol=(-6,-8,3))); GB.kamera((.60,-2.45,2.0),(-.46,2.45,2.80),70); zal((1.9,-3.0,3.0),w=85)
def bok():
    """машина свернула на Достык и встала боком: он за рулём лицом к нам, за спиной гостиница, Дворец и Абай"""
    a=-90*D2R; ehat(0,0); GOR.rotation_euler=(0,0,-a); q=M.Rotation(-a,4,'Z')@V((-1.5,484,0)); GOR.location=-q
    geroi(gol=(-5,2,-58),tors=(2,0,-16),mim=mimika(glL=.2,glR=.2)); RB.root.rotation_euler=(0,0,100*D2R); RB.poza(dict(rot=1,rotO=.7,le=(150,10,10,14),gol=(-4,0,3))); GB.kamera((3.3,.55,1.35),(-4,-.9,3.2),72)
for n in sys.argv[4:]:
    globals()[n](); s.render.filepath=o+n+'.png'; t=time.time(); bpy.ops.render.render(write_still=True); print(n,round(time.time()-t,1))
