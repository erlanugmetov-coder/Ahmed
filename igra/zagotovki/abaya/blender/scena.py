# Сцена поездки: машина с героем и роботом стоит в нуле, город едет навстречу. Оси: нос машины +y, право +x, земля z=0.
import sys,os,math; BD=os.path.dirname(os.path.abspath(__file__)); HERE='/home/user/w/room'; GEO=os.environ.get('GEO','/home/user/w/geoc'); os.chdir(HERE); sys.path[:0]=[HERE,BD]
from baza import *
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene
import erlan; erlan.Ruka.L1,erlan.Ruka.L2=12.8,11.7; erlan.Kist.__init__.__defaults__=(1.06,None)
from erlan import *; from robot import Robot; from emocii import ROT
import gorod_b as GB
sn,cs=math.sin,math.cos; MG=.58
# зимняя одежда: красный пуховик с белым мехом, свитер
_f=erlan.fmat; ZIMA=dict(e_hudi='#a3202e',e_hudi_vn='#f3ede4',e_hudi_m='#7c1622',e_futb='#e9e2d6',e_futb2='#d8cfc0',e_shn='#f3ede4')
def fmat_z(n,c,*a,**k):
    if n in('e_hudi','e_hudi_m'): k['rim']=.28
    return _f(n,ZIMA.get(n,c),*a,**k)
erlan.fmat=fmat_z
G=Erlan(m=MG,gol=1.24,loc=(0,0,0)); G.sidya(); RB=Robot(.62,(0,0,0),0)
MT=GB.materialy(); MA=GB.materialy_avto(); NASHI=('mashina','rul','koleso_p','koleso_z','chainik','grad0','grad1','grad2','tabl','telef'); J,R_=GB.gorod(GEO,MT); MESTA=J['mesta']; GOR=empty('gorod')
for q_ in GB.KOORD: q_.object=GOR
for L_ in R_.values():
    for o in L_: o.parent=GOR
GOR_GORY=GB.gory(HERE+'/tex/vysoty_almaty.json'); GOR_GORY.parent=GOR; SOL=GB.nebo()
B_=GB.np.fromfile(GEO+'.bin',GB.np.float32)
def det(n,par,loc=(0,0,0),rot=(0,0,0)):
    e=empty(n,loc,par,rot)
    for m,(o,N) in J['ob'][n].items():
        q=bpy.data.objects.new(n+'_'+m,DET.setdefault((n,m),None) or DET.__setitem__((n,m),GB.setka(n+'_'+m,B_[o:o+N*9],N,(MA if n in NASHI else MT)[m])) or DET[(n,m)]); s.collection.objects.link(q); q.parent=e
    return e
DET={}
AVTO=empty('avto'); KUZ=det('mashina',AVTO); RUL=det('rul',KUZ,(-.385,.20,.985),(62,0,0)); RUL.rotation_mode='QUATERNION'; RUL0=Euler((62*D2R,0,0)).to_quaternion()
KOLS=[(det('koleso_z' if z<0 else 'koleso_p',AVTO,(x*(.84 if z<0 else .82),z,.375 if z<0 else .335)),z>0,.375 if z<0 else .335) for x in(-1,1) for z in(1.33,-1.52)]
# мех на вороте, шапка и шарф робота, гирлянда на машине
import zima_b; zima_b.odet(G,RB); zima_b.chernye(MATS); GIRL=zima_b.girl(KUZ)
POP={}
def poput(k,n): POP[k]=det(n,GOR); return POP[k]
SVOB={}
def potok(L):
    """поток машин на этот кадр: [(вид, x, p, курс)], курс в градусах: 0 по ходу, 180 навстречу, −90 вправо, 90 влево"""
    nn={}
    for n,x,p,k in L:
        i=nn.get(n,0); nn[n]=i+1
        if (n,i) not in SVOB: SVOB[n,i]=det(n,GOR)
        o=SVOB[n,i]; o.location=(x,p,0); o.rotation_euler=(0,0,k*D2R)
    for (n,i),o in SVOB.items():
        if i>=nn.get(n,0): o.location=(0,-900,0)
MESTO=V((-.385,-.33,-.19)); G.root.location=MESTO; G.root.rotation_euler=(0,0,math.pi); RB.root.location=(.385,-.16,.80)
NOGI=(((-76,0,-6),46,16),((-76,0,6),46,16))
def ruka(mir,fd,palm,pole=(0,-.6,-1),**k):
    d=dict(zer=0,spread=2,big=(40,12),big2=20,curl=(58,62,64,66)); d.update(k); d.update(mir=tuple(mir),pole=pole,fd=fd,palm=palm); return d
def na_rul(sd,ug=0,**k):
    """рука на руле: sd −1 левая, 1 правая (по миру), ug поворот руля"""
    a=(62*sd+ug)*D2R; q=RUL0@V((sn(a)*.185,cs(a)*.185,0)); c=V((-.385,.20,.985))+q; return ruka(c+V((sd*.035,-.105,-.005)),(-.25*sd,.80,.42),(-.35*sd,.25,-.9),pole=(sd*.8,-.3,-1),**k)
def mimika(**k): d=dict(chel=0,glL=.12,glR=.12,vz=(0,0),brL=(.3,1),brR=(.25,-1),lob=.3,skl=1,mesh=1); d.update(k); return d
ZAL=area('zapolnenie',(1.6,-3.2,3.0),(-.2,0,1.1),2.2,70,'#ffd9b0')
def zal(loc,tgt=(-.2,0,1.1),w=70): ZAL.location=loc; ZAL.rotation_euler=(V(tgt)-V(loc)).to_track_quat('-Z','Y').to_euler(); ZAL.data.energy=w
def ehat(p,x=6.05,ug=0,trya=0,nos=0):
    """город сдвигается: машина на p метров по ходу, x от оси; ug поворот руля"""
    GOR.location=(-x,-p,0); RUL.rotation_quaternion=RUL0@Euler((0,0,-ug*D2R)).to_quaternion(); KUZ.location=(0,0,trya); KUZ.rotation_euler=(nos*D2R,0,0)
    for o,per,r in KOLS: o.rotation_euler=(-p/r,0,(-ug*.18*D2R if per else 0))
def geroi(gol=(0,0,0),tors=(4,0,0),mim=None,pr=None,le=None,ug=0): G.poza(dict(nogi=NOGI,gol=gol,tors=tors,mim=mim or mimika(),pr=pr or na_rul(1,ug),le=le or na_rul(-1,ug)))
