from builder import build
from specs import Y,G,END_RU,ATA_L,LAMB_R,LINK,KEL,CH,c
gonets={'shots':[
 c('apa_c.png','close','yurt',cap='Апа зовёт<br>по-старинке 😅',capfs=36,captop=110,btop=225,bub='Всех пригласи,<br>балам! ☝️',side='l',tx=150),
 c('boy_horse_c.png','full','steppe',extra='walk',bub='Скачу-у-у! 🐎',side='r',tx=120),
 c('boy_tired_c.png','close','yardw',bub='Ещё 5 аулов<br>осталось?! 😵',side='r',tx=70),
 c('horse_sit_c.png','full','steppe',cap='Даже конь сдался 😮‍💨'),
 c('kelin_c.png','close','yurt',bub='Апа, сейчас<br>всё проще! 📱',side='l',tx=200),
 dict(type='phone',bg=Y,cap='Одна ссылка — для всех! 💌'),
 c('ata2_c.png','full','yurt',bub='И адрес есть! 📍',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=KEL),
 c('apke_c.png','close','yurt',bub='Келемін! ✅<br>Уже платье выбираю 💃',side='r',tx=60),
 dict(type='bus',bg='yardw',bigcap='Той<br>начался! 🎉'),
 c('qudagi2_c.png','close','hall',bub='Ой, какая красота! 😍',side='r',tx=80),
 c('boy_relax_c.png','full','steppe',bub='Рахат-ай! 😎',side='l',tx=150),
],'end':{'chars':[ATA_L,LAMB_R],'html':END_RU}}
if __name__=="__main__": build(gonets,"gonets_ru.html")
