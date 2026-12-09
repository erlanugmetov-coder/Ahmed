from builder import build
from specs import Y,G,c
import specs_kz as K, specs_nurlan as RN, specs_ata as RA, specs_stol as RS, specs_aul as RL, specs_qudagi as RQ
H=dict(capfs=36,captop=110,btop=225)
def end(m): 
  sp=[v for v in vars(m).values() if isinstance(v,dict) and 'shots' in v][0]; return {'chars':sp['end']['chars'],'html':K.END_KZ}
CH=K.CH; L=K.LINK
nurlan={'site':'site_date_kz','shots':[
 c('lamb_c.png','full','hall',cap='Неге залда<br>ешкім жоқ? 😳',**H,bub='Мен бірінші<br>келдім! 🐑',side='l',tx=150),
 c('jubilar_c.png','close','hall',bub='Жоқ, мен<br>бірінші! 😎',side='l',tx=160),
 c('jubilar_oops_c.png','full','hall',bub='Жұрт қайда?.. 🤔',side='r',tx=80),
 c('apa_c.png','close','yurt',bub='Той бір аптадан<br>кейін! ☝️',side='l',tx=150),
 c('apke_c.png','full','yurt',bub='Нұрлан мейрамханада<br>жүр ме?! 😲',side='r',tx=40),
 dict(type='chat',bg=G,title=CH,msgs=[('Апке','Нұрлан мейрамханада жүр 😂'),('Ерік','Бір апта бұрын ба? 😄'),('Сәуле апай','Нұреке, сілтемені ашпадың ба? 🤭')]),
 c('jubilar_oops_c.png','close','hall',bub='Соны…<br>ашпаппын 😅',side='r',tx=80),
 dict(type='phone',bg=Y,cap='Күні мен уақыты — ішінде 📅',frames=[55,88]),
 c('ata2_c.png','full','yurt',bub='Сілтемені ашу<br>керек, балам 😌',side='r',tx=80),
 c('jubilar_c.png','close','hall',cap='Бір аптадан кейін… 📅',bub='Енді уақытылы<br>келдім! 👍',side='l',tx=160),
 c('qudagi2_c.png','full','hall',bub='Нұрлан тағы<br>бірінші ме? 😄',side='r',tx=60),
 c('lamb_c.png','close','hall',bub='Мен өткен аптадан<br>бері осындамын 🐑',side='l',tx=150),
],'end':end(RN)}
ata={'site':'site_kz','shots':[
 c('ata1_c.png','full','hall',cap='Ата тойға<br>қалай жетті? 😅',**H,bub='Мен баяғыдан<br>осындамын 😌',side='r',tx=60),
 c('couple_c.png','close','hall',cap='Екі сағат бұрын… ⏳',bub='Ата қайда?! Той<br>басталды ғой! 😱',side='l',tx=150),
 c('ata2_c.png','full','yardw',bub='Өзім табам —<br>қаланы білем ғой 😌',side='r',tx=40),
 c('apa_c.png','close','hall',bub='Тағы адасты! ☝️',side='l',tx=150),
 c('jubilar_c.png','full','hall',bub='Атасыз<br>бастамаймыз! 🙏',side='r',tx=80),
 c('kelin_c.png','close','hall',bub='Ата, картасы<br>бар ғой! 📱',side='l',tx=200),
 dict(type='phone',bg=Y,cap='Маршрут дайын! 📍',frames=[95,150]),
 c('ata2_c.png','full','yardw',bub='«Маршрутты» бастым —<br>такси келе жатыр! 🚕',side='r',tx=40),
 dict(type='chat',bg=G,title=CH,link=L,msgs=[('Ата','Келе жатырмын ✅'),('Апа','Үлгер енді! 😅'),('Ерік','Ата, навигатормен бе? 😄')]),
 c('apke_c.png','close','hall',bub='Ата бәрінен бұрын<br>келді ме?! 😲',side='r',tx=40),
 c('lamb_c.png','full','yardw',bub='Мен де таксимен<br>келдім! 🐑',side='l',tx=150),
 c('couple_c.png','close','hall',bub='Ата, қайда<br>жүрсіз?! 😅',side='r',tx=80),
],'end':end(RA)}
stol={'site':'site_stol_kz','shots':[
 c('lamb_c.png','full','hall',cap='Менің орныма<br>кім отырды? 😵',**H,bub='Менің үстелім<br>қайда? 🐑',side='l',tx=150),
 c('apke_c.png','close','hall',bub='Менің үстелім<br>қайда? 😵',side='r',tx=60),
 c('ata1_c.png','full','hall',bub='Осында отыра берем —<br>бәрібір емес пе?! 😌',side='r',tx=30),
 c('couple_c.png','close','hall',bub='Кім қайда отыр?! 😱',side='r',tx=80),
 c('apa_c.png','full','hall',bub='Құдағи басқа<br>үстелде отыр! ☝️',side='r',tx=60),
 c('qudagi2_c.png','close','hall',bub='Маған мына жер<br>ұнайды! 😄',side='r',tx=80),
 c('kelin_c.png','full','hall',bub='Үстел нөмірі —<br>шақыруда! 📱',side='r',tx=80),
 dict(type='phone',bg=Y,cap='Әркімге — өз үстелі! 💌',frames=[30,95]),
 c('jubilar_c.png','close','hall',bub='№5 үстел —<br>лезде таптым! 👏',side='l',tx=160),
 dict(type='chat',bg=G,title=CH,link=L,msgs=[('Апа','Менікі 2-ші үстел екен ✅'),('Нұрлан аға','Мен 5-шідемін 😎'),('Сәуле апай','Қандай ыңғайлы! 👍')]),
 c('ata2_c.png','full','hall',bub='Міне, тәртіп! 👍',side='r',tx=80),
 c('apke_relax_c.png','close','hall',bub='Өз орнымда шай<br>ішіп отырмын ☕',side='l',tx=180),
],'end':end(RS)}
aul={'site':'site_kz','dur':18,'shots':[
 dict(type='bus',bg='yardw',cap='Ата кімге жіберді? 😱',capfs=26,captop=100,bigcap='Автобус<br>№5 😂'),
 c('ata2_c.png','close','yurt',bub='Шақыртуды бәріне<br>жібердім! 😌',side='r',tx=80),
 dict(type='chat',bg=G,title='🏡 Ауыл · 1 500 қатысушы',link=L,msgs=[('Болат','Барамын! ✅'),('Гүлназ апай','Барамыз, 12 адам! ✅'),('Ерік','Біз де келеміз! ✅')]),
 c('couple_c.png','full','yurt',bub='Ата, кімге<br>жібердіңіз?! 😱',side='l',tx=150),
 dict(type='phone',bg=Y,cap='Шақырса, неге бармасқа? 💌'),
 c('jubilar_oops_c.png','close','hall',bub='Үстел<br>жетпейді! 😅',side='r',tx=80),
 c('lamb_c.png','full','hall',bub='Мен де ауылданмын! 🐑',side='l',tx=150),
],'end':end(RL)}
qudagi={'site':'site_kz','shots':[
 c('qudagi_sad_c.png','full','yurt',cap='Құдағи неге<br>ренжіді? 😤',capfs=36,captop=110,btop=310,bub='Мені шақырмағаны<br>ма?! 😤',side='r',tx=40),
 c('couple_c.png','close','yardw',bub='Бәріне айттық қой! 😰',side='l',tx=150),
 c('apa_c.png','full','yurt',bub='Біріне айтсақ —<br>бірін ұмыттық! ☝️',side='r',tx=40),
 c('jubilar_sad_c.png','close','yurt',bub='Мен де соңғы<br>болып білдім! 😤',side='r',tx=50),
 c('kelin_c.png','full','yurt',bub='Бір сілтеме —<br>бәрі хабардар! 📱',side='r',tx=60),
 dict(type='phone',bg=Y,cap='Бәріне бірден жетеді! 💌'),
 c('ata2_c.png','close','yurt',bub='Құдаларға да<br>жібердік! 👍',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=L,msgs=[('Құдағи','Барамын! ✅ Рахмет!'),('Нұрлан аға','Барамыз ✅'),('Сәуле апай','Картасы да бар! 📍')]),
 c('apke_c.png','full','yurt',bub='Құдағи бірінші<br>жауап берді ме?! 😲',side='r',tx=40),
 dict(type='bus',bg='yardw',bigcap='Той<br>басталды! 🎉'),
 c('qudagi2_c.png','close','hall',bub='Ал мен бірінші<br>келдім! 😄',side='r',tx=80),
 c('lamb_c.png','full','hall',bub='Мен шақырылдым<br>ба? 🐑',side='l',tx=150),
],'end':end(RQ)}
import sys
if __name__=="__main__":
  W=sys.argv[1:] or ['nurlan','ata','stol','aul18','qudagi']
  for n,s in [('nurlan',nurlan),('ata',ata),('stol',stol),('aul18',aul),('qudagi',qudagi)]:
   if n in W: build(s,n+'_kz.html')
