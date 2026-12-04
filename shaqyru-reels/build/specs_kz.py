from builder import build
from specs import c,Y,G,SKY,ATA_L,LAMB_R,APKE_L,ATA_R
END_KZ='''<div class="cap" id="E3" style="top:78px;font-size:32px">Шақыруды</div>
 <div class="cap" id="TOI" style="top:118px;font-size:82px;color:#ffd84d">ӨЗІҢІЗ<div style="font-size:34px;color:#fff;margin-top:6px">жасаңыз!</div></div>
 <div class="cap" id="UP" style="top:262px;font-size:26px">👆 Сілтеме — профиль<br>басында</div>
 <div class="cap" id="SLOG" style="top:350px;font-size:50px;color:#ffd84d">Тойға кел! 💌</div>'''
LINK='💌 Үйлену тойы · Ерлан & Айнаш'
KEL=[('Апа','Келемін ✅'),('Нұрлан аға','Келеміз ✅ Рахмет!'),('Сәуле апай','Қандай әдемі! 😍')]
CH='👨‍👩‍👧‍👦 Туыстар · 214 қатысушы'
golub={'site':'site_kz','shots':[
 c('apa_c.png','close','yurt',bub='Туыстарды<br>шақыр! ☝️',side='l',tx=150),
 c('apa_c.png','full','yurt',extra='dove_fly',dx=-80),
 c('dove_tired_c.png','close','yardw',bub='Бүкіл әулетті ме?! 😱',side='r',tx=150),
 c('dove_tired_c.png','full','yardw',extra='walk'),
 c('kelin_c.png','close','yurt',bub='Апа, қазір<br>бәрі оңай! 📱',side='l',tx=200),
 dict(type='phone',bg=Y,cap='Бәрі бір сілтемеде! 💌'),
 c('ata2_c.png','close','yardw',bub='Адресі де бар —<br>адаспаймын! 📍',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=KEL),
 c('apke_c.png','close','yurt',bub='Келемін! ✅<br>Көйлек таңдап жатырмын 💃',side='r',tx=60),
 dict(type='bus',bg='yardw',bigcap='Той<br>басталды! 🎉'),
 c('qudagi2_c.png','close','hall',bub='Ой, қандай әдемі! 😍',side='r',tx=80),
 c('dove_relax_c.png','full',SKY,bub='Рахат-ай! 😎',side='l',tx=150,sun=True),
],'end':{'chars':[APKE_L,ATA_R],'html':END_KZ}}
den1={'site':'site_kz','shots':[
 c('apke_c.png','close','yurt',cap='Туыстар чатында<br>127 хабарлама 😱'),
 c('apke_c.png','full','yurt',bub='«Туыстар» не деп<br>жатыр? 😩',side='r',tx=60),
 dict(type='chat',bg=G,title=CH,msgs=[('Апа','Той қашан? 🤨'),('Нұрлан аға','Адрес қандай?'),('Сәуле апай','Сағат нешеде?!'),('Ерік','Маған жібермеді ғой 😤'),('Апа','Неге ешкім жауап бермейді?!')]),
 c('jubilar_sad_c.png','close','yardw',bub='Маған тағы<br>жібермеді! 😤',side='l',tx=160),
 c('couple_c.png','full','yardw',bub='Кімге жібердік?! 😰',side='l',tx=150),
 c('couple_c.png','close','yardw',bub='Кімге<br>жібермедік?! 😵',side='r',tx=80),
 c('kelin_c.png','full','yurt',bub='Бәріне бір сілтеме<br>жіберіңіз! 📱',side='r',tx=80),
 dict(type='phone',bg=Y,cap='Бәрі бір сілтемеде! 💌'),
 c('qudagi2_c.png','close','yurt',bub='Ой, қандай әдемі! 😍',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=KEL),
 c('ata2_c.png','full','yardw',bub='Міне, жөн<br>болды! 👌',side='r',tx=80),
 c('apke_relax_c.png','close','yurt',bub='Енді отырып<br>шай ішейік ☕',side='l',tx=180),
],'end':{'chars':[ATA_L,LAMB_R],'html':END_KZ}}
den2={'site':'site_kz','shots':[
 c('couple_c.png','close','yardw',cap='Тойға 2 апта қалды,<br>шақыру қайда?! 😱'),
 c('couple_c.png','full','yardw',bub='Дизайнер<br>«3 күн» деді! 😱',side='l',tx=150),
 c('apke_c.png','close','yurt',bub='Қонақтар әлі<br>білмейді! 😵',side='r',tx=60),
 c('apa_c.png','full','yurt',bub='Балам,<br>өзің жасайсың! ☝️',side='r',tx=60),
 c('kelin_c.png','close','yardw',bub='Өзім бе? Қалай? 🤔',side='l',tx=200),
 dict(type='phone',bg=Y,cap='Шақыру қонақтарға<br>қазір-ақ жетеді 💌'),
 c('qudagi2_c.png','close','yurt',bub='Ой, қандай әдемі! 😍',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=KEL),
 c('ata2_c.png','full','yardw',bub='Жарайсыңдар! 👏',side='r',tx=80),
 c('jubilar_c.png','close','hall',bub='Бәрі келді —<br>ешкім ұмытылмады! 👏',side='l',tx=160),
 dict(type='bus',bg='yardw',bigcap='Той<br>басталды! 🎉'),
 c('apke_relax_c.png','close','hall',bub='Енді шай ішуге<br>болады ☕',side='l',tx=180),
],'end':{'chars':[ATA_L,LAMB_R],'html':END_KZ}}
build(golub,'golub8_kz.html');build(den1,'den1v4_kz.html');build(den2,'den2v4_kz.html')
