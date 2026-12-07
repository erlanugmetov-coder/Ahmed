from builder import build
from specs import Y,G,END_RU,LINK,CH,c
ata={'shots':[
 c('ata2_c.png','close','yardw',cap='Ата едет<br>без навигатора 😅',capfs=36,captop=110,btop=225,bub='Найду сам —<br>я весь город знаю 😌',side='r',tx=70),
 c('couple_c.png','full','hall',bub='Ата где?!<br>Той начинается! 😱',side='l',tx=150),
 c('apa_c.png','close','hall',bub='Опять заблудился! ☝️',side='l',tx=150),
 c('jubilar_c.png','full','hall',bub='Без ата<br>не начинаем! 🙏',side='r',tx=80),
 c('kelin_c.png','close','hall',bub='Ата, там же<br>карта есть! 📱',side='l',tx=200),
 dict(type='phone',bg=Y,cap='Маршрут уже готов! 📍',frames=[95,150]),
 c('ata2_c.png','full','yardw',bub='Нажал «Маршрут» —<br>такси уже едет! 🚕',side='r',tx=80),
 dict(type='chat',bg=G,title=CH,link=LINK,msgs=[('Ата','Еду ✅'),('Апа','Наконец-то! 😅'),('Ерик','Ата, с навигатором? 😄')]),
 c('apke_c.png','close','hall',bub='Ата приехал<br>раньше всех?! 😲',side='r',tx=60),
 c('lamb_c.png','full','yardw',bub='А я тоже<br>на такси! 🐑',side='l',tx=150),
 c('couple_c.png','close','hall',bub='Ата, вы где были?! 😅',side='r',tx=80),
 c('ata1_c.png','full','hall',bub='Я давно тут сижу 😌',side='r',tx=80),
],'end':{'chars':[('apke_relax_c.png','height:300px;left:-6px;bottom:-6px'),('kelin_c.png','height:300px;right:-10px;bottom:-6px')],'html':END_RU}}
if __name__=="__main__": build(ata,"ata_ru.html")
