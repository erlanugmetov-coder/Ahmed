from builder import build
from specs import Y,G,ATA_L,LAMB_R,c
import specs_kz as K
gonets_kz={'site':'site_kz','shots':[
 c('horse_sit_c.png','full','steppe',cap='Ат та<br>шаршады 😮‍💨',capfs=40,captop=110),
 c('apa_c.png','close','yurt',bub='Бәрін шақыр,<br>балам! ☝️',side='l',tx=150),
 c('boy_horse_c.png','full','steppe',extra='walk',bub='Шабам-ы-ын! 🐎',side='r',tx=120),
 c('boy_tired_c.png','close','yardw',bub='Тағы 5 ауыл<br>қалды ма?! 😵',side='r',tx=70),
 c('kelin_c.png','full','yurt',bub='Апа, қазір<br>бәрі оңай! 📱',side='r',tx=80),
 dict(type='phone',bg=Y,cap='Бір сілтеме — бәріне! 💌'),
 c('ata2_c.png','close','yardw',bub='Мекенжайы да бар! 📍',side='r',tx=80),
 dict(type='chat',bg=G,title=K.CH,link=K.LINK,msgs=[('Апа','Келемін ✅'),('Нұрлан аға','Келеміз ✅ Рахмет!'),('Сәуле апай','Картасы да бар! 📍')]),
 c('apke_c.png','full','yurt',bub='Келемін! ✅<br>Көйлек таңдап жатырмын 💃',side='r',tx=40),
 dict(type='bus',bg='yardw',bigcap='Той<br>басталды! 🎉'),
 c('qudagi2_c.png','close','hall',bub='Ой, қандай әдемі! 😍',side='r',tx=80),
 c('boy_relax_c.png','full','steppe',bub='Рахат-ай! 😎',side='l',tx=150),
],'end':{'chars':[ATA_L,LAMB_R],'html':K.END_KZ}}
if __name__=="__main__": build(gonets_kz,"gonets_kz.html")
