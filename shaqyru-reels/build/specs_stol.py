from builder import build
from specs import Y,G,END_RU,LINK,CH,c
APKE_L=('apke_relax_c.png','height:300px;left:-6px;bottom:-6px');ATA_R=('ata1_c.png','height:290px;right:-10px;bottom:-6px')
stol={'site':'site_stol','shots':[
 c('apke_c.png','close','hall',cap='Кто сел на<br>моё место? 😵',capfs=36,captop=110,btop=225,bub='Где мой стол?! 😵',side='r',tx=60),
 c('ata1_c.png','full','hall',bub='Сяду тут — всё равно<br>никто не знает 😌',side='r',tx=80),
 c('couple_c.png','close','hall',bub='Кто где сидит?! 😱',side='r',tx=80),
 c('apa_c.png','full','hall',bub='Құдағи за чужим<br>столом сидит! ☝️',side='r',tx=60),
 c('qudagi2_c.png','close','hall',bub='А мне здесь<br>нравится! 😄',side='r',tx=80),
 c('kelin_c.png','full','hall',bub='Стол — прямо<br>в приглашении! 📱',side='r',tx=80),
 dict(type='phone',bg=Y,cap='Каждому — свой стол! 💌',frames=[30,95]),
 c('jubilar_c.png','close','hall',bub='Стол №5 — нашёл<br>за секунду! 👏',side='l',tx=160),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=[('Апа','Мой стол №2 ✅'),('Дядя Нурлан','А я за №5 😎'),('Тётя Сауле','Как удобно! 👍')]),
 c('ata2_c.png','full','hall',bub='Вот это порядок! 👍',side='r',tx=80),
 c('apke_relax_c.png','close','hall',bub='Сижу на своём месте,<br>пью чай ☕',side='l',tx=180),
 c('lamb_c.png','full','hall',bub='А мой стол где? 🐑',side='l',tx=150),
],'end':{'chars':[('ata1_c.png','height:290px;left:-10px;bottom:-6px'),('kelin_c.png','height:300px;right:-10px;bottom:-6px')],'html':END_RU}}
if __name__=="__main__": build(stol,"stol_ru.html")
