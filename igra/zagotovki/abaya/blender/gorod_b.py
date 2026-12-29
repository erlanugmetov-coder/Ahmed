# Город для Blender: читает выгрузку geo.bin/geo.json, красит, зима: снег сверху на всём, свет фонарей на снегу, синий вечер; и горы по настоящим высотам.
# Оси: x вправо, y вперёд по ходу (three −z), z вверх.
import bpy,json,math,numpy as np,os
from mathutils import Vector as V, Matrix as M, Euler
D2R=math.pi/180
def L(h): return tuple((c/12.92 if c<=.04045 else((c+.055)/1.055)**2.4) for c in[int(h[i:i+2],16)/255 for i in(1,3,5)])
DYM=[]
class U:
    """короткая запись узлов: U(N,K).m('MULTIPLY',a,b)"""
    def __init__(s,N,K): s.N,s.K=N,K
    def m(s,op,*a):
        n=s.N.new('ShaderNodeMath'); n.operation=op
        for i,x in enumerate(a):
            if isinstance(x,(int,float)): n.inputs[i].default_value=x
            else: s.K.new(x,n.inputs[i])
        return n.outputs[0]
    def ss(s,x,a,b,c=0,d=1):
        n=s.N.new('ShaderNodeMapRange'); n.interpolation_type='SMOOTHSTEP'; s.K.new(x,n.inputs[0]); n.inputs[1].default_value=a; n.inputs[2].default_value=b; n.inputs[3].default_value=c; n.inputs[4].default_value=d; return n.outputs[0]
    def noise(s,v,sc,det=3,st=None):
        if st: q=s.N.new('ShaderNodeMapping'); q.inputs['Scale'].default_value=st; s.K.new(v,q.inputs[0]); v=q.outputs[0]
        t=s.N.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=sc; t.inputs['Detail'].default_value=det; s.K.new(v,t.inputs['Vector']); return t.outputs[0]
    def mix(s,f,a,b):
        n=s.N.new('ShaderNodeMix'); n.data_type='RGBA'
        for i,x in ((0,f),(6,a),(7,b)):
            if isinstance(x,(int,float)): n.inputs[i].default_value=x
            elif isinstance(x,tuple): n.inputs[i].default_value=(*x[:3],1)
            else: s.K.new(x,n.inputs[i])
        return n.outputs[2]
SNEG=L('#e9eef8'); KOORD=[]
def mater(n,rough,metal=0,coat=0,nz=None,spec=.4,emk=1.,sneg=None,zemlya=False,luzhi=False,ogni=True):
    """sneg=(от,до): с какого наклона вверх лежит снег; zemlya: на земле снег пятнами (расчищено); ogni: круги света под фонарями"""
    m=bpy.data.materials.new(n); m.use_nodes=True; N=m.node_tree.nodes; K=m.node_tree.links; b=N['Principled BSDF']; o=N['Material Output']; u=U(N,K)
    a=N.new('ShaderNodeAttribute'); a.attribute_name='cv'; e=N.new('ShaderNodeAttribute'); e.attribute_name='lt'; src=a.outputs['Color']
    K.new(src,(sat:=N.new('ShaderNodeHueSaturation')).inputs['Color']); sat.inputs['Saturation'].default_value=1.08; src=sat.outputs[0]
    tc=N.new('ShaderNodeTexCoord'); KOORD.append(tc); P_=tc.outputs['Object']; sx=N.new('ShaderNodeSeparateXYZ'); K.new(P_,sx.inputs[0]); X,Y,Z=sx.outputs; ge=N.new('ShaderNodeNewGeometry'); sn_=N.new('ShaderNodeSeparateXYZ'); K.new(ge.outputs['Normal'],sn_.inputs[0]); NZ=sn_.outputs[2]
    if nz:
        r=u.ss(u.noise(ge.outputs['Position'] if False else P_,nz[0]),.3,.7,1-nz[1],1+nz[1]*.5); x=N.new('ShaderNodeVectorMath'); x.operation='SCALE'; K.new(src,x.inputs[0]); K.new(r,x.inputs['Scale']); src=x.outputs[0]
    ro=rough
    if sneg:
        f=u.ss(NZ,*sneg)
        if zemlya:   # у самой земли плитка расчищена: снег пятнами
            pt=u.ss(u.noise(P_,.16,4),.44,.60); pt=u.m('MAXIMUM',pt,u.ss(Z,.35,.6)); f=u.m('MULTIPLY',f,pt)
        src=u.mix(u.m('MULTIPLY',f,.93),src,SNEG); ro=u.m('ADD',u.m('MULTIPLY',f,.65-rough),rough)
    if luzhi:        # мокрый асфальт: колеи чистые, между полосами и у бордюра снежная каша
        q=u.m('ABSOLUTE',X); dk=u.m('ABSOLUTE',u.m('SUBTRACT',u.m('PINGPONG',u.m('SUBTRACT',q,4.4),1.55),.78)); kr=u.ss(q,10.9,12.7,0,.55); n1=u.noise(P_,.85,5,(1,.20,1)); f=u.ss(u.m('ADD',u.m('ADD',n1,u.m('MULTIPLY',dk,.16)),kr),.555,.68); f=u.m('MULTIPLY',f,.9); src=u.mix(f,src,L('#dfe6f2')); ro=u.m('ADD',u.m('MULTIPLY',f,.5),u.ss(u.noise(P_,.35,2),.35,.65,.20,.42))
    K.new(src,b.inputs['Base Color']); b.inputs['Metallic'].default_value=metal; b.inputs['Coat Weight'].default_value=coat; b.inputs['Specular IOR Level'].default_value=spec
    if isinstance(ro,(int,float)): b.inputs['Roughness'].default_value=ro
    else: K.new(ro,b.inputs['Roughness'])
    em_=e.outputs['Color']
    if ogni:         # тёплые круги фонарей на земле и стенах, золотое зарево у ёлки
        def krug(p0,xx):
            d=u.m('SUBTRACT',u.m('PINGPONG',u.m('ADD',Y,-p0+2600),13),0); dx=u.m('SUBTRACT',X,xx); return u.m('EXPONENT',u.m('MULTIPLY',u.m('ADD',u.m('MULTIPLY',d,d),u.m('MULTIPLY',dx,dx)),-1/46))
        s1=u.m('ADD',krug(-50,11.3),krug(-37,-11.3)); s1=u.m('MULTIPLY',s1,u.m('LESS_THAN',Y,468)); s1=u.m('ADD',u.m('MULTIPLY',s1,.62),u.m('MULTIPLY',u.m('LESS_THAN',u.m('ABSOLUTE',X),40),.05))
        ex,ey=u.m('ADD',X,25),u.m('SUBTRACT',Y,572); s2=u.m('MULTIPLY',u.m('EXPONENT',u.m('MULTIPLY',u.m('ADD',u.m('MULTIPLY',ex,ex),u.m('MULTIPLY',ey,ey)),-1/900)),.8); s_=u.m('MULTIPLY',u.m('ADD',s1,s2),u.m('EXPONENT',u.m('MULTIPLY',u.m('MAXIMUM',Z,0),-1/7))); s_=u.m('MULTIPLY',s_,u.ss(NZ,-.4,1,.18,1))
        x=N.new('ShaderNodeVectorMath'); x.operation='MULTIPLY'; K.new(src,x.inputs[0]); x.inputs[1].default_value=(1.0,.60,.26); y=N.new('ShaderNodeVectorMath'); y.operation='SCALE'; K.new(x.outputs[0],y.inputs[0]); K.new(s_,y.inputs['Scale']); w=N.new('ShaderNodeVectorMath'); w.operation='ADD'; K.new(y.outputs[0],w.inputs[0]); K.new(em_,w.inputs[1]); em_=w.outputs[0]
    K.new(em_,b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emk
    # морозная дымка по расстоянию от камеры
    cd=N.new('ShaderNodeCameraData'); inv=u.m('SUBTRACT',1,u.m('EXPONENT',u.m('MULTIPLY',cd.outputs['View Distance'],-1/1500))); lp=N.new('ShaderNodeLightPath'); mu=u.m('MULTIPLY',inv,lp.outputs['Is Camera Ray'])
    em=N.new('ShaderNodeEmission'); em.inputs[0].default_value=(*L('#6d86b8'),1); em.inputs[1].default_value=.75; mx=N.new('ShaderNodeMixShader'); K.new(mu,mx.inputs[0]); K.new(b.outputs[0],mx.inputs[1]); K.new(em.outputs[0],mx.inputs[2]); K.new(mx.outputs[0],o.inputs[0]); return m
def materialy():
    return dict(kam=mater('kam',.72,nz=(.9,.10),sneg=(.55,.80),zemlya=True),gl=mater('gl',.10,spec=.9,coat=.3,emk=.62,ogni=False),zol=mater('zol',.34,.2,sneg=(.75,.95),ogni=False),lak=mater('lak',.26,.12,coat=1.,sneg=(.86,.97)),zel=mater('zel',.85,nz=(1.6,.25),spec=.15,sneg=(.30,.62)),asf=mater('asf',.38,nz=(.35,.22),spec=.5,luzhi=True),voda=mater('voda',.5,spec=.3,sneg=(.8,.95)),odezh=mater('odezh',.8,spec=.1),sneg=mater('sneg',.6,nz=(1.2,.07),spec=.25))
def materialy_avto():
    """наша машина: чистая, без снега"""
    return dict(kam=mater('a_kam',.6,ogni=False),gl=mater('a_gl',.10,spec=.9,coat=.3,emk=.62,ogni=False),zol=mater('a_zol',.3,.35,ogni=False),lak=mater('a_lak',.22,.12,coat=1.,ogni=False))
def setka(n,A,N,m,gl=True):
    p=A[:N*3].reshape(-1,3); c=A[N*3:N*6].reshape(-1,3); l=A[N*6:N*9].reshape(-1,3); p=np.stack([p[:,0],-p[:,2],p[:,1]],1)
    q=np.round(p*2000).astype(np.int64); u,ix,inv=np.unique(q,axis=0,return_index=True,return_inverse=True); inv=inv.reshape(-1); F=inv.reshape(-1,3); ok=(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2]); F=F[ok]; k=np.repeat(ok,3)
    me=bpy.data.meshes.new(n); me.vertices.add(len(ix)); me.vertices.foreach_set('co',p[ix].astype(np.float32).ravel()); me.loops.add(len(F)*3); me.loops.foreach_set('vertex_index',F.astype(np.int32).ravel()); me.polygons.add(len(F)); me.polygons.foreach_set('loop_start',np.arange(0,len(F)*3,3,dtype=np.int32)); me.update(calc_edges=True)
    for nm,d in(('cv',c[k]),('lt',l[k])): a=me.attributes.new(nm,'FLOAT_COLOR','CORNER'); a.data.foreach_set('color',np.concatenate([d,np.ones((len(d),1))],1).astype(np.float32).ravel())
    me.validate()
    me.materials.append(m)
    if gl: me.polygons.foreach_set('use_smooth',np.ones(len(me.polygons),bool))
    if gl and not n.endswith('zel'): me.set_sharp_from_angle(angle=32*D2R)
    return me
def gorod(path,mt=None,bez=()):
    J=json.load(open(path+'.json')); B=np.fromfile(path+'.bin',np.float32); mt=mt or materialy(); col=bpy.context.scene.collection; ME={}
    for n,d in J['ob'].items(): ME[n]=[setka(n+'_'+m,B[o:o+N*9],N,mt[m]) for m,(o,N) in d.items()]
    r={}
    for n,x,y,z,ry,k in J['I']:
        if n in bez: continue
        for me in ME[n]: o=bpy.data.objects.new(me.name,me); col.objects.link(o); o.matrix_world=M.Translation((x,-z,y))@M.Rotation(ry*D2R,4,'Z')@M.Scale(k,4); r.setdefault(n,[]).append(o)
    return J,r
def nebo(az=-118,el=34,sila=1.7,k=.92):
    """az: откуда светит солнце, градусы от направления хода (0 вперёд, −118 слева сзади)"""
    w=bpy.data.worlds.new('nebo'); bpy.context.scene.world=w; w.use_nodes=True; n=w.node_tree.nodes; l=w.node_tree.links; b=n['Background']; tc=n.new('ShaderNodeTexCoord'); s=n.new('ShaderNodeSeparateXYZ'); l.new(tc.outputs['Generated'],s.inputs[0])
    r=n.new('ShaderNodeValToRGB'); E=r.color_ramp.elements; E[0].position=.0; E[0].color=(*L('#6f7ba0'),1); E[1].position=1; E[1].color=(*L('#1f3f80'),1)
    for p,c in((.49,'#7d86a8'),(.505,'#f0b48e'),(.535,'#e0a2a4'),(.58,'#a893c4'),(.66,'#6484c4'),(.80,'#3c62a8')): e=E.new(p); e.color=(*L(c),1)
    mr=n.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=-1; l.new(s.outputs['Z'],mr.inputs[0]); l.new(mr.outputs[0],r.inputs[0])
    # облака-пёрышки
    mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1.3,1.3,6.5); l.new(tc.outputs['Generated'],mp.inputs[0]); nz=n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=2.4; nz.inputs['Detail'].default_value=6; nz.inputs['Distortion'].default_value=.35; l.new(mp.outputs[0],nz.inputs['Vector']); q=n.new('ShaderNodeMapRange'); q.inputs['From Min'].default_value=.52; q.inputs['From Max'].default_value=.78; q.inputs['To Max'].default_value=.45; q.interpolation_type='SMOOTHSTEP'; l.new(nz.outputs[0],q.inputs[0]); mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; l.new(q.outputs[0],mx.inputs['Factor']); l.new(r.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=(.60,.50,.72,1); l.new(mx.outputs[2],b.inputs[0]); b.inputs[1].default_value=k
    d=bpy.data.lights.new('solntse','SUN'); d.energy=sila; d.color=(.66,.78,1.0); d.angle=.12; o=bpy.data.objects.new('solntse',d); bpy.context.scene.collection.objects.link(o); a=az*D2R; e=el*D2R; f=V((math.sin(a)*math.cos(e),math.cos(a)*math.cos(e),math.sin(e))); o.rotation_euler=f.to_track_quat('Z','Y').to_euler(); return o
def gory(js,vys=1.0,baza=900):
    """настоящие высоты южнее города: восток = вперёд, юг = вправо"""
    g=json.load(open(js)); h=np.array(g['h'],float).reshape(g['ny'],g['nx']); X=np.linspace(g['x0'],g['x1'],g['nx']); Y=np.linspace(g['y0'],g['y1'],g['ny']); v=[];f=[];nx,ny=g['nx'],g['ny']; kj,ki=np.meshgrid(np.arange(ny),np.arange(nx),indexing='ij'); kr=np.clip(np.minimum(np.minimum(kj,ny-1-kj)/(.16*ny),np.minimum(ki,nx-1-ki)/(.10*nx)),0,1); kr=kr*kr*(3-2*kr); h=(baza+60)+(h-baza-60)*kr  # края карты сходят к нулю, без обрыва
    for j in range(ny):
        for i in range(nx): v.append((-Y[j]*.72-900,X[i]*.72+500,(h[j,i]-baza)*vys*.72-40 if 0<i<nx-1 and 0<j<ny-1 else -500))
    for j in range(ny-1):
        for i in range(nx-1): a=j*nx+i; f.append((a,a+1,a+nx+1,a+nx))
    me=bpy.data.meshes.new('gory'); me.from_pydata(v,[],f); [setattr(p,'use_smooth',True) for p in me.polygons]
    import bmesh; b=bmesh.new(); b.from_mesh(me); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free()
    m=bpy.data.materials.new('gory'); m.use_nodes=True; N=m.node_tree.nodes; K=m.node_tree.links; b=N['Principled BSDF']; b.inputs['Roughness'].default_value=1; b.inputs['Specular IOR Level'].default_value=0; ge=N.new('ShaderNodeNewGeometry'); s=N.new('ShaderNodeSeparateXYZ'); K.new(ge.outputs['Position'],s.inputs[0]); nz=N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=.0012; nz.inputs['Detail'].default_value=8; K.new(ge.outputs['Position'],nz.inputs['Vector']); a=N.new('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; a.inputs[1].default_value=900; K.new(nz.outputs[0],a.inputs[0]); K.new(s.outputs['Z'],a.inputs[2]); mr=N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value=200; mr.inputs['From Max'].default_value=3300; K.new(a.outputs[0],mr.inputs[0]); r=N.new('ShaderNodeValToRGB'); E=r.color_ramp.elements; E[0].color=(*L('#8d97a8'),1); E[1].color=(*L('#ffffff'),1)
    for p,c in((.22,'#6d7c90'),(.42,'#a9b6cc'),(.6,'#e4eaf4'),(.76,'#f6f8fc')): e=E.new(p); e.color=(*L(c),1)
    K.new(mr.outputs[0],r.inputs[0]); K.new(r.outputs[0],b.inputs['Base Color'])
    cd=N.new('ShaderNodeCameraData'); mu=N.new('ShaderNodeMapRange'); mu.inputs['From Max'].default_value=16000; mu.inputs['To Max'].default_value=.62; K.new(cd.outputs['View Distance'],mu.inputs[0]); em=N.new('ShaderNodeEmission'); em.inputs[0].default_value=(*L('#6f86bd'),1); em.inputs[1].default_value=.72; mx=N.new('ShaderNodeMixShader'); K.new(mu.outputs[0],mx.inputs[0]); K.new(b.outputs[0],mx.inputs[1]); K.new(em.outputs[0],mx.inputs[2]); K.new(mx.outputs[0],N['Material Output'].inputs[0]); me.materials.append(m)
    o=bpy.data.objects.new('gory',me); bpy.context.scene.collection.objects.link(o); return o
def kamera(loc,tgt,fov,W=1080,H=1920,kren=0):
    s=bpy.context.scene; c=bpy.data.cameras.get('kam') or bpy.data.cameras.new('kam'); o=bpy.data.objects.get('kam')
    if not o: o=bpy.data.objects.new('kam',c); s.collection.objects.link(o)
    s.camera=o; c.sensor_fit='VERTICAL'; c.angle=fov*D2R; c.clip_start=.05; c.clip_end=60000; o.location=loc; q=(V(tgt)-V(loc)).to_track_quat('-Z','Y'); o.rotation_mode='QUATERNION'; o.rotation_quaternion=q@Euler((0,0,kren*D2R)).to_quaternion(); s.render.resolution_x=W; s.render.resolution_y=H; return o
def cycles(spp=4,pr=34,thr=1):
    s=bpy.context.scene; s.render.engine='CYCLES'; c=s.cycles; c.device='CPU'; c.samples=spp; c.use_adaptive_sampling=False; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.max_bounces=3; c.diffuse_bounces=2; c.glossy_bounces=2; c.transmission_bounces=2; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=3; c.sample_clamp_direct=12; s.render.use_persistent_data=True
    c.use_fast_gi=True; c.fast_gi_method='REPLACE'; c.ao_bounces_render=1; s.world.light_settings.distance=6
    for q in bpy.data.materials: q.cycles.emission_sampling='NONE'
    if pr<50: c.denoising_quality='FAST'; c.denoising_prefilter='FAST'; c.diffuse_bounces=1
    vt=os.environ.get('VT','Standard'); s.view_settings.view_transform=vt; s.view_settings.look='AgX - Punchy' if vt=='AgX' else 'None'; s.view_settings.exposure=.8 if vt=='AgX' else -.35; s.render.image_settings.file_format='PNG'; s.render.resolution_percentage=pr; s.render.threads_mode='FIXED'; s.render.threads=thr
